"use client";

import React, { useState, useEffect, useRef } from "react";
import { LogEntry } from "../../../lib/db";

export default function TrafficSimulator() {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [localClicks, setLocalClicks] = useState(0);
  const [localDwell, setLocalDwell] = useState(0);
  const [localCart, setLocalCart] = useState(false);
  const [revealHoneypot, setRevealHoneypot] = useState(false);
  const [simulating, setSimulating] = useState(false);
  const [simulationLog, setSimulationLog] = useState("");
  const [deviceIp, setDeviceIp] = useState("198.51.100.42");
  const [referrer, setReferrer] = useState("https://google.com");
  const [adSource, setAdSource] = useState("Google Ads");

  const dwellTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Poll logs for the local simulator stream
  const fetchLocalLogs = async () => {
    try {
      const res = await fetch("/api/logs");
      const data = await res.json();
      if (data.success) {
        setLogs(data.logs.slice(0, 5)); // Keep only latest 5 logs for simulation preview
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchLocalLogs();
    
    // Start local dwell timer simulation
    dwellTimerRef.current = setInterval(() => {
      setLocalDwell(prev => prev + 1);
    }, 1000);

    return () => {
      if (dwellTimerRef.current) clearInterval(dwellTimerRef.current);
    };
  }, []);

  const handleProductClick = () => {
    setLocalClicks(prev => prev + 1);
  };

  const handleAddToCart = () => {
    setLocalClicks(prev => prev + 1);
    setLocalCart(true);
  };

  const handleResetSandbox = () => {
    setLocalClicks(0);
    setLocalDwell(0);
    setLocalCart(false);
  };

  // Helper to submit detect payloads directly
  const submitTelemetry = async (payload: any) => {
    try {
      const res = await fetch("/api/detect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      await res.json();
      fetchLocalLogs();
    } catch (e) {
      console.error("Telemetry report failed", e);
    }
  };

  // Manual Trigger: Send current sandbox state
  const handleSendCurrentState = () => {
    const payload = {
      ip: deviceIp,
      userAgent: navigator.userAgent,
      referrer: referrer,
      fingerprint: "sim_fp_custom_" + deviceIp.replace(/\./g, ""),
      source: adSource,
      honeypotClicked: false,
      behavior: {
        dwellTime: localDwell,
        scrollDepth: 45,
        clickCount: localClicks,
        cartAdded: localCart
      }
    };
    submitTelemetry(payload);
    setSimulationLog(`Dispatched custom state telemetry: ${localClicks} clicks, ${localDwell}s dwell.`);
  };

  // Trigger Layer 1: Bot Honeypot
  const handleTriggerHoneypot = () => {
    setSimulating(true);
    setSimulationLog("Initiating Programmatic Bot Simulation...");
    
    setTimeout(() => {
      const botIp = "185.220.101.4"; // Typical Tor Exit Node
      setSimulationLog(`Bot crawler loaded HTML DOM at IP ${botIp}...`);
      
      setTimeout(() => {
        setSimulationLog(`Bot scanner parsed DOM, ignored CSS displays, and clicked hidden verification URL /adshield-honey-pot-url...`);
        
        const payload = {
          ip: botIp,
          userAgent: "Mozilla/5.0 (compatible; SemrushBot/7~bl; +http://www.semrush.com/bot.html)",
          referrer: "Direct",
          fingerprint: "bot_fp_semrush_" + Math.floor(Math.random() * 10000),
          source: "Direct",
          honeypotClicked: true,
          behavior: {
            dwellTime: 1,
            scrollDepth: 0,
            clickCount: 1,
            cartAdded: false
          }
        };

        submitTelemetry(payload);
        setSimulating(false);
        setSimulationLog("Layer 1 Honeypot alert registered! Bot successfully blocked and blacklisted.");
      }, 1000);
    }, 800);
  };

  // Trigger Layer 2: Competitor Spammer
  const handleTriggerCompetitorSpam = () => {
    setSimulating(true);
    const compIp = "82.102.23.40";
    setSimulationLog(`Competitor visitor loaded landing page via campaign ad [Source: ${adSource}]...`);
    
    setTimeout(() => {
      setSimulationLog("Competitor performing high-velocity manual clicks on rival ad links...");
      
      let currentClicks = 0;
      const interval = setInterval(() => {
        currentClicks += 2;
        setSimulationLog(`Competitor Click event fired! Total clicks: ${currentClicks}...`);
        
        if (currentClicks >= 8) {
          clearInterval(interval);
          
          const payload = {
            ip: compIp,
            userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
            referrer: referrer,
            fingerprint: "comp_fp_fingerprint_019cfa",
            source: adSource,
            honeypotClicked: false,
            behavior: {
              dwellTime: 3, // fast exit
              scrollDepth: 15,
              clickCount: currentClicks,
              cartAdded: false
            }
          };

          submitTelemetry(payload);
          setSimulating(false);
          setSimulationLog("Layer 2 ML rule triggered! Competitor click velocity exceeded thresholds. AdWords exclusion synced.");
        }
      }, 300);
    }, 1000);
  };

  // Trigger Human User
  const handleTriggerHuman = () => {
    setSimulating(true);
    const humanIp = "24.120.45.19";
    setSimulationLog("Organic human visitor loading store homepage via search results...");
    
    setTimeout(() => {
      setSimulationLog("Visitor scrolling details, reading descriptions, clicking product card...");
      
      setTimeout(() => {
        setSimulationLog("Visitor added item to shopping cart and proceeded to checkout page...");
        
        const payload = {
          ip: humanIp,
          userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2 Safari/605.1.15",
          referrer: "https://bing.com",
          fingerprint: "human_fp_apple_safari_29f8a",
          source: "Direct",
          honeypotClicked: false,
          behavior: {
            dwellTime: 22,
            scrollDepth: 85,
            clickCount: 4,
            cartAdded: true
          }
        };

        submitTelemetry(payload);
        setSimulating(false);
        setSimulationLog("Organic session recorded. Verification result: Allowed (Normal human buying patterns).");
      }, 1200);
    }, 1000);
  };

  return (
    <div className="space-y-8">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Threat Simulation Lab</h1>
        <p className="text-zinc-400 text-xs mt-1">Simulate bot scrapers and click spammers to test Layer 1 & 2 detection models on-the-fly.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Mock Shop Sandbox UI (7 columns) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-zinc-900/30 rounded-3xl border border-zinc-900 p-6 shadow-xl relative overflow-hidden">
            
            {/* Simulation Header controls */}
            <div className="flex items-center justify-between pb-4 border-b border-zinc-900 mb-6">
              <span className="text-xs font-bold text-white uppercase tracking-wider">Active Shop Sandbox Mock</span>
              <button
                onClick={() => setRevealHoneypot(!revealHoneypot)}
                className={`px-3 py-1 text-[10px] font-bold rounded border transition-colors ${
                  revealHoneypot 
                    ? "bg-amber-400 border-amber-400 text-zinc-950 shadow"
                    : "bg-zinc-950 border-zinc-900 text-zinc-400 hover:text-white"
                }`}
              >
                {revealHoneypot ? "Hide Honey Pot Link" : "Reveal Honeypot Link (Debug)"}
              </button>
            </div>

            {/* Simulated Device parameters bar */}
            <div className="grid grid-cols-3 gap-3 bg-zinc-950 p-4 rounded-2xl border border-zinc-900 mb-6 font-mono text-[10.5px] text-zinc-400">
              <div>
                <label className="block text-zinc-600 text-[9px] uppercase font-bold mb-1">Simulated IP</label>
                <input
                  type="text"
                  value={deviceIp}
                  onChange={(e) => setDeviceIp(e.target.value)}
                  className="bg-transparent text-white focus:outline-none border-b border-zinc-800 focus:border-emerald-500 w-full"
                />
              </div>
              <div>
                <label className="block text-zinc-600 text-[9px] uppercase font-bold mb-1">Referrer URL</label>
                <input
                  type="text"
                  value={referrer}
                  onChange={(e) => setReferrer(e.target.value)}
                  className="bg-transparent text-white focus:outline-none border-b border-zinc-800 focus:border-emerald-500 w-full"
                />
              </div>
              <div>
                <label className="block text-zinc-600 text-[9px] uppercase font-bold mb-1">Traffic Source</label>
                <select
                  value={adSource}
                  onChange={(e) => setAdSource(e.target.value)}
                  className="bg-transparent text-white focus:outline-none border-b border-zinc-800 focus:border-emerald-500 w-full cursor-pointer"
                >
                  <option value="Google Ads" className="bg-zinc-950 text-white">Google Ads</option>
                  <option value="Meta Ads" className="bg-zinc-950 text-white">Meta Ads</option>
                  <option value="Direct" className="bg-zinc-950 text-white">Direct Traffic</option>
                </select>
              </div>
            </div>

            {/* Mock Shop Interface */}
            <div className="bg-zinc-950 rounded-2xl border border-zinc-900 p-6 relative">
              
              {/* Invisible Honey Pot Trap element */}
              <div 
                className={`transition-all duration-300 ${
                  revealHoneypot 
                    ? "border-2 border-dashed border-amber-500 p-3 bg-amber-500/10 rounded-xl mb-4 text-center animate-fade-in" 
                    : "absolute pointer-events-none opacity-0 overflow-hidden w-px h-px"
                }`}
              >
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    submitTelemetry({
                      ip: deviceIp,
                      userAgent: navigator.userAgent,
                      referrer: referrer,
                      fingerprint: "sim_fp_custom_" + deviceIp.replace(/\./g, ""),
                      source: adSource,
                      honeypotClicked: true,
                      behavior: {
                        dwellTime: localDwell,
                        scrollDepth: 2,
                        clickCount: localClicks + 1,
                        cartAdded: false
                      }
                    });
                    setSimulationLog("Honeypot click registered! Sent Layer 1 block telemetry.");
                  }}
                  className="text-xs font-semibold text-amber-400 underline uppercase tracking-wider block"
                  tabIndex={revealHoneypot ? 0 : -1}
                >
                  Honeypot Security Target (Click to trigger Layer 1 Bot block)
                </a>
              </div>

              {/* Product Store layout */}
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-zinc-900">
                  <span className="text-xs font-bold text-zinc-400">GadgetStore Demo</span>
                  <span className="text-[10px] text-zinc-500 font-mono">Live Session: {localDwell}s | Click Count: {localClicks}</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Product card 1 */}
                  <div className="bg-zinc-900/40 p-4 rounded-xl border border-zinc-900 flex flex-col justify-between">
                    <div>
                      <div className="h-20 bg-zinc-950 rounded-lg flex items-center justify-center border border-zinc-900 mb-3 text-zinc-600 font-mono text-[10px]">
                        [Headphones Image]
                      </div>
                      <h4 className="text-xs font-bold text-white">Hi-Fi Noise Canceling Headphones</h4>
                      <p className="text-[10px] text-zinc-500 mt-1 font-mono">$189.00</p>
                    </div>
                    <button
                      onClick={handleProductClick}
                      className="mt-3 py-1.5 px-3 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-[10px] font-bold rounded-lg text-center text-zinc-300 active:scale-95 transition-all"
                    >
                      View Details
                    </button>
                  </div>

                  {/* Product card 2 */}
                  <div className="bg-zinc-900/40 p-4 rounded-xl border border-zinc-900 flex flex-col justify-between">
                    <div>
                      <div className="h-20 bg-zinc-950 rounded-lg flex items-center justify-center border border-zinc-900 mb-3 text-zinc-600 font-mono text-[10px]">
                        [Gaming Keyboard Image]
                      </div>
                      <h4 className="text-xs font-bold text-white">RGB Mechanical Keyboard (Blue Switches)</h4>
                      <p className="text-[10px] text-zinc-500 mt-1 font-mono">$129.00</p>
                    </div>
                    <button
                      onClick={handleProductClick}
                      className="mt-3 py-1.5 px-3 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-[10px] font-bold rounded-lg text-center text-zinc-300 active:scale-95 transition-all"
                    >
                      View Details
                    </button>
                  </div>
                </div>

                {/* Shopping cart action */}
                <div className="flex items-center gap-3 pt-3 border-t border-zinc-900">
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 py-2 px-4 bg-emerald-400 hover:bg-emerald-300 text-zinc-950 text-xs font-bold rounded-xl text-center shadow transition-colors active:scale-98"
                  >
                    Add to Cart & Proceed
                  </button>
                  <button
                    onClick={handleResetSandbox}
                    className="px-3.5 py-2 bg-zinc-900 border border-zinc-800 hover:bg-zinc-850 text-zinc-400 hover:text-white text-xs font-bold rounded-xl transition-all"
                  >
                    Reset Dwell/Clicks
                  </button>
                </div>

                {localCart && (
                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-[10px] text-emerald-400 font-semibold rounded-lg text-center animate-fade-in">
                    ✓ Shopping Cart Action Detected! (Cart Added status: True)
                  </div>
                )}
              </div>
            </div>

            {/* Submit sandbox metrics */}
            <div className="mt-4 flex gap-3">
              <button
                onClick={handleSendCurrentState}
                disabled={simulating}
                className="flex-1 py-2.5 px-4 bg-zinc-900 border border-zinc-800 hover:bg-zinc-850 text-white font-bold rounded-xl text-xs transition-all disabled:opacity-50"
              >
                Submit Sandbox Visit to Backend
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Simulation Automations & Mini Logs (5 columns) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Quick automation panel */}
          <div className="bg-zinc-900/30 rounded-3xl border border-zinc-900 p-6 shadow-xl space-y-4">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider pb-2 border-b border-zinc-900">Automation Presets</h2>
            
            <div className="space-y-3">
              <button
                onClick={handleTriggerHuman}
                disabled={simulating}
                className="w-full flex items-center justify-between p-3.5 bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 rounded-2xl text-left transition-all group disabled:opacity-50"
              >
                <div>
                  <h4 className="text-xs font-bold text-white group-hover:text-emerald-400 transition-colors">Simulate Organic Customer</h4>
                  <p className="text-[10px] text-zinc-500 mt-0.5">Dwells for 22s, scrolls pages, clicks cart items. (Verdict: Safe)</p>
                </div>
                <svg className="w-4 h-4 text-zinc-500 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
              </button>

              <button
                onClick={handleTriggerHoneypot}
                disabled={simulating}
                className="w-full flex items-center justify-between p-3.5 bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 rounded-2xl text-left transition-all group disabled:opacity-50"
              >
                <div>
                  <h4 className="text-xs font-bold text-white group-hover:text-amber-400 transition-colors">Simulate Bot (Honeypot Trap)</h4>
                  <p className="text-[10px] text-zinc-500 mt-0.5">Automates headless crawler scans clicking invisible links. (Verdict: L1 Block)</p>
                </div>
                <svg className="w-4 h-4 text-zinc-500 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
              </button>

              <button
                onClick={handleTriggerCompetitorSpam}
                disabled={simulating}
                className="w-full flex items-center justify-between p-3.5 bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 rounded-2xl text-left transition-all group disabled:opacity-50"
              >
                <div>
                  <h4 className="text-xs font-bold text-white group-hover:text-rose-400 transition-colors">Simulate Competitor (Click Spammer)</h4>
                  <p className="text-[10px] text-zinc-500 mt-0.5">Fires 8 rapid clicks in 2.4s without any cart conversions. (Verdict: L2 Block)</p>
                </div>
                <svg className="w-4 h-4 text-zinc-500 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>

            {/* Execution console output */}
            <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-900 font-mono text-[10px] leading-relaxed text-zinc-500 min-h-[90px]">
              <span className="text-emerald-400 font-bold block">// Console Execution Log:</span>
              <p className="mt-1 text-zinc-400">{simulationLog || "Waiting for simulation execution..."}</p>
            </div>
          </div>

          {/* Miniature Local Feed stream */}
          <div className="bg-zinc-900/30 rounded-3xl border border-zinc-900 p-6 shadow-xl space-y-4">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider pb-2 border-b border-zinc-900">Latest Live Detections</h2>

            <div className="space-y-2">
              {logs.length === 0 ? (
                <div className="text-[10px] text-zinc-650 font-mono py-2 text-center">Awaiting log entries...</div>
              ) : (
                logs.map((log) => {
                  const badgeColor =
                    log.verdict === "Blocked"
                      ? "text-rose-400"
                      : log.verdict === "Flagged"
                      ? "text-amber-400"
                      : "text-emerald-400";
                  
                  return (
                    <div key={log.id} className="bg-zinc-950 p-3 rounded-xl border border-zinc-900 flex items-center justify-between text-[11px] font-mono">
                      <div>
                        <span className="text-zinc-300 font-bold">{log.ip}</span>
                        <span className="text-zinc-600 block text-[9.5px] mt-0.5">{log.layer}</span>
                      </div>
                      <span className={`font-bold uppercase ${badgeColor}`}>
                        {log.verdict}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
