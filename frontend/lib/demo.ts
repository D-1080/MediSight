import type { Patient, Prediction, Visit } from "./type";

const key = "medisight.sample-workspace.v1";
export const demoUser = { id: 0, username: "Sample workspace", role: "DOCTOR" as const };

type Workspace = { patients: Patient[]; visits: Visit[]; predictions: Prediction[] };

function prediction(visit: Visit): Prediction {
  const features = { ...visit.vitals, ...visit.labs };
  // Match the prototype scorer in inference/app/main.py.
  const logit = 0.01 * ((features.age || 50) - 40)
    + 0.02 * ((features.crp || 5) - 5)
    + 0.005 * ((features.bp || 120) - 120);
  const risk = 1 / (1 + Math.exp(-logit));
  return { visit: visit.id, model_id: "default", risk_score: risk,
    class_probs: { neg: 1 - risk, pos: risk }, created_at: new Date().toISOString() };
}

export function startDemo() {
  const created_at = new Date().toISOString();
  const patients = ["Alex Sample", "Robin Sample", "Sam Sample"].map((name, i) => ({
    id: i + 1, mrn: "DEMO-00" + (i + 1), name, sex: ["O", "F", "M"][i], created_at,
  }));
  const visits = patients.map((patient, i) => ({
    id: patient.id, patient: patient.id, doctor: 0, created_at,
    vitals: { age: [29, 61, 47][i], bp: [110, 145, 125][i] },
    labs: { crp: [2, 12, 6][i] }, notes: "Fictional follow-up visit.",
  }));
  save({ patients, visits, predictions: visits.slice(0, 2).map(prediction) });
}

function save(data: Workspace) { sessionStorage.setItem(key, JSON.stringify(data)); }
export function endDemo() { sessionStorage.removeItem(key); }
export function inDemo() {
  return typeof window !== "undefined" && sessionStorage.getItem(key) !== null;
}

function workspace(): Workspace { return JSON.parse(sessionStorage.getItem(key)!); }
function byId<T extends { id: number }>(rows: T[], id: number): T {
  const row = rows.find(item => item.id === id);
  if (!row) throw new Error("Sample record not found");
  return row;
}

export const demoAPI = {
  async getMe() { return demoUser; },
  async listPatients() { return workspace().patients; },
  async getPatient(id: number) { return byId(workspace().patients, id); },
  async createPatient(body: Pick<Patient, "name" | "mrn" | "sex">) {
    const data = workspace();
    if (data.patients.some(p => p.mrn === body.mrn)) throw new Error("MRN already exists");
    const patient = { ...body, id: data.patients.length + 1, created_at: new Date().toISOString() };
    data.patients.unshift(patient);
    save(data);
    return patient;
  },
  async listVisits() { return workspace().visits; },
  async listVisitsByPatient(id: number) { return workspace().visits.filter(v => v.patient === id); },
  async getVisit(id: number) { return byId(workspace().visits, id); },
  async createVisit(body: Pick<Visit, "patient" | "vitals" | "labs" | "notes">) {
    const data = workspace();
    byId(data.patients, body.patient);
    const visit = { ...body, id: data.visits.length + 1, doctor: 0, created_at: new Date().toISOString() };
    data.visits.unshift(visit);
    save(data);
    return visit;
  },
  async runPrediction(id: number) {
    const data = workspace();
    const result = prediction(byId(data.visits, id));
    data.predictions = [result, ...data.predictions.filter(p => p.visit !== id)];
    save(data);
    return result;
  },
  async getPredictions(id: number) { return workspace().predictions.filter(p => p.visit === id); },
  async listPredictions() { return workspace().predictions; },
  async health() { return { status: "ok" }; },
};
