"use client";

import AuthGuard from "@/components/AuthGuard";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import StatCard from "@/components/StatCard";

const stats = [
  {
    label: "Total Clients",
    value: "248",
    change: "12.5%",
    trend: "up" as const,
    iconBg: "bg-indigo-50",
    icon: (
      <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m6-5.13a4 4 0 11-8 0 4 4 0 018 0zm6 0a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    label: "Active Projects",
    value: "36",
    change: "4.2%",
    trend: "up" as const,
    iconBg: "bg-emerald-50",
    icon: (
      <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
      </svg>
    ),
  },
  {
    label: "Revenue (MTD)",
    value: "$84,520",
    change: "8.1%",
    trend: "up" as const,
    iconBg: "bg-amber-50",
    icon: (
      <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    label: "Pending Tasks",
    value: "17",
    change: "3.0%",
    trend: "down" as const,
    iconBg: "bg-rose-50",
    icon: (
      <svg className="w-5 h-5 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
];

const recentActivity = [
  { who: "Anita Sharma", what: "added a new client", when: "5 min ago" },
  { who: "Rahul Verma", what: "closed project #INF-204", when: "1 hour ago" },
  { who: "Priya Patel", what: "uploaded contract for Acme Corp", when: "3 hours ago" },
  { who: "System", what: "monthly invoices generated", when: "Yesterday" },
];

export default function Home() {
  return (
    <AuthGuard allow="admin">
      {(session) => (
        <div className="min-h-screen bg-slate-50">
          <Sidebar />

          <div className="md:pl-64 flex flex-col min-h-screen">
            <Header />

            <main className="flex-1 px-4 md:px-8 py-8">
              <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-8">
                  <div>
                    <h1 className="text-2xl font-bold text-slate-900">
                      Welcome back, {session.name.split(" ")[0]}
                    </h1>
                <p className="mt-1 text-sm text-slate-500">
                  Here&apos;s what&apos;s happening at Infineeds Solutions today.
                </p>
              </div>
              <button
                type="button"
                className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                New Project
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {stats.map((s) => (
                <StatCard key={s.label} {...s} />
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-8">
              <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-semibold text-slate-900">
                    Recent Activity
                  </h2>
                  <a href="#" className="text-sm font-medium text-indigo-600 hover:text-indigo-700">
                    View all
                  </a>
                </div>
                <ul className="divide-y divide-slate-100">
                  {recentActivity.map((a, i) => (
                    <li key={i} className="py-3 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-sm font-semibold text-slate-600">
                        {a.who[0]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-slate-900">
                          <span className="font-semibold">{a.who}</span>{" "}
                          <span className="text-slate-600">{a.what}</span>
                        </p>
                        <p className="text-xs text-slate-500">{a.when}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-6">
                <h2 className="text-base font-semibold text-slate-900 mb-4">
                  Quick Actions
                </h2>
                <div className="space-y-2">
                  {[
                    "Add new client",
                    "Create invoice",
                    "Assign team member",
                    "Generate report",
                  ].map((label) => (
                    <button
                      key={label}
                      type="button"
                      className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-slate-700 bg-slate-50 hover:bg-indigo-50 hover:text-indigo-700 rounded-lg transition-colors"
                    >
                      <span>{label}</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  ))}
                </div>
              </div>
            </div>
              </div>
            </main>
          </div>
        </div>
      )}
    </AuthGuard>
  );
}
