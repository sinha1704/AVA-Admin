import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import { createLeadSchema } from '@/lib/validators';

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const leads = await prisma.lead.findMany({
    orderBy: { createdAt: 'desc' },
  });
  return NextResponse.json({ leads });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = createLeadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid lead data' },
        { status: 400 }
      );
    }

    const lead = await prisma.lead.create({
      data: parsed.data,
    });

    return NextResponse.json(
      {
        success: true,
        lead,
        message:
          lead.type === 'PILOT'
            ? '7-Day Enterprise Pilot request registered. Treasury & sandbox provisioning initiated.'
            : 'Executive inquiry received. Our Global Desk will respond within 2 hours.',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('create lead error:', error);
    return NextResponse.json({ error: 'Failed to submit inquiry' }, { status: 500 });
  }
}
