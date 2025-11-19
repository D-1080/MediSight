"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { RoleGate } from "@/components/RoleGate";
import { AppShell } from "@/components/AppShell";
import { API } from "@/lib/api";
import type { Patient, Visit } from "@/lib/type";

export default function PatientDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = Number(params.id);

  const [patient, setPatient] = useState<Patient | null>(null);
  const [visits, setVisits] = useState<Visit[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    async function load() {
      try {
        const p = await API.getPatient(id);
        setPatient(p);

        const vResp: any = await API.listVisitsByPatient(id);
        const vItems: Visit[] = vResp.results ?? vResp;
        setVisits(vItems);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  return (
    <RoleGate allow={["DOCTOR", "ADMIN"]}>
      <AppShell
        title={patient ? patient.name : "Patient"}
        subtitle={patient ? `MRN: ${patient.mrn}` : ""}
        actions={
          patient && (
            <button
              onClick={() => router.push(`/visits/new?patient=${patient.id}`)}
              className="inline-flex items-center px-3 py-1.5 rounded-full bg-white text-black text-xs font-medium hover:bg-slate-200 transition-colors"
            >
              + New visit
            </button>
          )
        }
      >
        {loading && (
          <p className="text-xs text-slate-400">Loading patient details…</p>
        )}

        {patient && (
          <div className="mb-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
              <p className="text-xs text-slate-400">Name</p>
              <p className="text-sm font-medium">{patient.name}</p>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
              <p className="text-xs text-slate-400">Sex</p>
              <p className="text-sm font-medium">{patient.sex || "-"}</p>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
              <p className="text-xs text-slate-400">Created at</p>
              <p className="text-sm font-medium text-slate-200">
                {new Date(patient.created_at).toLocaleString()}
              </p>
            </div>
          </div>
        )}

        {/* Visits table */}
        <div className="bg-white/5 rounded-2xl overflow-hidden border border-white/10 text-sm">
          <div className="px-4 py-3 bg-white/10 flex items-center justify-between">
            <h2 className="font-medium text-sm">Visits</h2>
          </div>
          {visits.length === 0 ? (
            <p className="px-4 py-4 text-xs text-slate-400">
              No visits recorded for this patient yet.
            </p>
          ) : (
            <table className="w-full">
              <thead className="bg-white/5">
                <tr>
                  <th className="text-left px-4 py-2">ID</th>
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
                        View visit
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </AppShell>
    </RoleGate>
  );
}
