"use client";
import { useEffect, useState } from "react";
import { API } from "@/lib/api";
import type { Prediction } from "@/lib/types";

export default function VisitDetail({ params }: { params: { id: string }}) {
  const [visit, setVisit] = useState<any>(null);
  const [pred, setPred] = useState<Prediction | null>(null);
  const [explain, setExplain] = useState<any>(null);
  const id = params.id;

  useEffect(() => { API.visitDetail(id).then(setVisit); }, [id]);

  async function onPredict() {
    const p = await API.predictForVisit(id);
    setPred(p);
    // fetch explanation (optional: you can also return it in predict response you persisted)
    // keeping simple: rely on backend to show SHAP via pred relation if you add an endpoint
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Visit #{id}</h1>
      {visit && (
        <div className="bg-white/5 p-4 rounded-xl text-sm space-y-2">
          <div><b>Patient:</b> {visit.patient}</div>
          <div><b>Vitals:</b> {JSON.stringify(visit.vitals)}</div>
          <div><b>Labs:</b> {JSON.stringify(visit.labs)}</div>
        </div>
      )}
      <button onClick={onPredict} className="bg-white text-black px-4 py-2 rounded">Predict</button>

      {pred && (
        <div className="bg-white/5 p-4 rounded-xl text-sm space-y-3">
          <div><b>Model:</b> {pred.model_id}</div>
          <div><b>Risk score:</b> {pred.risk_score}</div>
          <div><b>Probs:</b> {JSON.stringify(pred.class_probs)}</div>
          <p className="text-white/70 text-xs">Top features saved on server (Explanation table). You can add an endpoint to fetch & render as bar chart.</p>
        </div>
      )}
    </div>
  );
}
