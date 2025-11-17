"use client";
import { useEffect, useState } from "react";
import { API } from "@/lib/api";

export default function PatientsPage() {
  const [patients, setPatients] = useState<any[]>([]);
  useEffect(() => { API.listPatients().then((d:any)=>setPatients(d.results ?? d)); }, []);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Patients</h1>
        <a className="underline" href="/patients/new">+ New Patient</a>
      </div>
      <div className="bg-white/5 rounded-xl p-4">
        <table className="w-full text-sm">
          <thead className="text-white/70">
            <tr><th className="text-left p-2">ID</th><th className="text-left p-2">MRN</th><th className="text-left p-2">Name</th><th className="p-2">Actions</th></tr>
          </thead>
          <tbody>
            {patients.map((p)=>(
              <tr key={p.id} className="border-t border-white/10">
                <td className="p-2">{p.id}</td><td className="p-2">{p.mrn}</td><td className="p-2">{p.name}</td>
                <td className="p-2 text-center">
                  <a className="underline" href={`/patients/new?prefill=${p.id}`}>New Visit</a>
                </td>
              </tr>))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
