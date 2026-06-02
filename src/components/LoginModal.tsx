"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { dashboardPathFor, signIn, type Role } from "@/lib/auth";

type Props = {
  open: boolean;
  onClose: () => void;
  role: Role;
  onSwitchRole: () => void;
};

const themes = {
  admin: {
    accent: "indigo",
    title: "Admin sign in",
    subtitle: "Access the management console.",
    demoEmail: "admin@infineeds.com",
    demoPassword: "admin123",
    otherLabel: "Not an admin?",
    otherCta: "Switch to Employee",
    button: "bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400",
    ring: "focus:border-indigo-500 focus:ring-indigo-100",
    link: "text-indigo-600 hover:text-indigo-700",
    dot: "bg-indigo-500",
    badge: "text-indigo-700",
  },
  user: {
    accent: "emerald",
    title: "Employee sign in",
    subtitle: "Access your tasks, leaves, and payslips.",
    demoEmail: "user@infineeds.com",
    demoPassword: "user123",
    otherLabel: "Are you an admin?",
    otherCta: "Switch to Admin",
    button: "bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400",
    ring: "focus:border-emerald-500 focus:ring-emerald-100",
    link: "text-emerald-600 hover:text-emerald-700",
    dot: "bg-emerald-500",
    badge: "text-emerald-700",
  },
} as const;

export default function LoginModal({ open, onClose, role, onSwitchRole }: Props) {
  const t = themes[role];
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) {
      setEmail("");
      setPassword("");
      setError(null);
      setShowPassword(false);
      setLoading(false);
    }
  }, [open]);

  useEffect(() => {
    setError(null);
  }, [role]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const result = signIn(email.trim(), password, role);
    if (!result.ok) {
      setError(
        result.error === "wrong_portal"
          ? role === "admin"
            ? "These credentials belong to an employee. Switch to Employee login."
            : "These credentials belong to an admin. Switch to Admin login."
          : "Invalid email or password."
      );
      setLoading(false);
      return;
    }
    router.push(dashboardPathFor(result.session.role));
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
      />

      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-[fadeIn_0.15s_ease-out]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="p-7">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-slate-100 rounded-full text-xs font-semibold text-slate-600 mb-3">
            <span className={`w-1.5 h-1.5 rounded-full ${t.dot}`} />
            {role === "admin" ? "Admin access" : "Employee portal"}
          </div>

          <h2 className="text-xl font-bold text-slate-900">{t.title}</h2>
          <p className="mt-1 text-sm text-slate-500">{t.subtitle}</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor={`email-${role}`} className="block text-sm font-medium text-slate-700 mb-1.5">
                Email address
              </label>
              <input
                id={`email-${role}`}
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@infineeds.com"
                className={`w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none ${t.ring} focus:ring-2 placeholder:text-slate-400`}
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor={`password-${role}`} className="block text-sm font-medium text-slate-700">
                  Password
                </label>
                <a href="#" className={`text-xs font-medium ${t.link}`}>
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <input
                  id={`password-${role}`}
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`w-full px-3.5 py-2.5 pr-10 text-sm border border-slate-300 rounded-lg focus:outline-none ${t.ring} focus:ring-2 placeholder:text-slate-400`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div className="px-3 py-2 text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-lg">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`w-full px-4 py-2.5 text-white text-sm font-semibold rounded-lg transition-colors ${t.button}`}
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-slate-500">
            {t.otherLabel}{" "}
            <button
              type="button"
              onClick={onSwitchRole}
              className={`font-semibold ${t.link}`}
            >
              {t.otherCta}
            </button>
          </p>

          <div className="mt-5 p-3 bg-slate-50 rounded-lg border border-slate-200">
            <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1">
              Demo
            </p>
            <div className="text-xs text-slate-700 font-mono">
              {t.demoEmail} / {t.demoPassword}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(8px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </div>
  );
}
