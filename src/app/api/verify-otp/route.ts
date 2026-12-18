import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyOtpSchema } from '@/lib/validators';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = verifyOtpSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid OTP format' },
        { status: 400 }
      );
    }

    const { sessionId, otpCode } = parsed.data;
    const session = await prisma.otpSession.findUnique({
      where: { id: sessionId },
    });

    if (!session) {
      return NextResponse.json({ error: 'OTP session not found' }, { status: 404 });
    }

    if (session.expiresAt < new Date()) {
      return NextResponse.json({ error: 'OTP expired. Please request a new code.' }, { status: 400 });
    }

    if (session.otpCode !== otpCode) {
      return NextResponse.json({ error: 'Incorrect 4-digit OTP code' }, { status: 400 });
    }

    await prisma.otpSession.update({
      where: { id: sessionId },
      data: { verified: true },
    });

    return NextResponse.json({
      success: true,
      message: `Verified! AVA Neural Voice Agent (${session.market} • ${session.useCase.toUpperCase()}) is dialing ${session.countryCode} ${session.phone} now.`,
      callId: `ava_call_${session.id.slice(-8)}`,
    });
  } catch (error) {
    console.error('verify-otp error:', error);
    return NextResponse.json({ error: 'Failed to verify OTP' }, { status: 500 });
  }
}
