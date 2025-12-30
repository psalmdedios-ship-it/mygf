import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Character from '@/models/Character';
import { getUserFromRequest } from '@/lib/auth';
import { generateCharacterVariations, generateCharacterOutfits, generateCharacterMoods } from '@/lib/imageGenerator';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();
    const { id } = await params;

    const user = getUserFromRequest(request);
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { type = 'variations', count = 3, options = [] } = body;

    // Get character
    const character = await Character.findOne({
      _id: id,
      userId: user.userId
    });

    if (!character) {
      return NextResponse.json(
        { error: 'Character not found' },
        { status: 404 }
      );
    }

    // Prepare character data for image generation
    const characterImageData = {
      name: character.name,
      personality: character.personality,
      appearance: character.appearance,
      interests: character.interests,
      quality: 'high' as const
    };

    let generatedImages;

    switch (type) {
      case 'variations':
        generatedImages = await generateCharacterVariations(characterImageData, count);
        break;
      
      case 'outfits':
        const outfits = options.length > 0 ? options : [
          'casual wear', 'elegant dress', 'sporty outfit', 'formal attire'
        ];
        generatedImages = await generateCharacterOutfits(characterImageData, outfits);
        break;
      
      case 'moods':
        const moods = options.length > 0 ? options : [
          'happy', 'romantic', 'playful', 'mysterious'
        ];
        generatedImages = await generateCharacterMoods(characterImageData, moods);
        break;
      
      default:
        return NextResponse.json(
          { error: 'Invalid generation type. Use: variations, outfits, or moods' },
          { status: 400 }
        );
    }

    return NextResponse.json(
      {
        success: true,
        type,
        character: {
          id: character._id,
          name: character.name
        },
        images: generatedImages,
        count: generatedImages.length
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Character variation generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate character variations' },
      { status: 500 }
    );
  }
}

// GET endpoint to get available generation options
export async function GET(request: NextRequest) {
  try {
    const user = getUserFromRequest(request);
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const generationOptions = {
      types: [
        {
          id: 'variations',
          name: 'Character Variations',
          description: 'Generate different poses and expressions',
          maxCount: 6,
          estimatedTime: 120 // seconds
        },
        {
          id: 'outfits',
          name: 'Outfit Changes',
          description: 'See your character in different outfits',
          options: [
            'casual wear', 'elegant dress', 'sporty outfit', 'formal attire',
            'summer dress', 'winter coat', 'party dress', 'business attire'
          ],
          estimatedTime: 180
        },
        {
          id: 'moods',
          name: 'Mood Expressions',
          description: 'Different emotional expressions',
          options: [
            'happy', 'romantic', 'playful', 'mysterious', 'confident',
            'shy', 'excited', 'thoughtful', 'flirty', 'caring'
          ],
          estimatedTime: 150
        }
      ],
      qualities: ['standard', 'high', 'ultra'],
      maxGenerationsPerDay: {
        free: 3,
        premium: 20,
        yearly: 50
      }
    };

    return NextResponse.json(generationOptions, { status: 200 });

  } catch (error) {
    console.error('Get generation options error:', error);
    return NextResponse.json(
      { error: 'Failed to get generation options' },
      { status: 500 }
    );
  }
}