import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Character from '@/models/Character';
import { getUserFromRequest } from '@/lib/auth';

// GET /api/characters - Get user's characters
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

    const characters = await Character.find({ userId: user.userId });

    return NextResponse.json({ characters }, { status: 200 });

  } catch (error) {
    console.error('Get characters error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/characters - Create new character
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
    const {
      name,
      personality,
      appearance,
      interests,
      backstory,
      voiceType,
      relationshipStyle,
      image
    } = body;

    // Validation
    if (!name || !personality || !appearance) {
      return NextResponse.json(
        { error: 'Name, personality, and appearance are required' },
        { status: 400 }
      );
    }

    // Use provided image or generate placeholder
    let imageUrl = image;
    if (!imageUrl) {
      const imageDescription = `Beautiful+AI+girlfriend+${name}+with+${appearance.hairColor}+hair+and+${appearance.eyeColor}+eyes+${personality.replace(' & ', '+')}+style`;
      imageUrl = `https://placehold.co/400x500?text=${imageDescription}`;
    }

    // Create character
    const character = await Character.create({
      userId: user.userId,
      name: name.trim(),
      personality,
      appearance,
      interests: interests || [],
      backstory: backstory?.trim(),
      voiceType: voiceType || 'sweet',
      relationshipStyle: relationshipStyle || 'romantic',
      image: imageUrl,
      isOnline: true,
      isPremium: false,
      lastMessage: `Hi! I'm ${name}. I'm so excited to meet you! 💕`,
      conversationContext: {
        personality_traits: [personality],
        memory_points: [],
        relationship_level: 0,
        mood: 'happy'
      }
    });

    return NextResponse.json(
      {
        message: 'Character created successfully',
        character: {
          id: character._id,
          name: character.name,
          personality: character.personality,
          image: character.image,
          isOnline: character.isOnline,
          isPremium: character.isPremium,
          lastMessage: character.lastMessage
        }
      },
      { status: 201 }
    );

  } catch (error) {
    console.error('Create character error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}