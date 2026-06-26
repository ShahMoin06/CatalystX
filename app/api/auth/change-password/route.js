import { NextResponse } from 'next/server';
import { verifyAuth } from '../../../../lib/auth';
import User from '../../../../models/User';

export async function POST(request) {
  const auth = await verifyAuth(request);
  if (auth.error) {
    return NextResponse.json({ 
      success: false, 
      message: auth.error,
    }, { status: auth.status });
  }

  try {
    const body = await request.json();
    const { currentPassword, newPassword } = body;
    
    if (!currentPassword || !newPassword) {
      return NextResponse.json({ 
        success: false,
        message: 'Please provide current and new password',
      }, { status: 400 });
    }
    
    if (newPassword.length < 6) {
      return NextResponse.json({ 
        success: false,
        message: 'New password must be at least 6 characters',
      }, { status: 400 });
    }
    
    const user = await User.findById(auth.userId).select('+password');
    if (!user) {
      return NextResponse.json({
        success: false,
        message: 'User not found',
      }, { status: 404 });
    }
    
    const isPasswordValid = await user.comparePassword(currentPassword);
    if (!isPasswordValid) {
      return NextResponse.json({ 
        success: false,
        message: 'Current password is incorrect',
      }, { status: 400 });
    }
    
    user.password = newPassword;
    await user.save();
    
    return NextResponse.json({
      success: true,
      message: 'Password changed successfully',
    });
  } catch (err) {
    console.error('❌ Change password error:', err);
    return NextResponse.json({ 
      success: false,
      message: 'Server error',
    }, { status: 500 });
  }
}
