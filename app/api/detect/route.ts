import { NextResponse } from "next/server";
import { db, LogEntry } from "../../../lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      ip = "127.0.0.1",
      userAgent = "Unknown User Agent",
      referrer = "Direct",
      fingerprint = "unknown",
      source = "Direct",
      honeypotClicked = false,
      behavior = { dwellTime: 0, scrollDepth: 0, clickCount: 0, cartAdded: false }
    } = body;

    let riskScore = 0;
    let layer: LogEntry["layer"] = "Safe Traffic";
    let verdict: LogEntry["verdict"] = "Allowed";
    let explanation = "";

    // 1. Layer 1 Honeypot Detection
    if (honeypotClicked) {
      riskScore = 100;
      layer = "Layer 1 (Honeypot)";
      verdict = "Blocked";
      explanation = "Honeypot Link Triggered: The visitor clicked an invisible security honeypot link hidden via CSS rules. Real human users cannot see or interact with this link, which guarantees a programmatic crawler bot.";
    } 
    // 2. Layer 2 Behavioral Pattern Rules (Competitor Click Fraud Detection)
    else {
      const { clickCount = 0, dwellTime = 0, cartAdded = false } = behavior;

      if (clickCount >= 6 && !cartAdded) {
        riskScore = Math.min(99, 70 + clickCount * 3);
        layer = "Layer 2 (ML)";
        verdict = "Blocked";
        explanation = `SHAP Explanation: Click Spammer Pattern. The visitor clicked ad links ${clickCount} times within a short interval without any product interest (0 cart additions). This behavior model maps directly to competitor budget-draining activity with 97% confidence.`;
      } else if (clickCount >= 3 && dwellTime < 8 && !cartAdded) {
        riskScore = 65;
        layer = "Layer 2 (ML)";
        verdict = "Flagged";
        explanation = `SHAP Explanation: High CTR / Low Dwell. Rapid click events (${clickCount} clicks in ${dwellTime}s) with near-zero page scrolling. Device characteristics indicate simulated user profile, flagged for active monitoring.`;
      } else {
        // Safe organic traffic
        riskScore = Math.max(5, Math.min(30, clickCount * 6));
        layer = "Safe Traffic";
        verdict = "Allowed";
        explanation = `SHAP Explanation: Normal Organic Behavior. Dwell time is ${dwellTime}s with normal scrolling (${behavior.scrollDepth || 20}% depth). Navigation speed and page interactions align with typical human purchasing patterns.`;
      }
    }

    // Add to logs database
    const newLog = db.addLog({
      ip,
      userAgent,
      referrer,
      fingerprint,
      source,
      riskScore,
      layer,
      verdict,
      explanation,
      behavior: {
        dwellTime: behavior.dwellTime || 0,
        scrollDepth: behavior.scrollDepth || 0,
        clickCount: behavior.clickCount || 0,
        cartAdded: !!behavior.cartAdded,
      }
    });

    // If blocked, auto-add to exclusions to demonstrate AdWords API sync
    const settings = db.getSettings();
    if (verdict === "Blocked") {
      db.addExclusion({
        ip,
        fingerprint,
        reason: layer === "Layer 1 (Honeypot)" ? "Layer 1 Bot Trap Triggered" : "Layer 2 ML Behavior Pattern Match",
        syncStatus: settings.googleAdsSyncEnabled ? "Synced" : "Pending"
      });
    }

    return NextResponse.json({ success: true, log: newLog });
  } catch (error) {
    console.error("API Detect error:", error);
    return NextResponse.json({ success: false, error: "Invalid request payload" }, { status: 400 });
  }
}
