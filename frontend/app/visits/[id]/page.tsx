"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { RoleGate } from "@/components/RoleGate";
import { AppShell } from "@/components/AppShell";
import { API } from "@/lib/api";
import type { Visit, Prediction } from "@/lib/type";

export default function VisitDetailPage() {
  const params = useParams<{ id: string }>();
  const id = Number(params.id);

  const [visit, setVisit] = useState<Visit | null>(null);
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState(true);
  const [running, setRunning] = useState(false);

  async function load() {
    if (!id) return;
    setLoading(true);
    try {
      const v = await API.getVisit(id);
      setVisit(v);
      const resp: any = await API.getPredictions(id);
      const items: Prediction[] = resp.results ?? resp;
      setPredictions(items);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function handleRunPrediction() {
    if (!id) return;
    setRunning(true);
    try {
      await API.runPrediction(id);
      await load();
    } catch (e) {
      // ignore for now, show nothing
    } finally {
      setRunning(false);
    }
  }

  return (
    <RoleGate allow={["DOCTOR", "ADMIN"]}>
      <AppShell
        title={visit ? `Visit #${visit.id}` : "Visit"}
        subtitle={
          visit ? `Patient ID: ${visit.patient} • Created at: ${new Date(
            visit.created_at,
          ).toLocaleString()}` : ""
        }
        actions={
          <button
            onClick={handleRunPrediction}
            disabled={running}
            className="inline-flex items-center px-3 py-1.5 rounded-full bg-white text-black text-xs font-medium hover:bg-slate-200 disabled:opacity-60"
          >
            {running ? "Running…" : "Run risk prediction"}
          </button>
        }
      >
        {loading && (
          <p className="text-xs text-slate-400">Loading visit details…</p>
        )}

        {visit && (
          <div className="grid gap-4 md:grid-cols-2 mb-6">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
              <h2 className="text-sm font-medium mb-2">Notes</h2>
              <p className="text-xs text-slate-200 whitespace-pre-wrap">
                {visit.notes || "No clinical notes provided."}
              </p>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
              <h2 className="text-sm font-medium mb-2">Vitals (raw JSON)</h2>
              <pre className="text-xs text-slate-200 whitespace-pre-wrap bg-slate-950/60 rounded-lg p-2">
                {JSON.stringify(visit.vitals ?? {}, null, 2)}
              </pre>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
              <h2 className="text-sm font-medium mb-2">Labs (raw JSON)</h2>
              <pre className="text-xs text-slate-200 whitespace-pre-wrap bg-slate-950/60 rounded-lg p-2">
                {JSON.stringify(visit.labs ?? {}, null, 2)}
              </pre>
            </div>
          </div>
        )}

        <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
          <h2 className="text-sm font-medium mb-3">Risk predictions</h2>
          {predictions.length === 0 ? (
            <p className="text-xs text-slate-400">
              No predictions yet. Use the button above to run the model.
            </p>
          ) : (
            <div className="space-y-3 text-xs">
              {predictions.map((p, idx) => (
                <div
                  key={`${p.model_id}-${idx}`}
                  className="border border-white/10 rounded-xl px-3 py-2 bg-slate-950/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium">
                      Model: {p.model_id || "default"}
                    </span>
                    <span className="text-sky-300 font-semibold">
                      Risk: {(p.risk_score * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap gap-2">
                    {Object.entries(p.class_probs || {}).map(
                      ([cls, prob]) => (
                        <span
                          key={cls}
                          className="inline-flex items-center px-2 py-0.5 rounded-full bg-white/10"
                        >
                          <span className="mr-1 text-slate-300">{cls}</span>
                          <span className="font-semibold">
                            {(prob * 100).toFixed(1)}%
                          </span>
                        </span>
                      ),
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </AppShell>
    </RoleGate>
  );
}
