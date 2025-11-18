"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { RoleGate } from "@/components/RoleGate";
import { API } from "@/lib/api";

type Prediction = {
  id: number;
  risk_score: number;
  model_id: string;
  class_probs: Record<string, number>;
};

type Visit = {
  id: number;
  patient: number;
  vitals: Record<string, any>;
  labs: Record<string, any>;
  notes: string;
  created_at: string;
};

export default function VisitDetailPage({ params }: { params: { id: string } }) {
  const visitId = Number(params.id);
  const [visit, setVisit] = useState<Visit | null>(null);
  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [loadingPred, setLoadingPred] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    (async () => {
      try {
        const v = await API.getVisit(visitId);
        setVisit(v);

        // optional: fetch latest prediction list (?visit=id)
        const preds: any = await API.getLatestPrediction(visitId);
        const items = preds.results ?? preds;
        if (items.length > 0) setPrediction(items[0]);
      } catch (e: any) {
        setError(e.message || "Failed to load visit");
      }
    })();
  }, [visitId]);

  async function onPredict() {
    if (!visit) return;
    setLoadingPred(true);
    setError(null);
    try {
      const pred = await API.runPrediction(visit.id);
      setPrediction(pred);
    } catch (e: any) {
      setError(e.message || "Prediction failed");
    } finally {
      setLoadingPred(false);
    }
  }

  return (
    <RoleGate allow={["DOCTOR", "ADMIN"]}>
      <div className="space-y-4 max-w-3xl">
        <button
          onClick={() => router.back()}
          className="text-xs text-slate-400 hover:underline"
        >
          ← Back
        </button>

        <h1 className="text-xl font-semibold">Visit #{visitId}</h1>

        {error && <p className="text-red-400 text-xs">{error}</p>}
        {!visit && !error && <p className="text-sm text-slate-400">Loading visit…</p>}

        {visit && (
          <>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white/5 p-4 rounded-xl">
                <h2 className="font-semibold mb-2 text-sm">Vitals</h2>
                <div className="space-y-1 text-xs">
                  {Object.entries(visit.vitals || {}).map(([k, v]) => (
                    <div key={k} className="flex justify-between">
                      <span className="text-slate-400">{k}</span>
                      <span>{String(v)}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white/5 p-4 rounded-xl">
                <h2 className="font-semibold mb-2 text-sm">Labs</h2>
                <div className="space-y-1 text-xs">
                  {Object.entries(visit.labs || {}).map(([k, v]) => (
                    <div key={k} className="flex justify-between">
                      <span className="text-slate-400">{k}</span>
                      <span>{String(v)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white/5 p-4 rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-semibold text-sm">Risk Prediction</h2>
                  <p className="text-xs text-slate-400">
                    Model output based on current vitals & labs.
                  </p>
                </div>
                <button
                  onClick={onPredict}
                  disabled={loadingPred}
                  className="px-4 py-2 rounded bg-white text-black text-xs disabled:opacity-60"
                >
                  {loadingPred ? "Running…" : prediction ? "Re-run" : "Run prediction"}
                </button>
              </div>

              {prediction ? (
                <div className="space-y-2">
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs text-slate-400 uppercase tracking-wide">
                      Risk score
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs ${
                        prediction.risk_score > 0.7
                          ? "bg-red-500/20 text-red-300"
                          : prediction.risk_score > 0.4
                          ? "bg-amber-500/20 text-amber-300"
                          : "bg-emerald-500/20 text-emerald-300"
                      }`}
                    >
                      {(prediction.risk_score * 100).toFixed(1)}%
                    </span>
                    <span className="text-[10px] text-slate-400">
                      model: {prediction.model_id}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <p className="text-slate-400 mb-1">Class probabilities</p>
                      <div className="space-y-1">
                        {Object.entries(prediction.class_probs || {}).map(([k, v]) => (
                          <div key={k} className="flex justify-between">
                            <span>{k}</span>
                            <span>{(Number(v) * 100).toFixed(1)}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-slate-400">
                  No prediction yet for this visit. Click &quot;Run prediction&quot; to generate.
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </RoleGate>
  );
}
