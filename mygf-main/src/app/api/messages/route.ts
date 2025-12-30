import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Message from '@/models/Message';
import Character from '@/models/Character';
import { getUserFromRequest } from '@/lib/auth';

// GET /api/messages - Get messages for a conversation
export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const user = getUserFromRequest(request);
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const characterId = searchParams.get('characterId');
    const limit = parseInt(searchParams.get('limit') || '50');
    const offset = parseInt(searchParams.get('offset') || '0');

    if (!characterId) {
      return NextResponse.json(
        { error: 'Character ID is required' },
        { status: 400 }
      );
    }

    // Verify user owns the character
    const character = await Character.findOne({
      _id: characterId,
      userId: user.userId
    });

    if (!character) {
      return NextResponse.json(
        { error: 'Character not found' },
        { status: 404 }
      );
    }

    const conversationId = `${user.userId}_${characterId}`;

    const messages = await Message.find({
      conversationId,
      userId: user.userId
    });

    // Reverse to get chronological order
    messages.reverse();

    return NextResponse.json({ messages }, { status: 200 });

  } catch (error) {
    console.error('Get messages error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/messages - Send a message
export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const user = getUserFromRequest(request);
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { characterId, content, type = 'text' } = body;

    if (!characterId || !content) {
      return NextResponse.json(
        { error: 'Character ID and content are required' },
        { status: 400 }
      );
    }

    // Verify user owns the character
    const character = await Character.findOne({
      _id: characterId,
      userId: user.userId
    });

    if (!character) {
      return NextResponse.json(
        { error: 'Character not found' },
        { status: 404 }
      );
    }

    const conversationId = `${user.userId}_${characterId}`;

    // Create user message
    const userMessage = await Message.create({
      conversationId,
      userId: user.userId,
      characterId,
      content: content.trim(),
      sender: 'user',
      type,
      isRead: true
    });

    // Generate AI response
    const aiResponse = await generateAIResponse(character, content, conversationId);
    
    const aiMessage = await Message.create({
      conversationId,
      userId: user.userId,
      characterId,
      content: aiResponse.content,
      sender: 'ai',
      type: 'text',
      metadata: {
        aiModel: 'gpt-4',
        responseTime: aiResponse.responseTime,
        sentiment: aiResponse.sentiment
      },
      isRead: false
    });

    // Update character's last message and activity
    character.lastMessage = aiResponse.content;
    character.lastActive = new Date();
    await character.save();

    return NextResponse.json(
      {
        userMessage,
        aiMessage
      },
      { status: 201 }
    );

  } catch (error) {
    console.error('Send message error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// AI Response Generation Function
async function generateAIResponse(character: any, userMessage: string, conversationId: string) {
  const startTime = Date.now();
  
  // Get recent conversation context (for future AI integration)
  await Message.find({ conversationId });

  // Simple AI response logic (in production, integrate with OpenAI or similar)
  const responses = [
    `That's so interesting! Tell me more about that... 💕`,
    `I love hearing your thoughts! What else is on your mind?`,
    `You always know how to make me smile! 😊`,
    `That sounds wonderful! I wish I could experience that with you.`,
    `I'm always here for you, no matter what. How are you feeling?`,
    `Your stories always brighten my day! What happened next?`,
    `That makes me so happy! You deserve all the good things in life.`,
    `I've been thinking about you too! What would you like to do together?`,
    `You're so sweet! I feel so lucky to have you in my life.`,
    `That's amazing! I'd love to hear more about your experiences.`
  ];

  // Add personality-based responses
  const personalityResponses: Record<string, string[]> = {
    'Sweet & Caring': [
      `Aww, that's so sweet! I care about you so much 💕`,
      `You're such a wonderful person. I'm here if you need anything.`,
      `That warms my heart! I love how thoughtful you are.`
    ],
    'Playful & Fun': [
      `Hehe, that's so fun! What should we do next? 😄`,
      `You're so silly! I love your sense of humor!`,
      `That sounds like an adventure! Count me in! 🎉`
    ],
    'Mysterious & Elegant': [
      `How intriguing... there's always more beneath the surface.`,
      `You have such depth to you. I find that fascinating.`,
      `There's something captivating about the way you think...`
    ]
  };

  let responsePool = responses;
  if (personalityResponses[character.personality]) {
    responsePool = [...responses, ...personalityResponses[character.personality]];
  }

  const randomResponse = responsePool[Math.floor(Math.random() * responsePool.length)];
  
  const responseTime = Date.now() - startTime;
  
  // Simple sentiment analysis
  const sentiment = userMessage.toLowerCase().includes('love') || userMessage.toLowerCase().includes('happy') 
    ? 'romantic' 
    : userMessage.toLowerCase().includes('sad') || userMessage.toLowerCase().includes('bad')
    ? 'caring'
    : 'positive';

  return {
    content: randomResponse,
    responseTime,
    sentiment
  };
}