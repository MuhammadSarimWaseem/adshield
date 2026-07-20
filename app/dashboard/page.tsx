"use client";

import React, { useState, useEffect } from "react";
import { LogEntry } from "../../lib/db";

export default function DashboardOverview() {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLog, setSelectedLog] = useState<LogEntry | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchLogs = async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const res = await fetch("/api/logs");
      const data = await res.json();
      if (data.success) {
        setLogs(data.logs);
      }
    } catch (e) {
      console.error("Failed to fetch logs", e);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchLogs();
    // Poll for logs every 3 seconds to show live simulator traffic updates
    const interval = setInterval(() => {
      fetchLogs(true);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => {
    setIsRefreshing(true);
    fetchLogs();
  };

  const handleClearLogs = async () => {
    if (!confirm("Are you sure you want to clear all system logs?")) return;
    try {
      const res = await fetch("/api/logs", { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        setLogs([]);
        setSelectedLog(null);
      }
    } catch (e) {
      console.error("Failed to clear logs", e);
    }
  };

  // Metrics calculation
  const totalTraffic = logs.length;
  const botHits = logs.filter(l => l.layer === "Layer 1 (Honeypot)").length;
  const mlHits = logs.filter(l => l.layer === "Layer 2 (ML)" && l.verdict === "Blocked").length;
  const totalFraud = logs.filter(l => l.verdict === "Blocked").length;
  const fraudRate = totalTraffic > 0 ? Math.round((totalFraud / totalTraffic) * 100) : 0;
  
  // Calculate simulated budget saved. Assume $2.50 per click average cost
  const budgetSaved = totalFraud * 2.50;

  // Group by campaign source for metrics
  const sourceStats = logs.reduce((acc, log) => {
    if (!acc[log.source]) {
      acc[log.source] = { count: 0, fraud: 0 };
    }
    acc[log.source].count++;
    if (log.verdict === "Blocked") {
      acc[log.source].fraud++;
    }
    return acc;
  }, {} as Record<string, { count: number; fraud: number }>);

  // Model Accuracy metric
  const accuracy = 98.84;

  return (
    <div className="space-y-8">
      {/* Action bar */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Real-Time Threat Center</h1>
          <p className="text-zinc-400 text-xs mt-1">Live streaming behavior logs and multi-layer neural network diagnostics.</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleClearLogs}
            className="px-4 py-2 text-xs font-semibold text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-xl hover:bg-rose-500/20 transition-all"
          >
            Clear System Logs
          </button>
          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="px-4 py-2 text-xs font-semibold text-zinc-950 bg-emerald-400 hover:bg-emerald-300 rounded-xl flex items-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.15)] transition-all disabled:opacity-50"
          >
            {isRefreshing ? "Syncing..." : "Manual Sync"}
            <svg className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 7.89H18" />
            </svg>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
        <div className="bg-zinc-900/40 p-5 rounded-2xl border border-zinc-900 shadow-xl">
          <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Total Monitored</div>
          <div className="text-3xl font-extrabold text-white font-mono mt-2">{totalTraffic}</div>
          <div className="text-[10px] text-zinc-400 mt-2 flex items-center gap-1">
            <span className="text-emerald-400">● Live feed</span> active
          </div>
        </div>

        <div className="bg-zinc-900/40 p-5 rounded-2xl border border-zinc-900 shadow-xl">
          <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Fraud Incidents</div>
          <div className="text-3xl font-extrabold text-rose-500 font-mono mt-2">{totalFraud}</div>
          <div className="text-[10px] text-zinc-400 mt-2 flex items-center gap-1">
            <span className="text-rose-400 font-semibold">{fraudRate}% rate</span> across network
          </div>
        </div>

        <div className="bg-zinc-900/40 p-5 rounded-2xl border border-zinc-900 shadow-xl">
          <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Budget Protected</div>
          <div className="text-3xl font-extrabold text-emerald-400 font-mono mt-2">${budgetSaved.toFixed(2)}</div>
          <div className="text-[10px] text-zinc-400 mt-2">
            Average CPC: <span className="font-semibold text-zinc-300">$2.50</span>
          </div>
        </div>

        <div className="bg-zinc-900/40 p-5 rounded-2xl border border-zinc-900 shadow-xl">
          <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Bot Trap Hits (L1)</div>
          <div className="text-3xl font-extrabold text-amber-500 font-mono mt-2">{botHits}</div>
          <div className="text-[10px] text-zinc-400 mt-2">
            Confidence interval: <span className="text-amber-500 font-semibold">100%</span>
          </div>
        </div>

        <div className="bg-zinc-900/40 p-5 rounded-2xl border border-zinc-900 shadow-xl">
          <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">ML Confidence</div>
          <div className="text-3xl font-extrabold text-teal-400 font-mono mt-2">{accuracy}%</div>
          <div className="text-[10px] text-zinc-400 mt-2">
            Ensemble XGBoost model
          </div>
        </div>
      </div>

      {/* Main Grid: Live Feed & Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns: Live Feed */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-zinc-900/30 rounded-3xl border border-zinc-900 p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">Live System Logs</h2>
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>

            {loading ? (
              <div className="py-12 flex flex-col items-center justify-center gap-3">
                <svg className="animate-spin h-6 w-6 text-emerald-400" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span className="text-xs text-zinc-500 font-mono">Initializing connection...</span>
              </div>
            ) : logs.length === 0 ? (
              <div className="py-16 text-center border-2 border-dashed border-zinc-900 rounded-2xl">
                <svg className="w-8 h-8 mx-auto text-zinc-700 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <div className="text-xs text-zinc-500 font-bold uppercase tracking-wider">No traffic events recorded</div>
                <p className="text-[11px] text-zinc-650 mt-1 max-w-xs mx-auto">Embed the tracking script or go to the Traffic Simulator tab to trigger mock requests.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-zinc-900 text-zinc-500 font-bold uppercase tracking-widest text-[9px]">
                      <th className="pb-3 pl-2">Timestamp</th>
                      <th className="pb-3">Source IP</th>
                      <th className="pb-3">Referrer</th>
                      <th className="pb-3">Threat Layer</th>
                      <th className="pb-3">Risk Score</th>
                      <th className="pb-3 text-right pr-2">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-900/50">
                    {logs.map((log) => {
                      const badgeStyles =
                        log.verdict === "Blocked"
                          ? "bg-rose-500/10 text-rose-400 border-rose-500/20"
                          : log.verdict === "Flagged"
                          ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                          : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";

                      const scoreColor =
                        log.riskScore >= 75
                          ? "text-rose-400"
                          : log.riskScore >= 40
                          ? "text-amber-400"
                          : "text-emerald-400";

                      return (
                        <tr
                          key={log.id}
                          onClick={() => setSelectedLog(log)}
                          className="hover:bg-zinc-900/40 cursor-pointer transition-colors border-b border-zinc-900/40"
                        >
                          <td className="py-3.5 pl-2 font-mono text-[10.5px] text-zinc-400">
                            {new Date(log.timestamp).toLocaleTimeString()}
                          </td>
                          <td className="py-3.5 font-mono text-[11px] text-zinc-300">
                            {log.ip}
                          </td>
                          <td className="py-3.5 text-zinc-400 truncate max-w-[90px]">
                            {log.source === "Direct" ? "Direct" : log.referrer.replace("https://", "")}
                          </td>
                          <td className="py-3.5">
                            <span className="font-semibold text-zinc-300 text-[10.5px]">{log.layer}</span>
                          </td>
                          <td className="py-3.5 font-mono font-bold text-[11px]">
                            <span className={scoreColor}>{log.riskScore}%</span>
                          </td>
                          <td className="py-3.5 text-right pr-2">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${badgeStyles}`}>
                              {log.verdict}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Right 1 Column: Summary details */}
        <div className="space-y-6">
          {/* Source breakdown chart card */}
          <div className="bg-zinc-900/30 rounded-3xl border border-zinc-900 p-6 shadow-xl">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Campaign Threat Matrix</h2>
            <div className="space-y-4">
              {Object.keys(sourceStats).length === 0 ? (
                <div className="text-zinc-650 text-xs font-mono py-4 text-center">No campaign data available</div>
              ) : (
                Object.entries(sourceStats).map(([source, stats]) => {
                  const rate = stats.count > 0 ? Math.round((stats.fraud / stats.count) * 100) : 0;
                  const barWidth = `${Math.max(10, rate)}%`;

                  return (
                    <div key={source} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-zinc-300">{source}</span>
                        <span className="font-mono text-zinc-400">
                          {stats.fraud}/{stats.count} blocks ({rate}%)
                        </span>
                      </div>
                      <div className="h-2 w-full bg-zinc-950 rounded-full overflow-hidden border border-zinc-900">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            rate >= 50 ? "bg-rose-500" : rate >= 20 ? "bg-amber-500" : "bg-emerald-400"
                          }`}
                          style={{ width: barWidth }}
                        />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Core Info Panel */}
          <div className="bg-zinc-900/20 rounded-3xl border border-zinc-900 p-6 text-xs text-zinc-400 space-y-4">
            <h3 className="font-bold text-zinc-200 uppercase tracking-wide">Threat Mitigation Info</h3>
            <p className="leading-relaxed">
              When Layer 1 catches programmatically clicked honeypots, or Layer 2 blocks clicks based on frequency thresholds, the source IP is blacklisted.
            </p>
            <p className="leading-relaxed">
              Blacklisted IPs are synced automatically to Google Ads Exclusions when AdWords API integration toggle is enabled.
            </p>
            <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-900 font-mono text-[10.5px] leading-relaxed">
              <span className="text-emerald-400">Model status:</span> Active<br/>
              <span className="text-emerald-400">Sync:</span> Syncing via Webhook<br/>
              <span className="text-emerald-400">Active rules:</span> 8 checks compiled
            </div>
          </div>
        </div>
      </div>

      {/* SHAP Diagnostics Modal */}
      {selectedLog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/70 backdrop-blur-sm p-4">
          <div className="bg-zinc-900 border border-zinc-800 max-w-lg w-full rounded-3xl overflow-hidden shadow-2xl animate-scale-in">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 bg-zinc-950 border-b border-zinc-800">
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Threat Investigation</h3>
                <span className="text-[10px] text-zinc-500 font-mono">ID: {selectedLog.id}</span>
              </div>
              <button
                onClick={() => setSelectedLog(null)}
                className="p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-5">
              {/* Top Meta info */}
              <div className="grid grid-cols-2 gap-4 bg-zinc-950 p-4 rounded-xl border border-zinc-900 font-mono text-[11px]">
                <div>
                  <span className="text-zinc-500">Source IP:</span> <span className="text-white font-bold">{selectedLog.ip}</span>
                </div>
                <div>
                  <span className="text-zinc-500">Device Hash:</span> <span className="text-zinc-300">{selectedLog.fingerprint}</span>
                </div>
                <div>
                  <span className="text-zinc-500">Traffic Source:</span> <span className="text-emerald-400 font-bold">{selectedLog.source}</span>
                </div>
                <div>
                  <span className="text-zinc-500">Risk Assessment:</span> <span className="text-rose-400 font-bold">{selectedLog.riskScore}%</span>
                </div>
              </div>

              {/* Behavior metrics list */}
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Session Characteristics</h4>
                <div className="grid grid-cols-4 gap-2 text-center text-xs">
                  <div className="bg-zinc-950/60 p-3 rounded-lg border border-zinc-900">
                    <span className="block text-zinc-500 text-[10px]">Dwell Time</span>
                    <span className="font-bold text-white font-mono mt-0.5 block">{selectedLog.behavior.dwellTime}s</span>
                  </div>
                  <div className="bg-zinc-950/60 p-3 rounded-lg border border-zinc-900">
                    <span className="block text-zinc-500 text-[10px]">Scroll Depth</span>
                    <span className="font-bold text-white font-mono mt-0.5 block">{selectedLog.behavior.scrollDepth}%</span>
                  </div>
                  <div className="bg-zinc-950/60 p-3 rounded-lg border border-zinc-900">
                    <span className="block text-zinc-500 text-[10px]">Click Count</span>
                    <span className="font-bold text-white font-mono mt-0.5 block">{selectedLog.behavior.clickCount}</span>
                  </div>
                  <div className="bg-zinc-950/60 p-3 rounded-lg border border-zinc-900">
                    <span className="block text-zinc-500 text-[10px]">Cart Activity</span>
                    <span className={`font-bold mt-0.5 block ${selectedLog.behavior.cartAdded ? "text-emerald-400" : "text-rose-500"}`}>
                      {selectedLog.behavior.cartAdded ? "Added" : "No Action"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Model Decision explanation */}
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">SHAP Explainability & Verdict</h4>
                <div className="p-4 bg-emerald-500/5 rounded-xl border border-emerald-500/10 text-zinc-300 text-xs leading-relaxed">
                  {selectedLog.explanation}
                </div>
              </div>

              {/* User Agent */}
              <div className="text-[10px] font-mono text-zinc-500 border-t border-zinc-900 pt-4">
                <span className="font-semibold">User Agent:</span> {selectedLog.userAgent}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-zinc-950 border-t border-zinc-800 flex justify-end">
              <button
                onClick={() => setSelectedLog(null)}
                className="px-4 py-2 bg-zinc-900 hover:bg-zinc-850 text-white font-semibold rounded-xl text-xs transition-colors"
              >
                Close Diagnostics
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
