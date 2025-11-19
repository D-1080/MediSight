"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { RoleGate } from "@/components/RoleGate";
import { AppShell } from "@/components/AppShell";
import { API } from "@/lib/api";

export default function NewPatientPage() {
  const router = useRouter();
  const [mrn, setMrn] = useState("");
  const [name, setName] = useState("");
  const [sex, setSex] = useState<"M" | "F" | "O" | "">("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    try {
      const body = { mrn, name, sex };
      const created = await API.createPatient(body);
      router.push(`/patients/${created.id}`);
    } catch (error: any) {
      setErr(error.message ?? "Failed to create patient");
    } finally {
      setLoading(false);
    }
  }

  return (
    <RoleGate allow={["DOCTOR", "ADMIN"]}>
      <AppShell
        title="New patient"
        subtitle="Register a new patient into MediSight."
      >
        <form
          onSubmit={onSubmit}
          className="max-w-md bg-white/5 rounded-2xl border border-white/10 p-5 space-y-4"
        >
          <div className="space-y-1">
            <label className="block text-xs text-slate-300">MRN</label>
            <input
              className="w-full px-3 py-2 rounded-lg bg-slate-900 text-sm text-white border border-white/10 outline-none focus:ring-1 focus:ring-sky-400"
              value={mrn}
              onChange={(e) => setMrn(e.target.value)}
              required
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs text-slate-300">Name</label>
            <input
              className="w-full px-3 py-2 rounded-lg bg-slate-900 text-sm text-white border border-white/10 outline-none focus:ring-1 focus:ring-sky-400"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs text-slate-300">Sex</label>
            <select
              className="w-full px-3 py-2 rounded-lg bg-slate-900 text-sm text-white border border-white/10 outline-none focus:ring-1 focus:ring-sky-400"
              value={sex}
              onChange={(e) => setSex(e.target.value as any)}
            >
              <option value="">Select</option>
              <option value="M">Male</option>
              <option value="F">Female</option>
              <option value="O">Other</option>
            </select>
          </div>

          {err && <p className="text-xs text-red-400">{err}</p>}

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 rounded-lg bg-white text-black text-sm font-medium hover:bg-slate-200 disabled:opacity-60"
            >
              {loading ? "Saving…" : "Save"}
            </button>
            <button
              type="button"
              onClick={() => router.back()}
              className="px-4 py-2 rounded-lg border border-white/20 text-sm text-slate-200 hover:bg-white/5"
            >
              Cancel
            </button>
          </div>
        </form>
      </AppShell>
    </RoleGate>
  );
}
