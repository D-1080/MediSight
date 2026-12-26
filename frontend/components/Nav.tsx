"use client";
import Link from "next/link";
import { useAuth } from "@/lib/auth";

export default function Nav() {
  const { tokens, logout } = useAuth();
  return (
    <nav className="sticky top-0 z-10 bg-white border-b">
      <div className="mx-auto max-w-5xl flex items-center justify-between p-3">
        <Link className="font-semibold" href="/dashboard">MediSight</Link>
        <div className="flex gap-3 items-center">
          <Link href="/patients/new" className="text-sm underline">New Patient</Link>
          {tokens?.access ? <button className="text-sm underline" onClick={logout}>Logout</button> : null}
        </div>
      </div>
    </nav>
  );
}
