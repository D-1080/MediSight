"use client";

import { RoleGate } from "@/components/RoleGate";
import { useState } from "react";
import { API } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function NewPatientPage() {
  const [mrn, setMrn] = useState("");
  const [name, setName] = useState("");
  const [sex, setSex] = useState("M");
  const [err, setErr] = useState<string | null>(null);
  const router = useRouter();

  async function onCreate(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    try {
      const p = await API.createPatient({ mrn, name, sex });
      router.push(`/patients/${p.id}`);
    } catch (e: any) {
      setErr(e.message || "Failed to create patient");
    }
  }

  return (
    <RoleGate allow={["DOCTOR", "ADMIN"]}>
      <div className="max-w-md">
        <h1 className="text-xl font-semibold mb-4">New Patient</h1>
        <form onSubmit={onCreate} className="space-y-3 bg-white/5 p-4 rounded-xl">
          <input
            className="w-full p-2 rounded text-black"
            placeholder="MRN"
            value={mrn}
            onChange={(e) => setMrn(e.target.value)}
          />
          <input
            className="w-full p-2 rounded text-black"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <select
            className="w-full p-2 rounded text-black"
            value={sex}
            onChange={(e) => setSex(e.target.value)}
          >
            <option value="M">Male</option>
            <option value="F">Female</option>
            <option value="O">Other</option>
          </select>
          {err && <p className="text-red-400 text-xs">{err}</p>}
          <button type="submit" className="bg-white text-black px-4 py-2 rounded w-full">
            Save
          </button>
        </form>
      </div>
    </RoleGate>
  );
}
