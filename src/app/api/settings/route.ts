import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import { updateSettingSchema } from '@/lib/validators';

export async function GET() {
  const settings = await prisma.siteSetting.findMany({
    orderBy: { category: 'asc' },
  });
  return NextResponse.json({ settings });
}

export async function PATCH(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const parsed = updateSettingSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid setting payload' }, { status: 400 });
  }

  const setting = await prisma.siteSetting.update({
    where: { key: parsed.data.key },
    data: { value: parsed.data.value },
  });

  return NextResponse.json({ success: true, setting });
}
