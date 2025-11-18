"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { API } from "@/lib/api";
import { useAuth } from "@/lib/auth";

export default function Page() {
  const [username, setU] = useState("");
  const [password, setP] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const router = useRouter();

  const setTokens = useAuth((s) => s.setTokens);
  const setMe = useAuth((s) => s.setMe);

  async function onLogin(e: React.FormEvent) {
    e.preventDefault();
    try {
      const tokens = await API.login(username, password);
      setTokens(tokens);

      const me = await API.getMe();
      setMe(me);

      router.push("/dashboard");
    } catch (e: any) {
      setErr(e.message);
    }
  }

  return (
    <div className="grid place-items-center min-h-[70vh]">
      <div className="bg-white/10 p-6 rounded-xl w-[300px] space-y-3">
        <h1 className="text-xl font-semibold mb-4">Login</h1>

        <form onSubmit={onLogin} className="space-y-3">
          <input
            className="w-full p-2 text-black rounded"
            placeholder="Username"
            value={username}
            onChange={(e) => setU(e.target.value)}
          />
          <input
            className="w-full p-2 text-black rounded"
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setP(e.target.value)}
          />

          {err && <p className="text-red-500 text-xs">{err}</p>}

          <button className="w-full bg-white text-black p-2 rounded" type="submit">
            Sign in
          </button>
        </form>
      </div>
    </div>
  );
}
