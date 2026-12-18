'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  Users,
  Layers,
  Landmark,
  LogOut,
  ExternalLink,
  Trash2,
  Save,
  Plus,
} from 'lucide-react';

interface LeadItem {
  id: string;
  type: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  objective: string | null;
  status: string;
  notes: string | null;
  currency: string;
  amount: number | null;
  createdAt: string;
}

interface SolutionItem {
  id: string;
  number: number;
  slug: string;
  title: string;
  pillar: string;
  pillarLabel: string;
  category: string;
  deploymentWindow: string;
  description: string;
  stack: string;
  isActive: boolean;
}

interface SettingItem {
  id: string;
  key: string;
  value: string;
  label: string;
  category: string;
}

export default function AdminDashboard({
  adminUser,
  initialLeads,
  initialSolutions,
  initialSettings,
  otpStats,
}: {
  adminUser: { name: string; email: string; role: string };
  initialLeads: LeadItem[];
  initialSolutions: SolutionItem[];
  initialSettings: SettingItem[];
  otpStats: { total: number; verified: number };
}) {
  const router = useRouter();
  const [tab, setTab] = useState<'overview' | 'leads' | 'solutions' | 'settings'>('overview');
  const [leads, setLeads] = useState<LeadItem[]>(initialLeads);
  const [solutions, setSolutions] = useState<SolutionItem[]>(initialSolutions);
  const [settings, setSettings] = useState<SettingItem[]>(initialSettings);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  };

  const updateLeadStatus = async (id: string, status: string, notes?: string | null) => {
    const res = await fetch(`/api/leads/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status, notes }),
    });
    if (res.ok) {
      setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
      showToast('Lead updated');
    }
  };

  const deleteLead = async (id: string) => {
    const res = await fetch(`/api/leads/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setLeads((prev) => prev.filter((l) => l.id !== id));
      showToast('Lead deleted');
    }
  };

  const toggleSolutionActive = async (sol: SolutionItem) => {
    const res = await fetch(`/api/solutions/${sol.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isActive: !sol.isActive }),
    });
    if (res.ok) {
      setSolutions((prev) =>
        prev.map((s) => (s.id === sol.id ? { ...s, isActive: !sol.isActive } : s))
      );
      showToast(`Solution #${sol.number} ${!sol.isActive ? 'activated' : 'hidden'}`);
    }
  };

  const saveSetting = async (key: string, value: string) => {
    const res = await fetch('/api/settings', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key, value }),
    });
    if (res.ok) {
      showToast(`Saved ${key}`);
    }
  };

  const newLeadsCount = leads.filter((l) => l.status === 'NEW').length;
  const activeSolutionsCount = solutions.filter((s) => s.isActive).length;

  return (
    <div className="min-h-screen bg-[#06070A] text-slate-100 flex flex-col">
      {/* Top Bar */}
      <header className="border-b border-white/10 bg-[#0B0D13] px-4 sm:px-6 min-h-16 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-300 via-amber-500 to-amber-700 flex items-center justify-center text-black font-black text-xs">
            AVA
          </div>
          <div>
            <div className="font-bold text-sm">AVATEK ENTERPRISE ADMIN</div>
            <div className="text-[11px] text-slate-400">
              Signed in as {adminUser.name} ({adminUser.email})
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="http://localhost:3003"
            target="_blank"
            rel="noreferrer"
            className="px-3 py-1.5 rounded-lg border border-white/10 text-xs hover:border-amber-400 inline-flex items-center gap-1.5"
          >
            <ExternalLink className="w-3.5 h-3.5" /> View Live Portal
          </a>
          <button
            onClick={handleLogout}
            className="px-3 py-1.5 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 text-xs inline-flex items-center gap-1.5 hover:bg-red-500/20"
          >
            <LogOut className="w-3.5 h-3.5" /> Logout
          </button>
        </div>
      </header>

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs shadow-lg">
          ✓ {toast}
        </div>
      )}

      <div className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 grid lg:grid-cols-12 gap-6">
        {/* Sidebar */}
        <aside className="lg:col-span-3 space-y-2">
          <button
            onClick={() => setTab('overview')}
            className={`w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-medium ${
              tab === 'overview' ? 'gold-btn' : 'surface-card text-slate-300 hover:border-amber-400/40'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" /> Overview
          </button>
          <button
            onClick={() => setTab('leads')}
            className={`w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-medium ${
              tab === 'leads' ? 'gold-btn' : 'surface-card text-slate-300 hover:border-amber-400/40'
            }`}
          >
            <Users className="w-4 h-4" /> Leads &amp; Inquiries ({leads.length})
          </button>
          <button
            onClick={() => setTab('solutions')}
            className={`w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-medium ${
              tab === 'solutions' ? 'gold-btn' : 'surface-card text-slate-300 hover:border-amber-400/40'
            }`}
          >
            <Layers className="w-4 h-4" /> 25-Solutions CMS ({solutions.length})
          </button>
          <button
            onClick={() => setTab('settings')}
            className={`w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-medium ${
              tab === 'settings' ? 'gold-btn' : 'surface-card text-slate-300 hover:border-amber-400/40'
            }`}
          >
            <Landmark className="w-4 h-4" /> Treasury &amp; Settings
          </button>
        </aside>

        {/* Main Content */}
        <section className="lg:col-span-9 space-y-6">
          {tab === 'overview' && (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="surface-card rounded-2xl p-5">
                  <div className="text-xs text-slate-400">Total Leads</div>
                  <div className="text-3xl font-extrabold mt-1">{leads.length}</div>
                </div>
                <div className="surface-card rounded-2xl p-5 border-amber-500/30">
                  <div className="text-xs text-amber-400">New / Unread</div>
                  <div className="text-3xl font-extrabold mt-1">{newLeadsCount}</div>
                </div>
                <div className="surface-card rounded-2xl p-5">
                  <div className="text-xs text-slate-400">Active Solutions</div>
                  <div className="text-3xl font-extrabold mt-1">{activeSolutionsCount} / {solutions.length}</div>
                </div>
                <div className="surface-card rounded-2xl p-5">
                  <div className="text-xs text-emerald-400">Voice OTP Sessions</div>
                  <div className="text-3xl font-extrabold mt-1">
                    {otpStats.verified} / {otpStats.total}
                  </div>
                </div>
              </div>

              <div className="surface-card rounded-2xl p-6">
                <h2 className="font-bold text-base mb-4">Recent Enterprise Inquiries</h2>
                <div className="space-y-3">
                  {leads.slice(0, 5).map((l) => (
                    <div
                      key={l.id}
                      className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-[#0B0D13] border border-white/5 text-xs"
                    >
                      <div>
                        <span className="font-bold text-amber-400 mr-2">[{l.type}]</span>
                        <span className="font-semibold">{l.name}</span> —{' '}
                        <span className="text-slate-400">{l.email}</span>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 font-mono">
                        {l.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {tab === 'leads' && (
            <div className="surface-card rounded-2xl p-6 space-y-4">
              <h2 className="font-bold text-lg">Enterprise Leads &amp; Inquiries CRM</h2>
              <div className="space-y-3">
                {leads.map((lead) => (
                  <div
                    key={lead.id}
                    className="p-4 rounded-xl bg-[#0B0D13] border border-white/10 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <span className="text-xs font-mono text-amber-400 mr-2">[{lead.type}]</span>
                        <span className="font-bold text-sm">{lead.name}</span>
                        <span className="text-xs text-slate-400 ml-2">{lead.email}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          value={lead.status}
                          onChange={(e) => updateLeadStatus(lead.id, e.target.value, lead.notes)}
                          className="rounded-lg bg-[#06070A] border border-white/10 px-2.5 py-1 text-xs"
                        >
                          <option value="NEW">NEW</option>
                          <option value="CONTACTED">CONTACTED</option>
                          <option value="QUALIFIED">QUALIFIED</option>
                          <option value="CLOSED">CLOSED</option>
                        </select>
                        <button
                          onClick={() => deleteLead(lead.id)}
                          className="p-1.5 rounded-lg text-red-400 hover:bg-red-500/10"
                          title="Delete lead"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    {lead.objective && (
                      <div className="text-xs text-slate-300">Objective: {lead.objective}</div>
                    )}
                    {lead.notes && (
                      <div className="text-xs text-slate-400 italic">Notes: {lead.notes}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'solutions' && (
            <div className="surface-card rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-lg">25-Solution Enterprise Catalog CMS</h2>
                <span className="text-xs text-slate-400 inline-flex items-center gap-1">
                  <Plus className="w-3.5 h-3.5" /> Toggle visibility live on public portal
                </span>
              </div>
              <div className="space-y-2.5">
                {solutions.map((sol) => (
                  <div
                    key={sol.id}
                    className="p-3.5 rounded-xl bg-[#0B0D13] border border-white/10 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div>
                      <span className="font-mono text-xs text-amber-400 mr-2">
                        #{String(sol.number).padStart(2, '0')}
                      </span>
                      <span className="font-semibold text-sm">{sol.title}</span>
                      <span className="ml-2 text-xs text-slate-400">({sol.category})</span>
                    </div>
                    <button
                      onClick={() => toggleSolutionActive(sol)}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                        sol.isActive
                          ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                          : 'bg-slate-800 text-slate-400 border border-white/10'
                      }`}
                    >
                      {sol.isActive ? 'Active' : 'Hidden'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'settings' && (
            <div className="surface-card rounded-2xl p-6 space-y-4">
              <h2 className="font-bold text-lg">Treasury, Bank Rails &amp; Global Settings</h2>
              <div className="space-y-4">
                {settings.map((setting) => (
                  <div
                    key={setting.id}
                    className="p-4 rounded-xl bg-[#0B0D13] border border-white/10 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-semibold text-amber-400">
                        {setting.label} ({setting.category})
                      </label>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        value={setting.value}
                        onChange={(e) =>
                          setSettings((prev) =>
                            prev.map((s) =>
                              s.key === setting.key ? { ...s, value: e.target.value } : s
                            )
                          )
                        }
                        className="flex-1 rounded-lg bg-[#06070A] border border-white/10 px-3 py-2 text-xs font-mono"
                      />
                      <button
                        onClick={() => saveSetting(setting.key, setting.value)}
                        className="gold-btn px-3 py-2 rounded-lg text-xs inline-flex items-center gap-1"
                      >
                        <Save className="w-3.5 h-3.5" /> Save
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
