"use client";

import React, { useState, useEffect } from "react";
import { ExclusionEntry, AppSettings } from "../../../lib/db";

export default function ExclusionsSettings() {
  const [exclusions, setExclusions] = useState<ExclusionEntry[]>([]);
  const [settings, setSettings] = useState<AppSettings>({
    googleAdsSyncEnabled: true,
    alertEmailEnabled: true,
    alertEmailAddress: "admin@mystore.com",
    alertWhatsappEnabled: false,
    alertWhatsappNumber: "+15550199",
    fraudThreshold: 70,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch Exclusions
      const exclRes = await fetch("/api/exclusions");
      const exclData = await exclRes.json();
      if (exclData.success) {
        setExclusions(exclData.exclusions);
      }

      // Fetch Settings
      const settingsRes = await fetch("/api/settings");
      const settingsData = await settingsRes.json();
      if (settingsData.success) {
        setSettings(settingsData.settings);
      }
    } catch (e) {
      console.error("Failed to load settings data", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleUpdateSetting = (key: keyof AppSettings, value: any) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaveMessage("");
    try {
      const res = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (data.success) {
        setSaveMessage("Settings saved successfully!");
        setTimeout(() => setSaveMessage(""), 3000);
      }
    } catch (e) {
      console.error(e);
      setSaveMessage("Failed to save settings.");
    } finally {
      setSaving(false);
    }
  };

  const handleRemoveExclusion = async (ip: string) => {
    try {
      const res = await fetch(`/api/exclusions?ip=${ip}`, {
        method: "DELETE"
      });
      const data = await res.json();
      if (data.success) {
        setExclusions(prev => prev.filter(item => item.ip !== ip));
      }
    } catch (e) {
      console.error("Failed to remove exclusion", e);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Settings Form Column */}
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-zinc-900/30 rounded-3xl border border-zinc-900 p-6 shadow-xl">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Security Settings</h2>

          {loading ? (
            <div className="py-6 flex items-center justify-center">
              <svg className="animate-spin h-5 w-5 text-emerald-400" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            </div>
          ) : (
            <form onSubmit={handleSaveSettings} className="space-y-6">
              {/* Google Ads Sync Toggle */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="text-xs font-bold text-zinc-300">Google Ads API Sync</label>
                    <p className="text-[10px] text-zinc-500 mt-0.5">Auto-push blocked IPs directly to exclusions list.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleUpdateSetting("googleAdsSyncEnabled", !settings.googleAdsSyncEnabled)}
                    className={`w-10 h-5.5 rounded-full p-0.5 transition-all relative flex items-center ${
                      settings.googleAdsSyncEnabled ? "bg-emerald-400" : "bg-zinc-800"
                    }`}
                  >
                    <div className={`w-4.5 h-4.5 bg-zinc-950 rounded-full transition-transform ${
                      settings.googleAdsSyncEnabled ? "translate-x-4.5" : "translate-x-0"
                    }`} />
                  </button>
                </div>
              </div>

              {/* Threshold slide */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-bold text-zinc-300">Block Risk Threshold</label>
                  <span className="font-mono text-emerald-400 font-bold">{settings.fraudThreshold}% risk</span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="95"
                  step="5"
                  value={settings.fraudThreshold}
                  onChange={(e) => handleUpdateSetting("fraudThreshold", parseInt(e.target.value))}
                  className="w-full h-1 bg-zinc-950 rounded-lg appearance-none cursor-pointer accent-emerald-400 border border-zinc-900"
                />
              </div>

              <div className="border-t border-zinc-900 my-4" />

              {/* Email Alerts Toggle */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="text-xs font-bold text-zinc-300">Email Notifications</label>
                    <p className="text-[10px] text-zinc-500 mt-0.5">Send daily/weekly fraud summary digests.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleUpdateSetting("alertEmailEnabled", !settings.alertEmailEnabled)}
                    className={`w-10 h-5.5 rounded-full p-0.5 transition-all relative flex items-center ${
                      settings.alertEmailEnabled ? "bg-emerald-400" : "bg-zinc-800"
                    }`}
                  >
                    <div className={`w-4.5 h-4.5 bg-zinc-950 rounded-full transition-transform ${
                      settings.alertEmailEnabled ? "translate-x-4.5" : "translate-x-0"
                    }`} />
                  </button>
                </div>

                {settings.alertEmailEnabled && (
                  <input
                    type="email"
                    value={settings.alertEmailAddress}
                    onChange={(e) => handleUpdateSetting("alertEmailAddress", e.target.value)}
                    placeholder="alerts@mystore.com"
                    className="w-full bg-zinc-950 border border-zinc-850 rounded-lg px-3 py-2 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-emerald-500 transition-colors font-mono"
                  />
                )}
              </div>

              {/* WhatsApp alerts */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="text-xs font-bold text-zinc-300">WhatsApp Alert System</label>
                    <p className="text-[10px] text-zinc-500 mt-0.5">Instant WhatsApp notifications on velocity spike blocks.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleUpdateSetting("alertWhatsappEnabled", !settings.alertWhatsappEnabled)}
                    className={`w-10 h-5.5 rounded-full p-0.5 transition-all relative flex items-center ${
                      settings.alertWhatsappEnabled ? "bg-emerald-400" : "bg-zinc-800"
                    }`}
                  >
                    <div className={`w-4.5 h-4.5 bg-zinc-950 rounded-full transition-transform ${
                      settings.alertWhatsappEnabled ? "translate-x-4.5" : "translate-x-0"
                    }`} />
                  </button>
                </div>

                {settings.alertWhatsappEnabled && (
                  <input
                    type="text"
                    value={settings.alertWhatsappNumber}
                    onChange={(e) => handleUpdateSetting("alertWhatsappNumber", e.target.value)}
                    placeholder="+1 555-0199"
                    className="w-full bg-zinc-950 border border-zinc-850 rounded-lg px-3 py-2 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-emerald-500 transition-colors font-mono"
                  />
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="w-full py-2.5 px-4 bg-emerald-400 hover:bg-emerald-300 text-zinc-950 font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.15)]"
                >
                  {saving ? "Saving..." : "Save Configuration"}
                </button>
                {saveMessage && (
                  <div className="mt-3 text-center text-xs font-semibold text-emerald-400 animate-fade-in">
                    {saveMessage}
                  </div>
                )}
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Exclusion Database Column */}
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-zinc-900/30 rounded-3xl border border-zinc-900 p-6 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">Active Ad Exclusion database</h2>
              <p className="text-[10px] text-zinc-500 mt-0.5 font-sans">IP and Fingerprint ranges currently barred from seeing your paid ad links.</p>
            </div>
            <span className="text-xs font-mono bg-zinc-950 px-2.5 py-1 rounded border border-zinc-900 text-zinc-400">
              Excluded: <span className="text-rose-400 font-bold">{exclusions.length} IPs</span>
            </span>
          </div>

          {loading ? (
            <div className="py-12 flex flex-col items-center justify-center">
              <svg className="animate-spin h-6 w-6 text-emerald-400" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            </div>
          ) : exclusions.length === 0 ? (
            <div className="py-16 text-center border-2 border-dashed border-zinc-900 rounded-2xl">
              <svg className="w-8 h-8 mx-auto text-zinc-700 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <div className="text-xs text-zinc-500 font-bold uppercase tracking-wider">No Excluded IPs</div>
              <p className="text-[11px] text-zinc-650 mt-1 max-w-xs mx-auto">No IP addresses have been blocked by Layer 1/2 models yet.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-zinc-900 text-zinc-500 font-bold uppercase tracking-widest text-[9px]">
                    <th className="pb-3 pl-2">Date Blocked</th>
                    <th className="pb-3">IP Address</th>
                    <th className="pb-3">Exclusion Reason</th>
                    <th className="pb-3">Google Sync</th>
                    <th className="pb-3 text-right pr-2">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-900/50">
                  {exclusions.map((item) => (
                    <tr key={item.id} className="hover:bg-zinc-900/30 transition-colors border-b border-zinc-900/40">
                      <td className="py-3 pl-2 font-mono text-[10px] text-zinc-400">
                        {new Date(item.timestamp).toLocaleDateString()}
                      </td>
                      <td className="py-3 font-mono font-bold text-zinc-300">
                        {item.ip}
                      </td>
                      <td className="py-3 text-zinc-450 truncate max-w-[120px]">
                        {item.reason}
                      </td>
                      <td className="py-3">
                        <span className={`px-2 py-0.5 rounded text-[9.5px] font-mono font-bold ${
                          item.syncStatus === "Synced"
                            ? "bg-emerald-500/10 text-emerald-400"
                            : item.syncStatus === "Failed"
                            ? "bg-rose-500/10 text-rose-400"
                            : "bg-amber-500/10 text-amber-400"
                        }`}>
                          {item.syncStatus}
                        </span>
                      </td>
                      <td className="py-3 text-right pr-2">
                        <button
                          onClick={() => handleRemoveExclusion(item.ip)}
                          className="px-2.5 py-1 text-[10px] font-bold text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 rounded-md transition-colors"
                        >
                          Unblock IP
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
