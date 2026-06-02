"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { dashboardPathFor, signIn, type Role } from "@/lib/auth";

type Props = {
  role: Role;
  title: string;
  subtitle: string;
  panelTitle: string;
  panelBody: string;
  accent: "indigo" | "emerald";
  otherPortal: { label: string; href: string };
  demoEmail: string;
  demoPassword: string;
};

const accentClasses = {
  indigo: {
    gradient: "from-indigo-600 via-indigo-700 to-violet-800",
    blobA: "bg-white",
    blobB: "bg-indigo-300",
    button: "bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400",
    ring: "focus:border-indigo-500 focus:ring-indigo-100",
    link: "text-indigo-600 hover:text-indigo-700",
    logoBg: "bg-indigo-600",
    badge: "text-indigo-200",
  },
  emerald: {
    gradient: "from-emerald-600 via-emerald-700 to-teal-800",
    blobA: "bg-white",
    blobB: "bg-emerald-300",
    button: "bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400",
    ring: "focus:border-emerald-500 focus:ring-emerald-100",
    link: "text-emerald-600 hover:text-emerald-700",
    logoBg: "bg-emerald-600",
    badge: "text-emerald-200",
  },
};

export default function LoginForm(props: Props) {
  const c = accentClasses[props.accent];
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const result = signIn(email.trim(), password, props.role);
    if (!result.ok) {
      if (result.error === "wrong_portal") {
        setError(
          props.role === "admin"
            ? "This account is for the employee portal. Please use the Employee login."
            : "This account is for admin access. Please use the Admin login."
        );
      } else {
        setError("Invalid email or password.");
      }
      setLoading(false);
      return;
    }

    router.push(dashboardPathFor(result.session.role));
  }

  return (
    <div className="min-h-screen flex">
      {/* Left side — branding */}
      <div
        className={`hidden lg:flex lg:w-1/2 bg-gradient-to-br ${c.gradient} relative overflow-hidden`}
      >
        <div className="absolute inset-0 opacity-20">
          <div className={`absolute top-20 left-20 w-72 h-72 ${c.blobA} rounded-full blur-3xl`} />
          <div className={`absolute bottom-20 right-20 w-96 h-96 ${c.blobB} rounded-full blur-3xl`} />
        </div>

        <div className="relative z-10 flex flex-col justify-between p-12 text-white w-full">
          <Link href="/" className="flex items-center gap-2 w-fit">
            <div className="w-10 h-10 rounded-lg bg-white/15 backdrop-blur-sm flex items-center justify-center font-bold text-lg border border-white/20">
              I
            </div>
            <div className="leading-tight">
              <p className="text-base font-semibold">Infineeds</p>
              <p className={`text-xs ${c.badge}`}>Solutions LLC</p>
            </div>
          </Link>

          <div>
            <h2 className="text-4xl font-bold leading-tight">{props.panelTitle}</h2>
            <p className={`mt-4 max-w-md ${props.accent === "indigo" ? "text-indigo-100" : "text-emerald-100"}`}>
              {props.panelBody}
            </p>
          </div>

          <div className={`text-xs ${c.badge}`}>
            © {new Date().getFullYear()} Infineeds Solutions LLC
          </div>
        </div>
      </div>

      {/* Right side — form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-white">
        <div className="w-full max-w-md">
          <Link href="/" className="lg:hidden flex items-center gap-2 mb-8 w-fit">
            <div className={`w-9 h-9 rounded-lg ${c.logoBg} flex items-center justify-center text-white font-bold`}>
              I
            </div>
            <span className="font-semibold text-slate-900">Infineeds</span>
          </Link>

          <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-slate-100 rounded-full text-xs font-semibold text-slate-600 mb-4">
            <span
              className={`w-1.5 h-1.5 rounded-full ${props.accent === "indigo" ? "bg-indigo-500" : "bg-emerald-500"}`}
            />
            {props.role === "admin" ? "Admin access" : "Employee portal"}
          </div>

          <h1 className="text-2xl font-bold text-slate-900">{props.title}</h1>
          <p className="mt-2 text-sm text-slate-500">{props.subtitle}</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
                Email address
              </label>
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@infineeds.com"
                className={`w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none ${c.ring} focus:ring-2 placeholder:text-slate-400`}
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="password" className="block text-sm font-medium text-slate-700">
                  Password
                </label>
                <a href="#" className={`text-xs font-medium ${c.link}`}>
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`w-full px-3.5 py-2.5 pr-10 text-sm border border-slate-300 rounded-lg focus:outline-none ${c.ring} focus:ring-2 placeholder:text-slate-400`}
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
              <div className="px-3 py-2.5 text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-lg">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`w-full px-4 py-2.5 text-white text-sm font-semibold rounded-lg transition-colors ${c.button}`}
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            {props.otherPortal.label}{" "}
            <Link href={props.otherPortal.href} className={`font-semibold ${c.link}`}>
              Switch
            </Link>
          </p>

          <div className="mt-8 p-4 bg-slate-50 rounded-lg border border-slate-200">
            <p className="text-xs font-semibold text-slate-700 mb-2">Demo credentials</p>
            <div className="text-xs text-slate-600 font-mono">
              {props.demoEmail} / {props.demoPassword}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
