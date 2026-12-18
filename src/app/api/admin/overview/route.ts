import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const [totalLeads, newLeads, activeSolutions, otpCount, verifiedOtpCount, recentLeads] =
    await Promise.all([
      prisma.lead.count(),
      prisma.lead.count({ where: { status: 'NEW' } }),
      prisma.solution.count({ where: { isActive: true } }),
      prisma.otpSession.count(),
      prisma.otpSession.count({ where: { verified: true } }),
      prisma.lead.findMany({ take: 5, orderBy: { createdAt: 'desc' } }),
    ]);

  return NextResponse.json({
    stats: {
      totalLeads,
      newLeads,
      activeSolutions,
      otpCount,
      verifiedOtpCount,
    },
    recentLeads,
  });
}
