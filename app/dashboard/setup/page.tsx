"use client";

import React, { useState, useEffect } from "react";

export default function ScriptSetup() {
  const [logsCount, setLogsCount] = useState(0);
  const [copied, setCopied] = useState(false);
  const [trackerUrl, setTrackerUrl] = useState("http://localhost:3000/api/tracker");

  useEffect(() => {
    // Determine backend host url
    if (typeof window !== "undefined") {
      setTrackerUrl(window.location.origin + "/api/tracker");
    }

    const checkStatus = async () => {
      try {
        const res = await fetch("/api/logs");
        const data = await res.json();
        if (data.success) {
          setLogsCount(data.logs.length);
        }
      } catch (e) {
        console.error(e);
      }
    };
    checkStatus();
    const interval = setInterval(checkStatus, 3000);
    return () => clearInterval(interval);
  }, []);

  const scriptTag = `<script src="${trackerUrl}" data-id="ash_client_7f293b9a"></script>`;

  const handleCopy = () => {
    navigator.clipboard.writeText(scriptTag);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Snippet Installation</h1>
        <p className="text-zinc-400 text-xs mt-1">Deploy the tracking pixel to WooCommerce, Shopify, Magento, or custom web architectures.</p>
      </div>

      {/* Connection status banner */}
      <div className="bg-zinc-900/40 border border-zinc-900 rounded-3xl p-6 shadow-xl flex items-center justify-between">
        <div className="flex items-center gap-4">
          {logsCount > 0 ? (
            <>
              <div className="h-10 w-10 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-2xl flex items-center justify-center">
                <svg className="w-5 h-5 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Tracking Active</h3>
                <p className="text-xs text-zinc-400 mt-0.5">Integration detected. Receiving behavior signals from the client script.</p>
              </div>
            </>
          ) : (
            <>
              <div className="h-10 w-10 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-2xl flex items-center justify-center">
                <svg className="w-5 h-5 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Awaiting Signal</h3>
                <p className="text-xs text-zinc-400 mt-0.5">No tracking hits received yet. Embed the script tag on a website to launch the connection.</p>
              </div>
            </>
          )}
        </div>
        <div className="text-xs font-mono bg-zinc-950 px-3 py-1.5 rounded-lg border border-zinc-900 text-zinc-400">
          Logs Registered: <span className={logsCount > 0 ? "text-emerald-400 font-bold" : "text-rose-400 font-bold"}>{logsCount}</span>
        </div>
      </div>

      {/* Snippet Card */}
      <div className="bg-zinc-900/30 rounded-3xl border border-zinc-900 overflow-hidden shadow-xl">
        <div className="px-6 py-4 bg-zinc-900/50 border-b border-zinc-900 flex items-center justify-between">
          <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider">Embed Script Code</span>
          <button
            onClick={handleCopy}
            className="px-3.5 py-1.5 text-[11px] font-semibold text-zinc-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors flex items-center gap-1.5"
          >
            {copied ? "Copied!" : "Copy Code"}
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
            </svg>
          </button>
        </div>
        <div className="p-6 bg-zinc-950 font-mono text-xs leading-relaxed text-zinc-400 shadow-inner overflow-x-auto">
          <div className="text-zinc-600 mb-2">&lt;!-- Copy and paste this line into the &lt;head&gt; of your online store --&gt;</div>
          <span className="text-emerald-400">{scriptTag}</span>
        </div>
      </div>

      {/* Step by Step Guide */}
      <div className="bg-zinc-900/10 rounded-3xl border border-zinc-900 p-6 space-y-6">
        <h2 className="text-sm font-bold text-white uppercase tracking-wider">CMS Deployment Instructions</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-zinc-900/30 p-5 rounded-2xl border border-zinc-900 space-y-2">
            <h3 className="font-bold text-zinc-200 text-xs">WooCommerce / WordPress</h3>
            <p className="text-zinc-400 text-[11px] leading-relaxed">
              Install a custom plugin like "Insert Headers and Footers", or open your active theme's <span className="font-mono text-zinc-300">header.php</span> template file. Paste script tag immediately before the closing tag.
            </p>
          </div>

          <div className="bg-zinc-900/30 p-5 rounded-2xl border border-zinc-900 space-y-2">
            <h3 className="font-bold text-zinc-200 text-xs">Shopify Liquid Template</h3>
            <p className="text-zinc-400 text-[11px] leading-relaxed">
              Go to Theme Editor → Edit Code → Find <span className="font-mono text-zinc-300">theme.liquid</span> layout configuration. Paste the snippet directly inside the container tags and hit save.
            </p>
          </div>

          <div className="bg-zinc-900/30 p-5 rounded-2xl border border-zinc-900 space-y-2">
            <h3 className="font-bold text-zinc-200 text-xs">Google Tag Manager</h3>
            <p className="text-zinc-400 text-[11px] leading-relaxed">
              Add new Tag → Custom HTML → paste code. Create tag trigger configuration set to "All Pages (Page View)", then submit and publish the container.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
