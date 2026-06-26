import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import connectDB from '../../../../lib/mongodb';
import User from '../../../../models/User';

const JWT_SECRET = process.env.JWT_SECRET;

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, password } = body;
    
    // Validation
    if (!name || !email || !password) {
      return NextResponse.json({ 
        success: false,
        message: 'Please provide name, email, and password' 
      }, { status: 400 });
    }
    
    if (password.length < 6) {
      return NextResponse.json({ 
        success: false,
        message: 'Password must be at least 6 characters' 
      }, { status: 400 });
    }
    
    await connectDB();
    
    // Check if user already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return NextResponse.json({ 
        success: false,
        message: 'Email already registered' 
      }, { status: 400 });
    }
    
    // Create new user
    const user = new User({ name, email: email.toLowerCase(), password });
    await user.save();
    
    // Generate JWT token
    const token = jwt.sign(
      { id: user._id, email: user.email },
      JWT_SECRET,
      { expiresIn: '30d' }
    );
    
    return NextResponse.json({
      success: true,
      message: 'Registration successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    }, { status: 201 });
  } catch (err) {
    console.error('❌ Registration error:', err);
    
    // Handle mongoose validation errors
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map(e => e.message);
      return NextResponse.json({ 
        success: false,
        message: messages[0] 
      }, { status: 400 });
    }
    
    return NextResponse.json({ 
      success: false,
      message: 'Server error during registration' 
    }, { status: 500 });
  }
}
