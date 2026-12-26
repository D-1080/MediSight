import { loadTokensFromStorage } from "./auth";
import { demoAPI, inDemo } from "./demo";

const BASE = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8000";

export async function apiFetch(path: string, options: RequestInit = {}) {
  const tokens = typeof window !== "undefined" ? loadTokensFromStorage() : null;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (tokens?.access) {
    headers["Authorization"] = `Bearer ${tokens.access}`;
  }

  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      ...headers,
      ...(options.headers ?? {}),
    },
  });

  if (!res.ok) {
    let message = res.statusText;
    try {
      const data = await res.json();
      message = JSON.stringify(data);
    } catch {
      // ignore
    }
    throw new Error(`API Error ${res.status}: ${message}`);
  }

  if (res.status === 204) return null;
  return res.json();
}

const serverAPI = {
  // AUTH
  async login(username: string, password: string) {
    return apiFetch(`/api/core/auth/login/`, {
      method: "POST",
      body: JSON.stringify({ username, password }),
    });
  },

  async getMe() {
    return apiFetch(`/api/core/me/`);
  },

  // PATIENTS
  async listPatients() {
    return apiFetch(`/api/clinic/patients/`);
  },

  async createPatient(body: any) {
    return apiFetch(`/api/clinic/patients/`, {
      method: "POST",
      body: JSON.stringify(body),
    });
  },

  async getPatient(id: number) {
    return apiFetch(`/api/clinic/patients/${id}/`);
  },

  // VISITS
  async listVisits() {
    return apiFetch(`/api/clinic/visits/`);
  },

  async getVisit(id: number) {
    return apiFetch(`/api/clinic/visits/${id}/`);
  },

  async listVisitsByPatient(patientId: number) {
    return apiFetch(`/api/clinic/visits/?patient=${patientId}`);
  },

  async createVisit(body: any) {
    return apiFetch(`/api/clinic/visits/`, {
      method: "POST",
      body: JSON.stringify(body),
    });
  },

  // PREDICTIONS
  async runPrediction(visitId: number) {
    return apiFetch(`/api/clinic/visits/${visitId}/predict/`, {
      method: "POST",
    });
  },

  async getPredictions(visitId: number) {
    return apiFetch(`/api/clinic/predictions/?visit=${visitId}`);
  },
  
  async listPredictions() {
    return apiFetch(`/api/clinic/predictions/`);
  },

  async health() {
  return apiFetch(`/healthz/`);
  },
};

export const API = new Proxy(serverAPI, {
  get(target, method: keyof typeof serverAPI) {
    if (method !== "login" && inDemo()) return demoAPI[method];
    return target[method];
  },
});
