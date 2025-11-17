const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8000";

function authHeader(): HeadersInit {
  try {
    const raw = localStorage.getItem("tokens");
    if (!raw) return {};
    const { access } = JSON.parse(raw);
    return access ? { Authorization: `Bearer ${access}` } : {};
  } catch { return {}; }
}

async function http(path: string, init?: RequestInit) {
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
      ...authHeader(),
    },
    cache: "no-store"
  });
  if (!res.ok) {
    const msg = await res.text().catch(() => res.statusText);
    throw new Error(`${res.status}: ${msg}`);
  }
  return res.json();
}

export const API = {
  login: (username: string, password: string) =>
    http("/api/core/auth/login/", { method: "POST", body: JSON.stringify({ username, password }) }),
  me: () => http("/api/core/me/"),
  listPatients: () => http("/api/clinic/patients/"),
  createPatient: (p: any) => http("/api/clinic/patients/", { method: "POST", body: JSON.stringify(p) }),
  listVisits: () => http("/api/clinic/visits/"),
  createVisit: (v: any) => http("/api/clinic/visits/", { method: "POST", body: JSON.stringify(v) }),
  visitDetail: (id: string | number) => http(`/api/clinic/visits/${id}/`),
  predictForVisit: (id: string | number) =>
    http(`/api/clinic/visits/${id}/predict/`, { method: "POST" })
};
