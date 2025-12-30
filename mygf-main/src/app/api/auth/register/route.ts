import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import { hashPassword, generateToken, validateEmail, validatePassword, validateAge, sanitizeInput } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();
    const { username, email, password, confirmPassword, age, preferences } = body;

    console.log('📝 Registration attempt:', { username, email, age, preferences });

    // Validation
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

    if (!validateEmail(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    const passwordValidation = validatePassword(password);
    if (!passwordValidation.isValid) {
      return NextResponse.json(
        { error: 'Password requirements not met', details: passwordValidation.errors },
        { status: 400 }
      );
    }

    if (!validateAge(parseInt(age))) {
      return NextResponse.json(
        { error: 'You must be 18 or older to register' },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUserByEmail = await User.findOne({ email: email.toLowerCase() });
    const existingUserByUsername = await User.findOne({ username: sanitizeInput(username) });
    
    if (existingUserByEmail || existingUserByUsername) {
      return NextResponse.json(
        { error: 'User with this email or username already exists' },
        { status: 409 }
      );
    }

    // Hash password
    const hashedPassword = await hashPassword(password);
    console.log('🔐 Password hashed successfully');

    // Create user
    const user = await User.create({
      username: sanitizeInput(username),
      email: email.toLowerCase(),
      password: hashedPassword,
      age: parseInt(age),
      preferences: preferences || 'none',
      ageVerified: true,
      subscription: {
        type: 'free',
        status: 'active'
      }
    });

    console.log('✅ User created successfully:', user._id);

    // Generate JWT token
    const token = generateToken({
      userId: user._id.toString(),
      email: user.email,
      username: user.username
    });

    // Create response
    const response = NextResponse.json(
      {
        message: 'User registered successfully',
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
          subscription: user.subscription
        }
      },
      { status: 201 }
    );

    // Set HTTP-only cookie
    response.cookies.set('auth-token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 // 7 days
    });

    return response;

  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}