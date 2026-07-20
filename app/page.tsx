"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function Home() {
  const [isAnnual, setIsAnnual] = useState(false);
  const [activeLayer, setActiveLayer] = useState<"layer1" | "layer2">("layer1");

  const pricing = {
    starter: { monthly: 49, annual: 39, visits: "10,000" },
    growth: { monthly: 149, annual: 119, visits: "50,000" },
    enterprise: { monthly: 499, annual: 399, visits: "250,000+" }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-300">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-zinc-950/80 border-b border-zinc-900 px-6 py-4 animate-fade-in">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
              <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight text-white bg-clip-text text-transparent bg-gradient-to-r from-white via-zinc-200 to-zinc-400">AdShield <span className="text-emerald-400">AI</span></span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            <a href="#features" className="hover:text-emerald-400 transition-colors">Features</a>
            <a href="#layers" className="hover:text-emerald-400 transition-colors">How It Works</a>
            <a href="#pricing" className="hover:text-emerald-400 transition-colors">Pricing</a>
            <a href="#roadmap" className="hover:text-emerald-400 transition-colors">FYP Roadmap</a>
          </nav>

          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium hover:text-emerald-400 transition-colors">
              Sign In
            </Link>
            <Link href="/signup" className="px-4 py-2 text-sm font-semibold text-zinc-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)] transition-all duration-300">
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 px-6 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative z-10 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-400 mb-6">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Final Year Project Proposal Prototype
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1] bg-gradient-to-b from-white via-zinc-100 to-zinc-500 bg-clip-text text-transparent">
            Stop Ad Fraud Before It <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">Drains Your Budget</span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-zinc-400 mb-10 leading-relaxed">
            AdShield AI is a state-of-the-art e-commerce SaaS that blocks automated bots and competitor click fraud in real-time, preserving your ROAS and marketing budgets automatically.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/dashboard" className="w-full sm:w-auto px-8 py-4 text-base font-semibold text-zinc-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg flex items-center justify-center gap-2 group shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_35px_rgba(16,185,129,0.6)] transition-all duration-300">
              Enter Interactive Dashboard
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <Link href="/dashboard/simulator" className="w-full sm:w-auto px-8 py-4 text-base font-semibold text-zinc-300 bg-zinc-900 border border-zinc-800 hover:bg-zinc-850 hover:border-zinc-750 rounded-lg flex items-center justify-center gap-2 transition-all">
              Try Sandbox Simulator
            </Link>
          </div>

          <div className="mt-16 border border-zinc-900 bg-zinc-900/30 p-2 rounded-2xl max-w-4xl mx-auto backdrop-blur-sm glow-border">
            <div className="bg-zinc-950 rounded-xl overflow-hidden border border-zinc-850 relative">
              {/* Header Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-zinc-900/50 border-b border-zinc-900">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500/50" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/50" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/50" />
                </div>
                <div className="text-xs text-zinc-500 font-mono">dashboard.adshield.ai/live-feed</div>
                <div className="w-12" />
              </div>
              {/* Dashboard Content Mock */}
              <div className="p-6 text-left grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-850">
                  <div className="text-zinc-500 text-xs font-semibold uppercase tracking-wider mb-1">Budget Protected</div>
                  <div className="text-2xl font-bold text-emerald-400 font-mono">$12,492.30</div>
                  <div className="text-[10px] text-zinc-400 mt-2 flex items-center gap-1">
                    <span className="text-emerald-400">↑ 18.2%</span> saved this week
                  </div>
                </div>
                <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-850">
                  <div className="text-zinc-500 text-xs font-semibold uppercase tracking-wider mb-1">Bot Trapped (L1)</div>
                  <div className="text-2xl font-bold text-rose-400 font-mono">4,129 hits</div>
                  <div className="text-[10px] text-zinc-400 mt-2 flex items-center gap-1">
                    <span className="text-rose-400">100% precision</span> via honeypot
                  </div>
                </div>
                <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-850">
                  <div className="text-zinc-500 text-xs font-semibold uppercase tracking-wider mb-1">ML Confidence</div>
                  <div className="text-2xl font-bold text-teal-400 font-mono">98.84%</div>
                  <div className="text-[10px] text-zinc-400 mt-2 flex items-center gap-1">
                    Ensemble XGBoost + Neural Net
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Key Metrics Section */}
      <section className="py-20 border-t border-zinc-900 bg-zinc-950/50 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2">The Problem</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white mb-6">
              Ad Fraud is Silently Bleeding Your Campaigns
            </h3>
            <p className="text-zinc-400 mb-6 leading-relaxed">
              When advertising on Google Ads, Meta Ads, or other networks, you pay per click. But up to 25% of your ad spend doesn't go to potential buyers:
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-md bg-rose-500/10 border border-rose-500/20 flex items-center justify-center mt-1">
                  <svg className="w-3.5 h-3.5 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-white">Automated Bot Crawlers</h4>
                  <p className="text-sm text-zinc-400">Scrapers and click farms clicking ads automatically thousands of times daily.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-md bg-rose-500/10 border border-rose-500/20 flex items-center justify-center mt-1">
                  <svg className="w-3.5 h-3.5 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-white">Malicious Competitor Clicking</h4>
                  <p className="text-sm text-zinc-400">Human competitors manually clicking your ads from incognito tabs to exhaust your budgets.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-zinc-900/40 p-6 rounded-2xl border border-zinc-900">
              <div className="text-zinc-500 text-xs font-semibold uppercase tracking-wider mb-2">CTR Inflation</div>
              <div className="text-3xl font-extrabold text-white mb-2">Inflated CTR</div>
              <p className="text-xs text-zinc-400 leading-relaxed">Makes ads appear highly effective, tricking marketers with bad baseline data.</p>
            </div>
            <div className="bg-zinc-900/40 p-6 rounded-2xl border border-zinc-900">
              <div className="text-zinc-500 text-xs font-semibold uppercase tracking-wider mb-2">ROAS Impact</div>
              <div className="text-3xl font-extrabold text-rose-400 mb-2">Ruined ROAS</div>
              <p className="text-xs text-zinc-400 leading-relaxed">Increases cost per acquisition exponentially without generating sales.</p>
            </div>
            <div className="bg-zinc-900/40 p-6 rounded-2xl border border-zinc-900 sm:col-span-2">
              <div className="text-zinc-500 text-xs font-semibold uppercase tracking-wider mb-2">One Line of Code Setup</div>
              <div className="text-xl font-bold text-white mb-1 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Integration in &lt;1 Minute
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">Simply insert the lightweight script tags on WooCommerce, Shopify, Magento, or custom web portals. Silent backend analytics start matching patterns instantly.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Two-Layer Strategy */}
      <section id="layers" className="py-20 px-6 bg-zinc-950">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2">The Solution</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">How AdShield AI Blocks Fraud</h3>
            <p className="text-zinc-400 mt-3 max-w-xl mx-auto">Our platform splits detection into two dedicated analysis environments for full protection coverage.</p>
          </div>

          <div className="flex justify-center mb-8">
            <div className="inline-flex p-1 rounded-xl bg-zinc-900 border border-zinc-850">
              <button
                onClick={() => setActiveLayer("layer1")}
                className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all ${
                  activeLayer === "layer1" ? "bg-emerald-400 text-zinc-950" : "text-zinc-400 hover:text-white"
                }`}
              >
                Layer 1: Honeypot Trap
              </button>
              <button
                onClick={() => setActiveLayer("layer2")}
                className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all ${
                  activeLayer === "layer2" ? "bg-emerald-400 text-zinc-950" : "text-zinc-400 hover:text-white"
                }`}
              >
                Layer 2: ML Behavior Analysis
              </button>
            </div>
          </div>

          <div className="bg-zinc-900/30 border border-zinc-900 rounded-3xl p-6 sm:p-10 backdrop-blur-sm min-h-[300px]">
            {activeLayer === "layer1" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center animate-scale-in">
                <div>
                  <div className="h-10 w-10 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl flex items-center justify-center mb-4">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 9.172V5L8 4z" />
                    </svg>
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-3">Layer 1: Honeypot Trap (Catching Bots)</h4>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                    We render an invisible link on your site using advanced CSS styling configurations. Real customers browsing the screen cannot see or interact with it.
                  </p>
                  <ul className="space-y-2 text-zinc-350 text-xs">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      100% Precision: Only programmatic bots scan raw HTML and trigger clicks.
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      No False Positives: Zero risk of blocking real buying customers.
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      Dataset Auto-Labeling: Fed straight back to training algorithms.
                    </li>
                  </ul>
                </div>
                <div className="bg-zinc-950 p-6 rounded-2xl border border-zinc-900 font-mono text-[11px] leading-relaxed text-zinc-400 shadow-inner">
                  <div className="text-zinc-600 mb-2">// Invisible to users, honey pot link for crawler bots</div>
                  <div className="text-emerald-400">&lt;a href="/adshield-honey-pot-url"</div>
                  <div className="pl-4">style=<span className="text-teal-300">"{"{ display: 'none', position: 'absolute', opacity: 0 }"}"</span></div>
                  <div className="pl-4">tabIndex=<span className="text-teal-300">"-1"</span>&gt;</div>
                  <div className="pl-4 text-zinc-550">Security verification link. Do not click.</div>
                  <div className="text-emerald-400">&lt;/a&gt;</div>
                  <div className="border-t border-zinc-900 mt-4 pt-4 text-xs font-sans text-zinc-400">
                    <span className="text-rose-400 font-bold">Bot Detection Flow:</span> Bots download raw pages, click links immediately to find directory routes, and immediately get flagged by our endpoints.
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center animate-scale-in">
                <div>
                  <div className="h-10 w-10 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-xl flex items-center justify-center mb-4">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-3">Layer 2: ML Behavior Analysis (Catching Competitors)</h4>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                    Human competitors look like real users, rendering CSS and staying on page. We build digital device fingerprints and scan micro-behavior signals to score them.
                  </p>
                  <ul className="space-y-2 text-zinc-350 text-xs">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                      Dynamic Fingerprints: Detects VPNs, proxies, and multi-device incognito spikes.
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                      Behavior tracking: Session dwell times, scrolls, click counts, page paths.
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                      SHAP Explainability: Instant transparency on ML decisions.
                    </li>
                  </ul>
                </div>
                <div className="bg-zinc-950 p-6 rounded-2xl border border-zinc-900 font-mono text-[11px] leading-relaxed text-zinc-400">
                  <div className="flex items-center justify-between pb-2 border-b border-zinc-900 mb-3">
                    <span className="text-xs font-bold text-indigo-400 font-sans">Ensemble SHAP Summary</span>
                    <span className="text-rose-400 text-[10px] uppercase font-semibold font-sans">High Risk Match</span>
                  </div>
                  <div className="space-y-2 text-[10.5px]">
                    <div className="flex justify-between">
                      <span className="text-zinc-550">Repeated Ad Clicks:</span>
                      <span className="text-white font-bold">28 clicks / 3 days</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-550">Cart Add Action:</span>
                      <span className="text-rose-400 font-bold">0 Items Added</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-550">Fingerprint Match:</span>
                      <span className="text-zinc-300">Device ID: f82d9a...</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-550">Verdict:</span>
                      <span className="text-rose-400 font-bold">Blocked IP via Google Ads API</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section id="features" className="py-20 border-t border-zinc-900 bg-zinc-950/60 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2">Key Features</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">Full-Suite Fraud Prevention</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* F1 */}
            <div className="bg-zinc-900/30 p-6 rounded-2xl border border-zinc-900 hover:border-zinc-850 hover:bg-zinc-900/50 transition-all duration-300">
              <div className="h-10 w-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4 text-emerald-400">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Honeypot Trap</h4>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Automatically detects machine-driven bots using invisible elements and tags, instantly cataloging clean labeled training sets.
              </p>
            </div>
            {/* F2 */}
            <div className="bg-zinc-900/30 p-6 rounded-2xl border border-zinc-900 hover:border-zinc-850 hover:bg-zinc-900/50 transition-all duration-300">
              <div className="h-10 w-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4 text-emerald-400">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" />
                </svg>
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Ensemble ML + SHAP</h4>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Pairs XGBoost, Isolation Forest, and Neural Networks with SHAP explainers to give human-readable reasoning to dashboard metrics.
              </p>
            </div>
            {/* F3 */}
            <div className="bg-zinc-900/30 p-6 rounded-2xl border border-zinc-900 hover:border-zinc-850 hover:bg-zinc-900/50 transition-all duration-300">
              <div className="h-10 w-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4 text-emerald-400">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 009 11.571V9a4 4 0 00-4-4H4m15.542 7.5c1.743-2.772 2.75-6.05 2.75-9.571V5a2 2 0 00-2-2h-3.5a1 1 0 00-1 1v1.5a2 2 0 01-2 2h-2A2 2 0 008 9.5v1.51M3 21h18M3 10h18M3 7h18" />
                </svg>
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Digital Fingerprinting</h4>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Identifies visitors based on canvases, webgl headers, browser details, timezone offsets, and network structures, bypassing VPNs or proxy shields.
              </p>
            </div>
            {/* F4 */}
            <div className="bg-zinc-900/30 p-6 rounded-2xl border border-zinc-900 hover:border-zinc-850 hover:bg-zinc-900/50 transition-all duration-300">
              <div className="h-10 w-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4 text-emerald-400">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Real-Time Alerts</h4>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Instant reports directly via email or WhatsApp integration the moment click velocity thresholds or budget anomalies are reached.
              </p>
            </div>
            {/* F5 */}
            <div className="bg-zinc-900/30 p-6 rounded-2xl border border-zinc-900 hover:border-zinc-850 hover:bg-zinc-900/50 transition-all duration-300">
              <div className="h-10 w-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4 text-emerald-400">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2m3 2v-4m3 2V9m-9 4h3m2 0h3m2 0h3m-9 3h.01M12 12h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Source Risk Scores</h4>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Ranks all your ad sources (Google Ads, Meta, TikTok) by fraud percent metrics, showing you where you are leaking high volumes of budget.
              </p>
            </div>
            {/* F6 */}
            <div className="bg-zinc-900/30 p-6 rounded-2xl border border-zinc-900 hover:border-zinc-850 hover:bg-zinc-900/50 transition-all duration-300">
              <div className="h-10 w-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4 text-emerald-400">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Google Ads Auto-Exclusion</h4>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Connects straight to your Google AdWords dashboard. Auto-pushes blacklisted bot IPs to your account's Campaign Exclusion table.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-6 bg-zinc-950">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2">Pricing</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">Simple, Usage-Based SaaS Plans</h3>

            {/* Toggle */}
            <div className="flex items-center justify-center gap-3 mt-6">
              <span className={`text-sm ${!isAnnual ? "text-white font-semibold" : "text-zinc-400"}`}>Monthly</span>
              <button
                onClick={() => setIsAnnual(!isAnnual)}
                className="w-12 h-6 bg-zinc-800 rounded-full p-1 transition-all relative flex items-center"
              >
                <div className={`w-4 h-4 bg-emerald-400 rounded-full transition-transform ${isAnnual ? "translate-x-6" : ""}`} />
              </button>
              <span className={`text-sm ${isAnnual ? "text-white font-semibold" : "text-zinc-400"}`}>Annually <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded font-mono ml-1">SAVE 20%</span></span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Starter */}
            <div className="bg-zinc-900/20 p-8 rounded-3xl border border-zinc-900 flex flex-col justify-between hover:border-zinc-850 hover:bg-zinc-900/30 transition-all duration-300">
              <div>
                <h4 className="text-zinc-400 font-semibold mb-2">Starter</h4>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl font-extrabold text-white font-mono">${isAnnual ? pricing.starter.annual : pricing.starter.monthly}</span>
                  <span className="text-zinc-505 text-sm">/mo</span>
                </div>
                <p className="text-zinc-400 text-xs mb-6">Perfect for small Shopify stores and localized ads campaigns.</p>
                <div className="border-t border-zinc-900 my-6" />
                <ul className="space-y-3 text-xs text-zinc-300">
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    Up to {pricing.starter.visits} monthly visits
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    Layer 1 Honeypot Integration
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    Basic ML Fraud Flagging
                  </li>
                  <li className="flex items-center gap-2 text-zinc-650">
                    <svg className="w-4 h-4 text-zinc-800 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                    Google Ads API Exclude (Growth +)
                  </li>
                </ul>
              </div>
              <Link href="/signup" className="mt-8 w-full py-3 px-4 bg-zinc-900 border border-zinc-850 hover:bg-zinc-850 text-center font-semibold rounded-xl text-xs transition-all">
                Start 7-Day Free Trial
              </Link>
            </div>

            {/* Growth */}
            <div className="bg-zinc-900/40 p-8 rounded-3xl border-2 border-emerald-500/30 flex flex-col justify-between relative shadow-[0_0_30px_rgba(16,185,129,0.1)]">
              <span className="absolute -top-3.5 right-6 px-3 py-1 bg-emerald-400 text-zinc-950 text-[10px] font-bold uppercase rounded-full tracking-wider shadow">Most Popular</span>
              <div>
                <h4 className="text-emerald-400 font-bold mb-2">Growth</h4>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl font-extrabold text-white font-mono">${isAnnual ? pricing.growth.annual : pricing.growth.monthly}</span>
                  <span className="text-zinc-550 text-sm">/mo</span>
                </div>
                <p className="text-zinc-400 text-xs mb-6">Standard package for mid-market merchants seeking proactive exclusion.</p>
                <div className="border-t border-zinc-900 my-6" />
                <ul className="space-y-3 text-xs text-zinc-300">
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    Up to {pricing.growth.visits} monthly visits
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    Both Layer 1 & Layer 2 Active
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    Google Ads API Exclusions Sync
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    Real-time Webhook Alerts
                  </li>
                </ul>
              </div>
              <Link href="/signup" className="mt-8 w-full py-3 px-4 bg-emerald-400 hover:bg-emerald-300 text-zinc-950 text-center font-bold rounded-xl text-xs shadow-[0_0_15px_rgba(16,185,129,0.25)] transition-all duration-300">
                Start 7-Day Free Trial
              </Link>
            </div>

            {/* Enterprise */}
            <div className="bg-zinc-900/20 p-8 rounded-3xl border border-zinc-900 flex flex-col justify-between hover:border-zinc-850 hover:bg-zinc-900/30 transition-all duration-300">
              <div>
                <h4 className="text-zinc-400 font-semibold mb-2">Enterprise</h4>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl font-extrabold text-white font-mono">${isAnnual ? pricing.enterprise.annual : pricing.enterprise.monthly}</span>
                  <span className="text-zinc-550 text-sm">/mo</span>
                </div>
                <p className="text-zinc-400 text-xs mb-6">Designed for high-scale stores with millions of ad clicks.</p>
                <div className="border-t border-zinc-900 my-6" />
                <ul className="space-y-3 text-xs text-zinc-300">
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    Custom or {pricing.enterprise.visits} monthly visits
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    Full Custom ML Models + Fingerprints
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    Premium WhatsApp Alert Systems
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    Dedicated ML Engineer Support
                  </li>
                </ul>
              </div>
              <Link href="/signup" className="mt-8 w-full py-3 px-4 bg-zinc-900 border border-zinc-850 hover:bg-zinc-850 text-center font-semibold rounded-xl text-xs transition-all">
                Contact Enterprise
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FYP Work Division & Roadmap */}
      <section id="roadmap" className="py-20 border-t border-zinc-900 bg-zinc-950/50 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2">Project Execution</h2>
            <h3 className="text-3xl font-extrabold text-white">FYP Roadmap & Milestones</h3>
          </div>

          <div className="relative border-l-2 border-zinc-900 pl-8 ml-4 space-y-12">
            {/* FYP 1 */}
            <div className="relative">
              <span className="absolute -left-[41px] top-1.5 h-6 w-6 rounded-full bg-emerald-500 border-4 border-zinc-950 flex items-center justify-center text-[9px] font-bold text-zinc-950">1</span>
              <h4 className="text-xl font-bold text-white mb-2">FYP 1: Research, Foundation & Initial Build</h4>
              <p className="text-zinc-400 text-sm mb-4 leading-relaxed">
                Establish primary pipelines, tracking snippets, Honeypot CSS blocks, and standard baseline XGBoost models. Create a functional portal with prototype database connections.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-zinc-400 font-mono">
                <div className="bg-zinc-900/30 px-3 py-2 rounded border border-zinc-900 flex items-center justify-between">
                  <span>Literature Review & Gap Identification</span>
                  <span className="text-emerald-400 text-[10px]">All</span>
                </div>
                <div className="bg-zinc-900/30 px-3 py-2 rounded border border-zinc-900 flex items-center justify-between">
                  <span>Data Pipeline & Log Integration</span>
                  <span className="text-emerald-400 text-[10px]">M1 & M2</span>
                </div>
                <div className="bg-zinc-900/30 px-3 py-2 rounded border border-zinc-900 flex items-center justify-between">
                  <span>JS Snippet Deployment v1</span>
                  <span className="text-emerald-400 text-[10px]">M2 & M3</span>
                </div>
                <div className="bg-zinc-900/30 px-3 py-2 rounded border border-zinc-900 flex items-center justify-between">
                  <span>XGBoost Baseline Model Setup</span>
                  <span className="text-emerald-400 text-[10px]">M3 & M4</span>
                </div>
              </div>
            </div>

            {/* FYP 2 */}
            <div className="relative">
              <span className="absolute -left-[41px] top-1.5 h-6 h-6 w-6 rounded-full bg-zinc-800 border-4 border-zinc-950 flex items-center justify-center text-[9px] font-bold text-zinc-400">2</span>
              <h4 className="text-xl font-bold text-zinc-300 mb-2">FYP 2: Full System, Advanced Features & Deployment</h4>
              <p className="text-zinc-400 text-sm mb-4 leading-relaxed">
                Incorporate Isolation Forest + Neural Network ensembles, SHAP reasoning tools, FingerprintJS trackers, custom alert APIs, and automated exclusion scripts via external AdWords API keys.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-zinc-400 font-mono">
                <div className="bg-zinc-900/30 px-3 py-2 rounded border border-zinc-900 flex items-center justify-between">
                  <span>Ensemble Models + SHAP Values</span>
                  <span className="text-zinc-550 text-[10px]">M3 & M4</span>
                </div>
                <div className="bg-zinc-900/30 px-3 py-2 rounded border border-zinc-900 flex items-center justify-between">
                  <span>Integration of FingerprintJS Canvas</span>
                  <span className="text-zinc-550 text-[10px]">M2 & M3</span>
                </div>
                <div className="bg-zinc-900/30 px-3 py-2 rounded border border-zinc-900 flex items-center justify-between">
                  <span>AdWords Campaign API Integration</span>
                  <span className="text-zinc-550 text-[10px]">M4</span>
                </div>
                <div className="bg-zinc-900/30 px-3 py-2 rounded border border-zinc-900 flex items-center justify-between">
                  <span>Full Multi-Tenant SaaS Portal</span>
                  <span className="text-zinc-550 text-[10px]">All</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-zinc-900 py-12 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
              <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <span className="text-sm font-bold text-white tracking-tight">AdShield AI</span>
          </div>
          <p className="text-xs text-zinc-500">© 2026 AdShield AI. Final Year Project Proposal Dashboard Prototype. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
