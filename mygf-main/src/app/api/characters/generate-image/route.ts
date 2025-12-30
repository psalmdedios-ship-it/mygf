import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import { getUserFromRequest } from '@/lib/auth';
import { generateCharacterImage, validateImagePrompt, type CharacterImagePrompt } from '@/lib/imageGenerator';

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
      mood,
      setting,
      quality = 'high'
    } = body;

    // Validate input
    const characterData: CharacterImagePrompt = {
      name,
      personality,
      appearance,
      interests: interests || [],
      mood,
      setting,
      quality
    };

    const validation = validateImagePrompt(characterData);
    if (!validation.isValid) {
      return NextResponse.json(
        { error: 'Invalid character data', details: validation.errors },
        { status: 400 }
      );
    }

    // Generate character image
    const generatedImage = await generateCharacterImage(characterData);

    return NextResponse.json(
      {
        success: true,
        image: generatedImage,
        estimatedTime: generatedImage.metadata.generationTime
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Character image generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate character image' },
      { status: 500 }
    );
  }
}

// GET endpoint to check generation status or get sample images
export async function GET(request: NextRequest) {
  try {
    const user = getUserFromRequest(request);
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Return sample character images for inspiration
    const sampleImages = [
      {
        url: "https://placehold.co/400x500?text=Elegant+Brunette+AI+Girlfriend+Portrait",
        prompt: "Elegant brunette woman with brown eyes, sophisticated styling",
        personality: "Mysterious & Elegant"
      },
      {
        url: "https://placehold.co/400x500?text=Playful+Blonde+AI+Companion+Smiling",
        prompt: "Playful blonde woman with blue eyes, bright smile",
        personality: "Playful & Fun"
      },
      {
        url: "https://placehold.co/400x500?text=Sweet+Redhead+AI+Girl+Caring",
        prompt: "Sweet redhead woman with green eyes, gentle expression",
        personality: "Sweet & Caring"
      },
      {
        url: "https://placehold.co/400x500?text=Confident+Black+Hair+AI+Woman",
        prompt: "Confident woman with black hair and hazel eyes",
        personality: "Confident & Flirty"
      }
    ];

    return NextResponse.json(
      {
        sampleImages,
        supportedQualities: ['standard', 'high', 'ultra'],
        estimatedTimes: {
          standard: 15,
          high: 30,
          ultra: 60
        }
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Get sample images error:', error);
    return NextResponse.json(
      { error: 'Failed to get sample images' },
      { status: 500 }
    );
  }
}