"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  dashboardPathFor,
  getSession,
  loginPathFor,
  type Role,
  type Session,
} from "@/lib/auth";

type Props = {
  allow: Role;
  children: (session: Session) => React.ReactNode;
};

export default function AuthGuard({ allow, children }: Props) {
  const router = useRouter();
  const [session, setSession] = useState<Session | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const s = getSession();
    if (!s) {
      router.replace(loginPathFor(allow));
      return;
    }
    if (s.role !== allow) {
      router.replace(dashboardPathFor(s.role));
      return;
    }
    setSession(s);
    setChecked(true);
  }, [allow, router]);

  if (!checked || !session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex items-center gap-3 text-slate-500 text-sm">
          <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
          Verifying session...
        </div>
      </div>
    );
  }

  return <>{children(session)}</>;
}
