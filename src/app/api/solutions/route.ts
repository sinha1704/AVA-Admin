import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import { solutionSchema } from '@/lib/validators';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const includeInactive = searchParams.get('all') === 'true';

  if (includeInactive) {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
  }

  const solutions = await prisma.solution.findMany({
    where: includeInactive ? undefined : { isActive: true },
    orderBy: { number: 'asc' },
  });

  return NextResponse.json({ solutions });
}

export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = solutionSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid solution data' },
        { status: 400 }
      );
    }

    const solution = await prisma.solution.create({
      data: parsed.data,
    });

    return NextResponse.json({ success: true, solution }, { status: 201 });
  } catch (error) {
    console.error('create solution error:', error);
    return NextResponse.json({ error: 'Failed to create solution' }, { status: 500 });
  }
}
