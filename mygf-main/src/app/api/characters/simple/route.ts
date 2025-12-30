import { NextRequest, NextResponse } from 'next/server';
import { SimpleAuth } from '@/lib/simpleAuth';
import { verifySimpleToken } from '@/lib/simpleAuth';

// GET /api/characters/simple - Get user's characters
export async function GET(request: NextRequest) {
  try {
    // Get token from cookie
    const token = request.cookies.get('auth-token')?.value;
    if (!token) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const user = verifySimpleToken(token);
    if (!user) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      );
    }

    const characters = await SimpleAuth.getUserCharacters(user.userId);

    return NextResponse.json({ characters }, { status: 200 });

  } catch (error) {
    console.error('Get characters error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/characters/simple - Create new character
export async function POST(request: NextRequest) {
  try {
    // Get token from cookie
    const token = request.cookies.get('auth-token')?.value;
    if (!token) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const user = verifySimpleToken(token);
    if (!user) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { name, personality, appearance, interests, backstory, image } = body;

    // Validation
    if (!name || !personality) {
      return NextResponse.json(
        { error: 'Name and personality are required' },
        { status: 400 }
      );
    }

    // Create character
    const character = await SimpleAuth.createCharacter(user.userId, {
      name: name.trim(),
      personality,
      appearance,
      interests: interests || [],
      backstory: backstory?.trim(),
      image: image || `https://placehold.co/400x500?text=${name}+AI+Girlfriend`
    });

    return NextResponse.json(
      {
        message: 'Character created successfully',
        character: {
          id: character.id,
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