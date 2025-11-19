"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { RoleGate } from "@/components/RoleGate";
import { API } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import type { Patient } from "@/lib/type";

export default function DashboardPage() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const me = useAuth((s) => s.me);

  type SortField = "mrn" | "name" | "sex";
  const [sortField, setSortField] = useState<SortField>("mrn");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  function handleSortClick(field: SortField) {
    if (field === sortField) {
      // toggle direction
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("asc");
    }
  }

  const sortedPatients = useMemo(() => {
    const copy = [...patients];
    copy.sort((a, b) => {
      const av = (a[sortField] ?? "") as string;
      const bv = (b[sortField] ?? "") as string;
      if (av < bv) return sortDir === "asc" ? -1 : 1;
      if (av > bv) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
    return copy;
    }, [patients, sortField, sortDir]);


  useEffect(() => {
    API.listPatients()
      .then((d: any) => {
        const items: Patient[] = d.results ?? d;
        setPatients(items);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <RoleGate allow={["DOCTOR", "ADMIN"]}>
      <AppShell
        title="Dashboard"
        subtitle={`Welcome, ${me?.username ?? "clinician"}`}
        actions={
          <Link
            href="/patients/new"
            className="inline-flex items-center px-3 py-1.5 rounded-full bg-white text-black text-xs font-medium hover:bg-slate-200 transition-colors"
          >
            + New patient
          </Link>
        }
      >
        {/* Quick stats */}
        <div className="grid gap-4 md:grid-cols-3 mb-6">
          <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
            <p className="text-xs text-slate-400">Total patients</p>
            <p className="text-2xl font-semibold mt-1">{patients.length}</p>
          </div>
          <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
            <p className="text-xs text-slate-400">Active models</p>
            <p className="text-2xl font-semibold mt-1">1</p>
            <p className="text-[10px] text-slate-500 mt-1">
              Default risk model (demo)
            </p>
          </div>
          <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
            <p className="text-xs text-slate-400">Today&apos;s predictions</p>
            <p className="text-2xl font-semibold mt-1">0</p>
            <p className="text-[10px] text-slate-500 mt-1">
              We&apos;ll wire this to real data later.
            </p>
          </div>
        </div>

        {/* Recent patients */}
        <div className="bg-white/5 rounded-2xl overflow-hidden border border-white/10 text-sm">
          <div className="flex items-center justify-between px-4 py-3 bg-white/10">
            <h2 className="font-medium text-sm">Recent patients</h2>
            <Link
              href="/patients"
              className="text-xs text-slate-300 hover:text-white"
            >
              View all →
            </Link>
          </div>
          {loading ? (
            <p className="px-4 py-4 text-xs text-slate-400">
              Loading patients…
            </p>
          ) : (
            <table className="w-full">
              <thead className="bg-white/5">
                <tr>
                  <th
                    className="text-left px-4 py-2 cursor-pointer select-none"
                    onClick={() => handleSortClick("mrn")}
                  >
                    MRN{" "}
                    {sortField === "mrn" && (
                      <span>{sortDir === "asc" ? "▲" : "▼"}</span>
                    )}
                  </th>
                  <th
                    className="text-left px-4 py-2 cursor-pointer select-none"
                    onClick={() => handleSortClick("name")}
                  >
                    Name{" "}
                    {sortField === "name" && (
                      <span>{sortDir === "asc" ? "▲" : "▼"}</span>
                    )}
                  </th>
                  <th
                    className="text-left px-4 py-2 cursor-pointer select-none"
                    onClick={() => handleSortClick("sex")}
                  >
                    Sex{" "}
                    {sortField === "sex" && (
                      <span>{sortDir === "asc" ? "▲" : "▼"}</span>
                    )}
                  </th>
                  <th className="text-right px-4 py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {sortedPatients.map((p) => (
                  <tr 
                    key={p.id} 
                    className="border-t border-white/5 hover:bg-white/5 transition-colors"
                  >
                    <td className="px-4 py-2 text-xs">{p.mrn}</td>
                    <td className="px-4 py-2 text-xs">{p.name}</td>
                    <td className="px-4 py-2 text-xs">{p.sex}</td>
                    <td className="px-4 py-2 text-right text-xs">
                      <Link
                        href={`/patients/${p.id}`}
                        className="text-sky-300 hover:text-sky-200"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
                {sortedPatients.length === 0 && !loading && (
                  <tr>
                    <td
                      className="px-4 py-4 text-center text-slate-400 text-xs"
                      colSpan={4}
                    >
                      No patients yet. Create the first one from the top-right
                      button.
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
