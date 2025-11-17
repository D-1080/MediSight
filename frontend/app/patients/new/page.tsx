"use client";
import { useEffect, useMemo, useState } from "react";
import { API } from "@/lib/api";
import { useSearchParams, useRouter } from "next/navigation";

export default function NewPatientOrVisit() {
  const sp = useSearchParams();
  const router = useRouter();
  const prefillId = sp.get("prefill");
  const [patientId, setPatientId] = useState<number | null>(prefillId ? Number(prefillId) : null);
  const [mrn, setMrn] = useState(""); const [name, setName]=useState(""); const [sex,setSex]=useState("M");
  const [age,setAge]=useState<number>(60); const [bp,setBp]=useState<number>(130); const [hr,setHr]=useState<number>(80);
  const [spo2,setSpo2]=useState<number>(96); const [crp,setCrp]=useState<number>(10);

  async function onCreatePatient(e: React.FormEvent) {
    e.preventDefault();
    const p = await API.createPatient({ mrn, name, sex });
    setPatientId(p.id);
  }

  async function onCreateVisit(e: React.FormEvent) {
    e.preventDefault();
    if (!patientId) return;
    const v = await API.createVisit({
      patient: patientId,
      vitals: { age, bp, hr, spo2 },
      labs: { crp },
      notes: "auto-generated from FE"
    });
    router.push(`/visits/${v.id}`);
  }

  if (!patientId) {
    return (
      <div className="max-w-md space-y-4">
        <h1 className="text-xl font-semibold">New Patient</h1>
        <form onSubmit={onCreatePatient} className="bg-white/5 p-4 rounded-xl space-y-3">
          <input className="w-full p-2 rounded" placeholder="MRN" value={mrn} onChange={e=>setMrn(e.target.value)} />
          <input className="w-full p-2 rounded" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
          <select className="w-full p-2 rounded" value={sex} onChange={e=>setSex(e.target.value)}>
            <option>M</option><option>F</option><option>O</option>
          </select>
          <button className="bg-white text-black px-4 py-2 rounded">Create Patient</button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-md space-y-4">
      <h1 className="text-xl font-semibold">New Visit for Patient #{patientId}</h1>
      <form onSubmit={onCreateVisit} className="bg-white/5 p-4 rounded-xl space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <label className="text-sm">Age<input className="w-full p-2 rounded" type="number" value={age} onChange={e=>setAge(+e.target.value)} /></label>
          <label className="text-sm">BP<input className="w-full p-2 rounded" type="number" value={bp} onChange={e=>setBp(+e.target.value)} /></label>
          <label className="text-sm">HR<input className="w-full p-2 rounded" type="number" value={hr} onChange={e=>setHr(+e.target.value)} /></label>
          <label className="text-sm">SpO₂<input className="w-full p-2 rounded" type="number" value={spo2} onChange={e=>setSpo2(+e.target.value)} /></label>
          <label className="text-sm">CRP<input className="w-full p-2 rounded" type="number" value={crp} onChange={e=>setCrp(+e.target.value)} /></label>
        </div>
        <button className="bg-white text-black px-4 py-2 rounded">Create Visit</button>
      </form>
    </div>
  );
}
