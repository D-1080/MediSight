"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { RoleGate } from "@/components/RoleGate";
import { AppShell } from "@/components/AppShell";
import { API } from "@/lib/api";
import type { Patient } from "@/lib/type";

export default function PatientsPage() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);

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
        title="Patients"
        subtitle="Search and manage registered patients."
        actions={
          <Link
            href="/patients/new"
            className="inline-flex items-center px-3 py-1.5 rounded-full bg-white text-black text-xs font-medium hover:bg-slate-200 transition-colors"
          >
            + New patient
          </Link>
        }
      >
        <div className="bg-white/5 rounded-2xl overflow-hidden border border-white/10 text-sm">
          <div className="px-4 py-2 bg-white/10 flex items-center justify-between">
            <span className="text-xs text-slate-300">
              Total: {patients.length}
            </span>
          </div>
          {loading ? (
            <p className="px-4 py-4 text-xs text-slate-400">
              Loading patients…
            </p>
          ) : (
            <table className="w-full">
              <thead className="bg-white/5">
                <tr>
                  <th className="text-left px-4 py-2">MRN</th>
                  <th className="text-left px-4 py-2">Name</th>
                  <th className="text-left px-4 py-2">Sex</th>
                  <th className="text-right px-4 py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {patients.map((p) => (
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
                        className="text-sky-300 hover:text-sky-200 mr-3"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
                {patients.length === 0 && !loading && (
                  <tr>
                    <td
                      className="px-4 py-4 text-center text-slate-400 text-xs"
                      colSpan={4}
                    >
                      No patients found.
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
