"use client";

import { create } from "zustand";
import { endDemo, inDemo } from "./demo";

export type Role = "ADMIN" | "DOCTOR" | "ANALYST" | "PATIENT";

export type JwtTokens = {
  access: string;
  refresh: string;
};

export type Me = {
  id: number;
  username: string;
  role?: Role | null;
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
      if (typeof window !== "undefined") {
        localStorage.removeItem("tokens");
      }
      set({ tokens: undefined, me: undefined });
      return;
    }
    if (typeof window !== "undefined") {
      localStorage.setItem("tokens", JSON.stringify(t));
    }
    set({ tokens: t });
  },
  setMe: (me) => set({ me }),
  logout: () => {
    if (inDemo()) {
      endDemo();
      set({ tokens: undefined, me: undefined });
      return;
    }
    if (typeof window !== "undefined") {
      localStorage.removeItem("tokens");
    }
    set({ tokens: undefined, me: undefined });
  },
}));

export function loadTokensFromStorage(): JwtTokens | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("tokens");
  if (!raw) return null;
  try {
    return JSON.parse(raw) as JwtTokens;
  } catch {
    return null;
  }
}
