"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { API } from "@/lib/api";
import { RoleGate } from "@/components/RoleGate";

export default function NewPatientPage() {
  const [mrn, setMrn] = useState("");
  const [name, setName] = useState("");
  const [sex, setSex] = useState("M");
  const [err, setErr] = useState<string | null>(null);

  const router = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    try {
      const p = await API.createPatient({ mrn, name, sex });
      router.push("/patients");
    } catch (e: any) {
      setErr(e.message || "Failed to create patient");
    }
  }

  return (
    <RoleGate allow={["DOCTOR", "ADMIN"]}>
      <div className="p-6 max-w-md">
        <h1 className="text-xl font-semibold mb-4">New patient</h1>
        <form
          onSubmit={onSubmit}
          className="space-y-3 bg-white/5 p-4 rounded-2xl"
        >
          <input
            className="w-full p-2 rounded text-black text-sm"
            placeholder="MRN"
            value={mrn}
            onChange={(e) => setMrn(e.target.value)}
          />
          <input
            className="w-full p-2 rounded text-black text-sm"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <select
            className="w-full p-2 rounded text-black text-sm"
            value={sex}
            onChange={(e) => setSex(e.target.value)}
          >
            <option value="M">Male</option>
            <option value="F">Female</option>
            <option value="O">Other</option>
          </select>
          {err && <p className="text-xs text-red-400">{err}</p>}
          <button
            type="submit"
            className="w-full bg-white text-black py-2 rounded text-sm font-medium"
          >
            Save
          </button>
        </form>
      </div>
    </RoleGate>
  );
}
