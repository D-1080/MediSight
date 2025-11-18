// lib/auth.ts
import { create } from "zustand";

export type JwtTokens = {
  access: string;
  refresh: string;
};

export type Me = {
  id: number;
  username: string;
  role: "ADMIN" | "DOCTOR" | "ANALYST" | "PATIENT";
};

type AuthState = {
  tokens?: JwtTokens;
  me?: Me;
  setTokens: (t?: JwtTokens) => void;
  setMe: (me?: Me) => void;
  logout: () => void;
};

export const useAuth = create<AuthState>((set) => ({
  tokens: undefined,
  me: undefined,
  setTokens: (t) => {
    if (!t) {
      localStorage.removeItem("tokens");
      set({ tokens: undefined, me: undefined });
      return;
    }
    localStorage.setItem("tokens", JSON.stringify(t));
    set({ tokens: t });
  },
  setMe: (me) => set({ me }),
  logout: () => {
    localStorage.removeItem("tokens");
    set({ tokens: undefined, me: undefined });
  },
}));

export function loadTokensFromStorage(): JwtTokens | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("tokens");
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
