"use client";

import AuthGuard from "@/components/AuthGuard";
import UserMenu from "@/components/UserMenu";
import Link from "next/link";

const myTasks = [
  { id: "T-104", title: "Submit weekly status report", due: "Today", priority: "High" },
  { id: "T-102", title: "Review client mockups — Acme Corp", due: "Tomorrow", priority: "Medium" },
  { id: "T-099", title: "Update profile documents", due: "This week", priority: "Low" },
];

const announcements = [
  { title: "Office closed on June 15", body: "Public holiday — Eid celebration.", when: "2 days ago" },
  { title: "New health insurance policy", body: "Updated coverage details available in HR portal.", when: "5 days ago" },
];

export default function PortalPage() {
  return (
    <AuthGuard allow="user">
      {(session) => (
        <div className="min-h-screen bg-slate-50">
          {/* Top bar */}
          <header className="sticky top-0 z-10 bg-white border-b border-slate-200">
            <div className="max-w-6xl mx-auto flex items-center justify-between px-4 md:px-8 h-16">
              <Link href="/portal" className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold">
                  I
                </div>
                <div className="leading-tight">
                  <p className="text-sm font-semibold text-slate-900">Infineeds</p>
                  <p className="text-xs text-slate-500">Employee Portal</p>
                </div>
              </Link>

              <UserMenu />
            </div>
          </header>

          <main className="max-w-6xl mx-auto px-4 md:px-8 py-8">
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-slate-900">
                Hi, {session.name.split(" ")[0]}
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Your workspace at a glance.
              </p>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <QuickStat label="Tasks open" value="3" tone="indigo" />
              <QuickStat label="Leaves balance" value="14d" tone="emerald" />
              <QuickStat label="Hours this week" value="32h" tone="amber" />
              <QuickStat label="Next payday" value="Jun 30" tone="violet" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-8">
              {/* My tasks */}
              <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-semibold text-slate-900">My Tasks</h2>
                  <a href="#" className="text-sm font-medium text-indigo-600 hover:text-indigo-700">
                    View all
                  </a>
                </div>
                <ul className="space-y-2">
                  {myTasks.map((t) => (
                    <li
                      key={t.id}
                      className="flex items-center gap-3 px-3 py-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                    >
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-900 truncate">
                          {t.title}
                        </p>
                        <p className="text-xs text-slate-500">
                          {t.id} · Due {t.due}
                        </p>
                      </div>
                      <span
                        className={`text-xs font-semibold px-2 py-1 rounded ${
                          t.priority === "High"
                            ? "bg-rose-50 text-rose-700"
                            : t.priority === "Medium"
                              ? "bg-amber-50 text-amber-700"
                              : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {t.priority}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick actions */}
              <div className="bg-white rounded-xl border border-slate-200 p-6">
                <h2 className="text-base font-semibold text-slate-900 mb-4">
                  Quick Actions
                </h2>
                <div className="space-y-2">
                  {[
                    { label: "Apply for leave", icon: "📅" },
                    { label: "View payslip", icon: "💵" },
                    { label: "Submit timesheet", icon: "⏱️" },
                    { label: "Update profile", icon: "👤" },
                  ].map((a) => (
                    <button
                      key={a.label}
                      type="button"
                      className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-slate-700 bg-slate-50 hover:bg-indigo-50 hover:text-indigo-700 rounded-lg transition-colors text-left"
                    >
                      <span className="text-base">{a.icon}</span>
                      <span className="flex-1">{a.label}</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Announcements */}
            <div className="mt-8 bg-white rounded-xl border border-slate-200 p-6">
              <h2 className="text-base font-semibold text-slate-900 mb-4">
                Announcements
              </h2>
              <ul className="space-y-4">
                {announcements.map((a, i) => (
                  <li key={i} className="flex gap-3">
                    <div className="w-1 rounded bg-indigo-500 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900">{a.title}</p>
                      <p className="text-sm text-slate-600 mt-0.5">{a.body}</p>
                      <p className="text-xs text-slate-400 mt-1">{a.when}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </main>
        </div>
      )}
    </AuthGuard>
  );
}

function QuickStat({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "indigo" | "emerald" | "amber" | "violet";
}) {
  const tones: Record<typeof tone, string> = {
    indigo: "bg-indigo-50 text-indigo-700",
    emerald: "bg-emerald-50 text-emerald-700",
    amber: "bg-amber-50 text-amber-700",
    violet: "bg-violet-50 text-violet-700",
  };
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4">
      <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
        {label}
      </p>
      <p className={`mt-2 text-2xl font-bold inline-block px-2 py-0.5 rounded ${tones[tone]}`}>
        {value}
      </p>
    </div>
  );
}
