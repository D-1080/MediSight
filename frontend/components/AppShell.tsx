"use client";

import Link from "next/link";
import { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";

type Props = {
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
};

export function AppShell({ title, subtitle, actions, children }: Props) {
  const me = useAuth((s) => s.me);
  const logout = useAuth((s) => s.logout);
  const router = useRouter();

  function handleLogout() {
    logout();
    router.push("/login");
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col">
      {/* Top bar */}
      <header className="border-b border-white/10 px-6 py-3 flex items-center justify-between">
        <div className="flex items-baseline gap-2">
          {/* Logo */}
          <Link
            href="/dashboard"
            className="flex items-baseline gap-2 hover:opacity-90 transition-opacity"
          ></Link>
          <span className="font-semibold text-lg">MediSight</span>
          {me?.role && (
            <span className="text-xs text-slate-400">
              / {me.role.toLowerCase()}
            </span>
          )}
        </div>

        {/* Nav */}
        <nav className="flex gap-4 text-sm">
          <Link
            href="/dashboard"
            className="text-slate-300 hover:text-white transition-colors"
          >
            Dashboard
          </Link>
          <Link
            href="/patients"
            className="text-slate-300 hover:text-white transition-colors"
          >
            Patients
          </Link>
          <Link
            href="/visits"
            className="text-slate-300 hover:text-white transition-colors"
          >
            Visits
          </Link>
          <Link
            href="/analytics"
            className="text-slate-300 hover:text-white transition-colors"
          >
            Analytics
          </Link>
        </nav>

        {/* User + logout */}
        <div className="flex items-center gap-3 text-xs">
          {me && (
            <span className="text-slate-300">
              {me.username}
            </span>
          )}
          <button
            onClick={handleLogout}
            className="px-3 py-1 rounded-full bg-white text-black font-medium hover:bg-slate-200 transition-colors"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Page content */}
      <main className="flex-1 px-6 py-5">
        {(title || subtitle || actions) && (
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              {title && (
                <h1 className="text-xl font-semibold text-white">{title}</h1>
              )}
              {subtitle && (
                <p className="text-xs text-slate-400 mt-1">{subtitle}</p>
              )}
            </div>
            {actions && <div className="flex-shrink-0">{actions}</div>}
          </div>
        )}
        {children}
      </main>
    </div>
  );
}
