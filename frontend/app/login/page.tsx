"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { API } from "@/lib/api";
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
      setTokens(tokens);
      const me = await API.getMe();
      setMe(me);
      router.push("/dashboard");
    } catch (e: any) {
      setErr(e.message || "Login failed");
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
            value={username}
            onChange={(e) => setU(e.target.value)}
          />
          <input
            className="w-full p-2 rounded text-black text-sm"
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setP(e.target.value)}
          />
          {err && <p className="text-xs text-red-400">{err}</p>}
          <button
            type="submit"
            className="w-full bg-white text-black py-2 rounded text-sm font-medium"
          >
            Sign in
          </button>
        </form>
      </div>
    </div>
  );
}
