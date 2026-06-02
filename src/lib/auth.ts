// Mock auth — replace with Supabase later.
// When wiring Supabase:
//   1. npm i @supabase/supabase-js @supabase/ssr
//   2. Add NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local
//   3. Replace signIn/signOut/getSession with Supabase client calls
//   4. Read role from user_metadata or a profiles table

export type Role = "admin" | "user";

export type SignInResult =
  | { ok: true; session: Session }
  | { ok: false; error: "invalid_credentials" | "wrong_portal" };

export type Session = {
  email: string;
  name: string;
  role: Role;
};

const STORAGE_KEY = "infineeds_session";

const MOCK_USERS: Record<string, { password: string; name: string; role: Role }> = {
  "admin@infineeds.com": { password: "admin123", name: "Admin User", role: "admin" },
  "user@infineeds.com": { password: "user123", name: "Team Member", role: "user" },
};

export function signIn(
  email: string,
  password: string,
  requiredRole: Role
): SignInResult {
  const record = MOCK_USERS[email.toLowerCase()];
  if (!record || record.password !== password) {
    return { ok: false, error: "invalid_credentials" };
  }
  if (record.role !== requiredRole) {
    return { ok: false, error: "wrong_portal" };
  }
  const session: Session = { email, name: record.name, role: record.role };
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  }
  return { ok: true, session };
}

export function signOut() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_KEY);
  }
}

export function getSession(): Session | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Session;
  } catch {
    return null;
  }
}

export function dashboardPathFor(role: Role): string {
  return role === "admin" ? "/dashboard" : "/portal";
}

export function loginPathFor(role: Role): string {
  return role === "admin" ? "/admin/login" : "/portal/login";
}
