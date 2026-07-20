"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Signup() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [storeUrl, setStoreUrl] = useState("");
  const [platform, setPlatform] = useState("shopify");
  const [plan, setPlan] = useState("growth");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !storeUrl || !password) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    setError("");

    // Simulate database signup processing
    setTimeout(() => {
      setLoading(false);
      router.push("/dashboard/setup"); // take them straight to setup guide for instructions!
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative font-sans">
      {/* Background elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <Link href="/" className="flex items-center justify-center gap-2 mb-6">
          <div className="h-9 w-9 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
            <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight text-white">AdShield <span className="text-emerald-400">AI</span></span>
        </Link>
        <h2 className="text-center text-3xl font-extrabold text-white tracking-tight">
          Create your free trial account
        </h2>
        <p className="mt-2 text-center text-sm text-zinc-400">
          Or{" "}
          <Link href="/login" className="font-medium text-emerald-400 hover:text-emerald-300 transition-colors">
            sign in to your existing dashboard
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-lg relative z-10 px-4 sm:px-0">
        <div className="bg-zinc-900/40 border border-zinc-900 rounded-3xl py-8 px-6 sm:px-10 shadow-2xl backdrop-blur-md">
          {error && (
            <div className="mb-4 p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-xs text-rose-400">
              {error}
            </div>
          )}

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Full name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="mt-1.5 w-full bg-zinc-950/80 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-700 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Business email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@store.com"
                  className="mt-1.5 w-full bg-zinc-950/80 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-750 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Store URL
                </label>
                <input
                  type="text"
                  required
                  value={storeUrl}
                  onChange={(e) => setStoreUrl(e.target.value)}
                  placeholder="mystore.com"
                  className="mt-1.5 w-full bg-zinc-950/80 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-700 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Store Platform
                </label>
                <select
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value)}
                  className="mt-1.5 w-full bg-zinc-950/80 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all cursor-pointer"
                >
                  <option value="shopify">Shopify</option>
                  <option value="woocommerce">WooCommerce / WP</option>
                  <option value="magento">Magento</option>
                  <option value="custom">Custom Web Platform</option>
                </select>
              </div>
            </div>

            {/* Plan selection inside signup form */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                Select Protection Tier
              </label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setPlan("starter")}
                  className={`p-3 rounded-xl border text-center transition-all ${
                    plan === "starter"
                      ? "border-emerald-500/50 bg-emerald-500/5 text-emerald-400 font-bold"
                      : "border-zinc-800 bg-zinc-950 hover:bg-zinc-900 text-zinc-450"
                  }`}
                >
                  <span className="block text-[11px] uppercase">Starter</span>
                  <span className="block text-xs font-mono mt-1 font-bold">$49/mo</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPlan("growth")}
                  className={`p-3 rounded-xl border text-center transition-all ${
                    plan === "growth"
                      ? "border-emerald-500/50 bg-emerald-500/5 text-emerald-400 font-bold"
                      : "border-zinc-800 bg-zinc-950 hover:bg-zinc-900 text-zinc-450"
                  }`}
                >
                  <span className="block text-[11px] uppercase">Growth</span>
                  <span className="block text-xs font-mono mt-1 font-bold">$149/mo</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPlan("enterprise")}
                  className={`p-3 rounded-xl border text-center transition-all ${
                    plan === "enterprise"
                      ? "border-emerald-500/50 bg-emerald-500/5 text-emerald-400 font-bold"
                      : "border-zinc-800 bg-zinc-950 hover:bg-zinc-900 text-zinc-450"
                  }`}
                >
                  <span className="block text-[11px] uppercase">Enterprise</span>
                  <span className="block text-xs font-mono mt-1 font-bold">$499/mo</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Choose password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="mt-1.5 w-full bg-zinc-950/80 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-700 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-mono"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-xl text-sm font-bold text-zinc-950 bg-emerald-400 hover:bg-emerald-300 focus:outline-none shadow-[0_0_15px_rgba(16,185,129,0.2)] transition-all duration-300 disabled:opacity-50"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4 text-zinc-950" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Initializing store protection...
                  </span>
                ) : (
                  "Create Store Profile"
                )}
              </button>
            </div>
          </form>

          <div className="mt-4">
            <button
              onClick={() => {
                setLoading(true);
                setTimeout(() => {
                  setLoading(false);
                  router.push("/dashboard");
                }, 800);
              }}
              className="w-full flex justify-center items-center py-3 px-4 border border-zinc-800 rounded-xl text-xs font-semibold text-zinc-300 bg-zinc-950 hover:bg-zinc-900 transition-colors"
            >
              Skip: Enter Sandbox Dashboard →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
