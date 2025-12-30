import { NextRequest, NextResponse } from 'next/server';
import { SimpleAuth, generateSimpleToken } from '@/lib/simpleAuth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    console.log('🔑 Simple login attempt for:', email);

    // Basic validation
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Login user
    const user = await SimpleAuth.login(email.trim(), password);

    // Generate token
    const token = generateSimpleToken(user);

    // Create response
    const response = NextResponse.json(
      {
        message: 'Login successful',
        user
      },
      { status: 200 }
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
    console.error('Simple login error:', error);
    return NextResponse.json(
      { error: error.message || 'Login failed' },
      { status: 500 }
    );
  }
}