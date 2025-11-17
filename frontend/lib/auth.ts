import { create } from "zustand";
import type { JwtTokens } from "./types";

type AuthState = {
  tokens?: JwtTokens;
  setTokens: (t?: JwtTokens) => void;
  logout: () => void;
};

export const useAuth = create<AuthState>((set) => ({
  tokens: undefined,
  setTokens: (t) => {
    set({ tokens: t });
    if (t) localStorage.setItem("tokens", JSON.stringify(t));
    else localStorage.removeItem("tokens");
  },
  logout: () => set({ tokens: undefined })
}));

export function loadTokensFromStorage() {
  try {
    const raw = localStorage.getItem("tokens");
    if (!raw) return undefined;
    return JSON.parse(raw) as JwtTokens;
  } catch { return undefined; }
}
