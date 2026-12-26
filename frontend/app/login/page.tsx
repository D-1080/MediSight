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
      setErr(error instanceof Error && error.message.startsWith("API Error 401:")
        ? "We couldn’t sign you in. Check your username and password, or choose Try demo to explore."
        : "We couldn’t complete sign-in right now. Please try again in a moment.");
    }
  }

  return (
    <div className="min-h-screen grid place-items-center">
      <div className="bg-white/10 p-6 rounded-2xl w-[320px] space-y-4">
        <div>
          <h1 className="text-xl font-semibold">MediSight Login</h1>
          <p className="text-xs text-slate-400">
            Sign in with your hospital account.
          </p>
        </div>
        <form onSubmit={onLogin} className="space-y-3">
          <input
            className="w-full p-2 rounded text-black text-sm"
            placeholder="Username"
            autoComplete="username"
            required
            value={username}
            onChange={(e) => setU(e.target.value)}
          />
          <input
            className="w-full p-2 rounded text-black text-sm"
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
            className="w-full bg-white text-black py-2 rounded text-sm font-medium"
          >
            Sign in
          </button>
        </form>
        <div className="border-t border-white/15 pt-4 space-y-2">
          <button type="button" className="w-full rounded border border-sky-300 py-2 text-sm font-medium text-sky-100"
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
