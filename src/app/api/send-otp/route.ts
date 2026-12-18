import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sendOtpSchema } from '@/lib/validators';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = sendOtpSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid input' },
        { status: 400 }
      );
    }

    const { phone, countryCode, market, useCase, consentAccepted } = parsed.data;
    const otpCode = Math.floor(1000 + Math.random() * 9000).toString();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    const session = await prisma.otpSession.create({
      data: {
        phone: phone.trim(),
        countryCode,
        market,
        useCase,
        otpCode,
        consentAccepted,
        expiresAt,
      },
    });

    return NextResponse.json({
      success: true,
      sessionId: session.id,
      message: `4-digit verification code dispatched to ${countryCode} ${phone}`,
      // Exposed for sandbox/demo verification; in production, dispatch via Twilio/Retell SMS
      demoOtp: otpCode,
    });
  } catch (error) {
    console.error('send-otp error:', error);
    return NextResponse.json({ error: 'Failed to dispatch OTP' }, { status: 500 });
  }
}
