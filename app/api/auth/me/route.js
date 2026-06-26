import { NextResponse } from 'next/server';
import { verifyAuth } from '../../../../lib/auth';

export async function GET(request) {
  const auth = await verifyAuth(request);
  if (auth.error) {
    return NextResponse.json({ 
      success: false, 
      message: auth.error,
    }, { status: auth.status });
  }

  const { user } = auth;
  
  return NextResponse.json({
    success: true,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
}
