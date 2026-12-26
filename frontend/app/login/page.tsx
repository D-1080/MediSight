"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { API } from "@/lib/api";
import { demoUser, startDemo, endDemo } from "@/lib/demo";
import { useAuth } from "@/lib/auth";

export default function LoginPage() {
  const [username, setU] = useState("");
  const [password, setP] = useState("");
  const [err, setErr] = useState<string | null>(null);

  const router = useRouter();
  const setTokens = useAuth((s) => s.setTokens);
  const setMe = useAuth((s) => s.setMe);

  async function onLogin(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    try {
      const tokens = await API.login(username, password);
      endDemo();
      setTokens(tokens);
      const me = await API.getMe();
      setMe(me);
      router.push("/dashboard");
    } catch (error) {
      if (error instanceof Error && error.message.startsWith("API Error 429:")) {
        setErr("Sign-in is busy. Wait a minute, then try again.");
        return;
      }
      setErr(error instanceof Error && error.message.startsWith("API Error 401:")
        ? "We couldn’t sign you in. Check your username and password, or choose Try demo to explore."
        : "We couldn’t complete sign-in right now. Please try again in a moment.");
    }
  }

  return (
    <div className="min-h-screen grid place-items-center px-5 bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950">
      <div className="w-full max-w-sm space-y-6 rounded-3xl border border-teal-200/20 bg-slate-950/80 p-7 shadow-2xl sm:p-9">
        <div>
          <h1 className="font-serif text-4xl tracking-tight text-teal-50">MediSight</h1>
          <p className="mt-2 text-sm text-slate-300">
            Sign in to your clinical workspace.
          </p>
        </div>
        <form onSubmit={onLogin} className="space-y-3">
          <input
            className="w-full rounded-lg border border-slate-600 bg-slate-900 p-3 text-sm text-white placeholder:text-slate-400"
            placeholder="Username"
            autoComplete="username"
            required
            value={username}
            onChange={(e) => setU(e.target.value)}
          />
          <input
            className="w-full rounded-lg border border-slate-600 bg-slate-900 p-3 text-sm text-white placeholder:text-slate-400"
            placeholder="Password"
            autoComplete="current-password"
            required
            type="password"
            value={password}
            onChange={(e) => setP(e.target.value)}
          />
          {err && <p role="alert" className="text-sm text-red-300">{err}</p>}
          <button
            type="submit"
            className="w-full bg-teal-200 text-slate-950 py-2.5 rounded-lg text-sm font-medium"
          >
            Sign in
          </button>
        </form>
        <div className="border-t border-white/15 pt-4 space-y-2">
          <button type="button" className="w-full rounded border border-teal-300/50 py-2 text-sm font-medium text-teal-100"
            onClick={() => {
              startDemo();
              setMe(demoUser);
              router.push("/dashboard");
            }}>
            Try demo
          </button>
          <p className="text-xs text-slate-300">Explore fictional patients, visits, and risk scores. Use sample data only. Changes stay in this tab.</p>
        </div>
      </div>
    </div>
  );
}
