"use client";

import { ReactNode, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Role, useAuth } from "@/lib/auth";

export function RoleGate({
  allow,
  children,
}: {
  allow: Role[];
  children: ReactNode;
}) {
  const router = useRouter();
  const me = useAuth((s) => s.me);

  useEffect(() => {
    if (!me) {
      router.push("/login");
      return;
    }
    if (me.role && !allow.includes(me.role)) {
      router.push("/forbidden");
    }
  }, [me, allow, router]);

  if (!me) {
    return (
      <p className="p-4 text-xs text-slate-400">Checking permissions…</p>
    );
  }

  if (me.role && !allow.includes(me.role)) {
    return null;
  }

  return <>{children}</>;
}
