import { NextRequest, NextResponse } from 'next/server';
import { SimpleAuth, generateSimpleToken } from '@/lib/simpleAuth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { username, email, password, confirmPassword, age, preferences } = body;

    console.log('📝 Simple registration attempt:', { username, email, age });

    // Basic validation
    if (!username || !email || !password || !confirmPassword || !age) {
      return NextResponse.json(
        { error: 'All required fields must be provided' },
        { status: 400 }
      );
    }

    if (password !== confirmPassword) {
      return NextResponse.json(
        { error: 'Passwords do not match' },
        { status: 400 }
      );
    }

    if (parseInt(age) < 18) {
      return NextResponse.json(
        { error: 'You must be 18 or older to register' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Password must be at least 6 characters long' },
        { status: 400 }
      );
    }

    // Register user
    const user = await SimpleAuth.register({
      username: username.trim(),
      email: email.trim(),
      password,
      age,
      preferences: preferences || 'none'
    });

    // Generate token
    const token = generateSimpleToken(user);

    // Create response
    const response = NextResponse.json(
      {
        message: 'User registered successfully',
        user
      },
      { status: 201 }
    );

    // Set cookie
    response.cookies.set('auth-token', token, {
      httpOnly: true,
      secure: false, // Set to true in production
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 // 7 days
    });

    return response;

  } catch (error: any) {
    console.error('Simple registration error:', error);
    return NextResponse.json(
      { error: error.message || 'Registration failed' },
      { status: 500 }
    );
  }
}