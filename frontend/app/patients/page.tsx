"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { API } from "@/lib/api";
import { RoleGate } from "@/components/RoleGate";

export default function PatientsPage() {
  const [patients, setPatients] = useState<any[]>([]);

  useEffect(() => {
    API.listPatients()
      .then((d: any) => {
        const items = d.results ?? d;
        setPatients(items);
      })
      .catch(() => {});
  }, []);

  return (
    <RoleGate allow={["DOCTOR", "ADMIN"]}>
      <div className="p-6 space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-semibold">Patients</h1>
          <Link
            href="/patients/new"
            className="px-3 py-1 rounded bg-white text-black text-xs"
          >
            + New patient
          </Link>
        </div>

        <div className="bg-white/5 rounded-2xl overflow-hidden text-sm">
          <table className="w-full">
            <thead className="bg-white/10">
              <tr>
                <th className="text-left px-4 py-2">MRN</th>
                <th className="text-left px-4 py-2">Name</th>
                <th className="text-left px-4 py-2">Sex</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((p) => (
                <tr key={p.id} className="border-t border-white/5">
                  <td className="px-4 py-2">{p.mrn}</td>
                  <td className="px-4 py-2">{p.name}</td>
                  <td className="px-4 py-2">{p.sex}</td>
                </tr>
              ))}
              {patients.length === 0 && (
                <tr>
                  <td
                    className="px-4 py-4 text-center text-slate-400"
                    colSpan={3}
                  >
                    No patients yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </RoleGate>
  );
}
