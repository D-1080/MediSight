// components/RoleGate.tsx
"use client";

import { ReactNode, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";

type Role = "ADMIN" | "DOCTOR" | "ANALYST" | "PATIENT";

export function RoleGate({ allow, children }: { allow: Role[]; children: ReactNode }) {
  const router = useRouter();
  const me = useAuth((s) => s.me);

  useEffect(() => {
    if (!me) {
      // not loaded / not logged in -> go to login
      router.push("/login");
      return;
    }
    if (!allow.includes(me.role)) {
      // role not allowed -> small forbidden page
      router.push("/forbidden");
    }
  }, [me, allow, router]);

  if (!me) return <p className="p-4 text-sm text-gray-400">Checking permissions…</p>;
  if (!allow.includes(me.role)) return null;

  return <>{children}</>;
}
