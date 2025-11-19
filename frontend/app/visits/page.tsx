"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { RoleGate } from "@/components/RoleGate";
import { AppShell } from "@/components/AppShell";
import { API } from "@/lib/api";
import type { Visit } from "@/lib/type";

export default function VisitsPage() {
  const [visits, setVisits] = useState<Visit[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.listVisits()
      .then((d: any) => {
        const items: Visit[] = d.results ?? d;
        setVisits(items);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <RoleGate allow={["DOCTOR", "ADMIN"]}>
      <AppShell
        title="Visits"
        subtitle="All recorded clinical encounters."
      >
        <div className="bg-white/5 rounded-2xl overflow-hidden border border-white/10 text-sm">
          <div className="px-4 py-3 bg-white/10 flex items-center justify-between">
            <span className="text-xs text-slate-300">
              Total visits: {visits.length}
            </span>
          </div>
          {loading ? (
            <p className="px-4 py-4 text-xs text-slate-400">
              Loading visits…
            </p>
          ) : (
            <table className="w-full">
              <thead className="bg-white/5">
                <tr>
                  <th className="text-left px-4 py-2">ID</th>
                  <th className="text-left px-4 py-2">Patient ID</th>
                  <th className="text-left px-4 py-2">Notes</th>
                  <th className="text-left px-4 py-2">Created at</th>
                  <th className="text-right px-4 py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {visits.map((v) => (
                  <tr
                    key={v.id}
                    className="border-t border-white/5 hover:bg-white/5 transition-colors"
                  >
                    <td className="px-4 py-2 text-xs">{v.id}</td>
                    <td className="px-4 py-2 text-xs">{v.patient}</td>
                    <td className="px-4 py-2 text-xs truncate max-w-xs">
                      {v.notes || "-"}
                    </td>
                    <td className="px-4 py-2 text-xs">
                      {new Date(v.created_at).toLocaleString()}
                    </td>
                    <td className="px-4 py-2 text-right text-xs">
                      <Link
                        href={`/visits/${v.id}`}
                        className="text-sky-300 hover:text-sky-200"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
                {visits.length === 0 && !loading && (
                  <tr>
                    <td
                      className="px-4 py-4 text-center text-slate-400 text-xs"
                      colSpan={5}
                    >
                      No visits yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </AppShell>
    </RoleGate>
  );
}
