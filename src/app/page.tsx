"use client";

import LoginModal from "@/components/LoginModal";
import { useEffect, useState } from "react";
import type { Role } from "@/lib/auth";

function getGreeting(date: Date) {
  const h = date.getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

export default function Landing() {
  const [greeting, setGreeting] = useState("Welcome");
  const [modalRole, setModalRole] = useState<Role | null>(null);

  useEffect(() => {
    setGreeting(getGreeting(new Date()));
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/Infibook GIF.gif"
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-50"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/50 to-slate-950/90" />

      <div className="relative z-10 flex flex-col min-h-screen">
        <header className="flex items-center px-6 md:px-10 py-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
              I
            </div>
            <div className="leading-tight">
              <p className="text-base font-semibold text-white">Infineeds</p>
              <p className="text-xs text-indigo-200">Solutions LLC</p>
            </div>
          </div>
        </header>

        <main className="flex-1 flex items-center justify-center px-6 py-10">
          <div className="w-full max-w-3xl">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-white">
                {greeting}.
              </h1>
              <p className="mt-3 text-base text-slate-300">
                Choose how you&apos;d like to sign in.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <RoleCard
                role="admin"
                title="Admin"
                description="Manage clients, projects, team, and reports."
                onClick={() => setModalRole("admin")}
              />
              <RoleCard
                role="user"
                title="Employee"
                description="View your tasks, leaves, payslips, and updates."
                onClick={() => setModalRole("user")}
              />
            </div>
          </div>
        </main>

        <footer className="px-6 md:px-10 py-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Infineeds Solutions LLC
        </footer>
      </div>

      <LoginModal
        open={modalRole !== null}
        role={modalRole ?? "admin"}
        onClose={() => setModalRole(null)}
        onSwitchRole={() =>
          setModalRole((r) => (r === "admin" ? "user" : "admin"))
        }
      />
    </div>
  );
}

function RoleCard({
  role,
  title,
  description,
  onClick,
}: {
  role: Role;
  title: string;
  description: string;
  onClick: () => void;
}) {
  const isAdmin = role === "admin";
  const accent = isAdmin
    ? {
        iconBg: "bg-indigo-500/20 group-hover:bg-indigo-500/30",
        iconRing: "ring-indigo-400/30",
        iconColor: "text-indigo-200",
        glow: "group-hover:shadow-indigo-500/30",
        chevron: "text-indigo-300",
        border: "group-hover:border-indigo-400/40",
      }
    : {
        iconBg: "bg-emerald-500/20 group-hover:bg-emerald-500/30",
        iconRing: "ring-emerald-400/30",
        iconColor: "text-emerald-200",
        glow: "group-hover:shadow-emerald-500/30",
        chevron: "text-emerald-300",
        border: "group-hover:border-emerald-400/40",
      };

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex flex-col items-center text-center p-6 rounded-2xl bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 ${accent.border} shadow-xl ${accent.glow} transition-all duration-200`}
    >
      <div
        className={`w-12 h-12 rounded-xl ${accent.iconBg} ring-1 ${accent.iconRing} flex items-center justify-center transition-colors`}
      >
        {isAdmin ? (
          <svg className={`w-6 h-6 ${accent.iconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        ) : (
          <svg className={`w-6 h-6 ${accent.iconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        )}
      </div>
      <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>
      <p className="mt-1 text-sm text-slate-300/90">{description}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-white/80 group-hover:text-white">
        Continue
        <svg className={`w-3.5 h-3.5 ${accent.chevron} group-hover:translate-x-0.5 transition-transform`} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </span>
    </button>
  );
}
