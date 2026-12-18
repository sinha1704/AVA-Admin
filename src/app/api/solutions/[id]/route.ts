import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import { solutionSchema } from '@/lib/validators';

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  const body = await req.json();
  const parsed = solutionSchema.partial().safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid solution update' }, { status: 400 });
  }

  const solution = await prisma.solution.update({
    where: { id },
    data: parsed.data,
  });

  return NextResponse.json({ success: true, solution });
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  await prisma.solution.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
