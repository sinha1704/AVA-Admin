import { redirect } from 'next/navigation';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import AdminDashboard from '@/components/AdminDashboard';

export default async function AdminPage() {
  const admin = await requireAdmin();
  if (!admin) {
    redirect('/admin/login');
  }

  const [leads, solutions, settings, otpCount, verifiedOtpCount] = await Promise.all([
    prisma.lead.findMany({ orderBy: { createdAt: 'desc' } }),
    prisma.solution.findMany({ orderBy: { number: 'asc' } }),
    prisma.siteSetting.findMany({ orderBy: { category: 'asc' } }),
    prisma.otpSession.count(),
    prisma.otpSession.count({ where: { verified: true } }),
  ]);

  return (
    <AdminDashboard
      adminUser={admin}
      initialLeads={leads.map((l) => ({
        ...l,
        createdAt: l.createdAt.toISOString(),
      }))}
      initialSolutions={solutions}
      initialSettings={settings}
      otpStats={{ total: otpCount, verified: verifiedOtpCount }}
    />
  );
}
