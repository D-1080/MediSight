"use client";

import { useEffect, useState } from "react";
import { RoleGate } from "@/components/RoleGate";
import { AppShell } from "@/components/AppShell";
import { API } from "@/lib/api";
import type { Patient, Visit, Prediction } from "@/lib/type";

export default function AnalyticsPage() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [visits, setVisits] = useState<Visit[]>([]);
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [pRes, vRes, prRes] = await Promise.all([
          API.listPatients(),
          API.listVisits(),
          API.listPredictions(),
        ]);

        setPatients((pRes as any).results ?? pRes);
        setVisits((vRes as any).results ?? vRes);
        setPredictions((prRes as any).results ?? prRes);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const totalPatients = patients.length;
  const totalVisits = visits.length;
  const totalPreds = predictions.length;

  // crude buckets based on risk_score
  const lowRisk = predictions.filter((p) => p.risk_score < 0.33).length;
  const medRisk = predictions.filter(
    (p) => p.risk_score >= 0.33 && p.risk_score < 0.66,
  ).length;
  const highRisk = predictions.filter((p) => p.risk_score >= 0.66).length;

  const maxBucket = Math.max(lowRisk, medRisk, highRisk, 1);

  return (
    <RoleGate allow={["ANALYST", "ADMIN", "DOCTOR"]}>
      <AppShell
        title="Analytics"
        subtitle="Overview of usage and model predictions."
      >
        {loading && (
          <p className="text-xs text-slate-400 mb-4">
            Loading analytics…
          </p>
        )}

        {/* Top summary cards */}
        <div className="grid gap-4 md:grid-cols-3 mb-6">
          <SummaryCard
            label="Total patients"
            value={totalPatients}
            helper="Unique MRNs registered in the system."
          />
          <SummaryCard
            label="Total visits"
            value={totalVisits}
            helper="All recorded encounters."
          />
          <SummaryCard
            label="Total predictions"
            value={totalPreds}
            helper="AI risk scores generated so far."
          />
        </div>

        {/* Risk distribution */}
        <div className="rounded-2xl bg-white/5 border border-white/10 p-5 mb-6">
          <h2 className="text-sm font-medium mb-2">Risk distribution</h2>
          <p className="text-[11px] text-slate-400 mb-4">
            Buckets based on the model&apos;s risk_score. Demo view only.
          </p>

          <div className="space-y-3 text-xs">
            <RiskRow
              label="Low risk (&lt; 33%)"
              count={lowRisk}
              max={maxBucket}
            />
            <RiskRow
              label="Medium risk (33–66%)"
              count={medRisk}
              max={maxBucket}
            />
            <RiskRow
              label="High risk (&gt;= 66%)"
              count={highRisk}
              max={maxBucket}
            />
          </div>
        </div>

        {/* Recent prediction samples */}
        <div className="rounded-2xl bg-white/5 border border-white/10 p-5">
          <h2 className="text-sm font-medium mb-2">Recent predictions</h2>
          <p className="text-[11px] text-slate-400 mb-3">
            Last few predictions with risk and top class probability.
          </p>
          {predictions.length === 0 ? (
            <p className="text-xs text-slate-400">
              No predictions yet. Run a prediction from a visit page.
            </p>
          ) : (
            <div className="space-y-2 text-xs">
              {predictions.slice(0, 5).map((p, idx) => {
                const bestClass = Object.entries(p.class_probs || {}).sort(
                  (a, b) => b[1] - a[1],
                )[0];

                return (
                  <div
                    key={`${p.model_id}-${idx}`}
                    className="flex items-center justify-between border border-white/10 rounded-xl px-3 py-2 bg-slate-950/40"
                  >
                    <div>
                      <div className="font-medium">
                        Visit #{p.visit} • {p.model_id || "default"}
                      </div>
                      {bestClass && (
                        <div className="text-[11px] text-slate-300">
                          Top class:{" "}
                          <span className="font-semibold">{bestClass[0]}</span>{" "}
                          ({(bestClass[1] * 100).toFixed(1)}%)
                        </div>
                      )}
                    </div>
                    <div className="text-right">
                      <div className="text-[11px] text-slate-400">Risk</div>
                      <div className="text-sm font-semibold text-sky-300">
                        {(p.risk_score * 100).toFixed(1)}%
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </AppShell>
    </RoleGate>
  );
}

function SummaryCard({
  label,
  value,
  helper,
}: {
  label: string;
  value: number;
  helper?: string;
}) {
  return (
    <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
      <p className="text-xs text-slate-400">{label}</p>
      <p className="text-2xl font-semibold mt-1">{value}</p>
      {helper && (
        <p className="text-[10px] text-slate-500 mt-1">{helper}</p>
      )}
    </div>
  );
}

function RiskRow({
  label,
  count,
  max,
}: {
  label: string;
  count: number;
  max: number;
}) {
  const pct = max === 0 ? 0 : (count / max) * 100;

  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-slate-300">{label}</span>
        <span className="text-slate-400">{count}</span>
      </div>
      <div className="h-2 rounded-full bg-slate-900 overflow-hidden">
        <div
          className="h-full bg-sky-400"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
