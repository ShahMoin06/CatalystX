import { NextResponse } from 'next/server';
import { verifyAuth } from '../../../../lib/auth';
import User from '../../../../models/User';

export async function PUT(request) {
  const auth = await verifyAuth(request);
  if (auth.error) {
    return NextResponse.json({ 
      success: false, 
      message: auth.error,
    }, { status: auth.status });
  }

  try {
    const body = await request.json();
    const { name } = body;
    
    if (!name) {
      return NextResponse.json({ 
        success: false,
        message: 'Name is required',
      }, { status: 400 });
    }
    
    const user = await User.findByIdAndUpdate(
      auth.userId,
      { name },
      { new: true, runValidators: true },
    );
    
    return NextResponse.json({
      success: true,
      message: 'Profile updated',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error('❌ Update profile error:', err);
    
    // Handle mongoose validation errors
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map(e => e.message);
      return NextResponse.json({ 
        success: false,
        message: messages[0],
      }, { status: 400 });
    }
    
    return NextResponse.json({ 
      success: false,
      message: 'Server error',
    }, { status: 500 });
  }
}
