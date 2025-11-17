"use client";
import { useState, useEffect } from "react";
import { API } from "@/lib/api";
import { useAuth, loadTokensFromStorage } from "@/lib/auth";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [username, setU] = useState("");
  const [password, setP] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const setTokens = useAuth((s) => s.setTokens);
  const router = useRouter();

  useEffect(() => { const t = loadTokensFromStorage(); if (t) { setTokens(t); router.push("/dashboard"); }}, [router, setTokens]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    try {
      const data = await API.login(username, password);
      setTokens(data);
      router.push("/dashboard");
    } catch (e: any) { setErr(e.message); }
  }

  return (
    <div className="max-w-sm mx-auto mt-16 bg-white/5 p-6 rounded-xl">
      <h1 className="text-xl font-semibold mb-4">Login</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <input className="w-full p-2 rounded" placeholder="Username" value={username} onChange={(e)=>setU(e.target.value)} />
        <input className="w-full p-2 rounded" type="password" placeholder="Password" value={password} onChange={(e)=>setP(e.target.value)} />
        <button className="bg-white text-black px-4 py-2 rounded w-full">Sign in</button>
        {err && <p className="text-red-300 text-sm">{err}</p>}
      </form>
    </div>
  );
}
