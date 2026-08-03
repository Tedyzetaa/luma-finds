"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function AdminLoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    setEnviando(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, senha })
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setErro(data.erro || "Unable to sign in.");
        return;
      }
      const redirect = searchParams.get("redirect") || "/admin";
      router.push(redirect);
      router.refresh();
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-base px-5">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <p className="font-display text-xl italic text-ink">
            Luma Finds
          </p>
          <p className="mt-1 font-mono text-xs uppercase tracking-widest text-inkmuted">
            Admin panel
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-card border border-line bg-white p-6 shadow-card"
        >
          <label className="block text-sm font-medium text-ink">
            E-mail
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="focus-ring mt-1 w-full rounded-lg border border-line px-3 py-2 text-sm"
              placeholder="admin@lumafinds.com"
            />
          </label>

          <label className="mt-4 block text-sm font-medium text-ink">
            Password
            <input
              type="password"
              required
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              className="focus-ring mt-1 w-full rounded-lg border border-line px-3 py-2 text-sm"
              placeholder="••••••••"
            />
          </label>

          {erro && (
            <p className="mt-3 rounded-lg bg-alert/10 px-3 py-2 text-sm text-alert">{erro}</p>
          )}

          <button
            type="submit"
            disabled={enviando}
            className="focus-ring mt-6 w-full rounded-full bg-cta py-3 text-sm font-semibold text-buttonText transition hover:bg-greendark disabled:opacity-60"
          >
            {enviando ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}
