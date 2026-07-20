import { NextResponse } from "next/server";

export async function GET() {
  const scriptContent = `
(function() {
  console.log("[AdShield AI] Initializing tracking agent...");

  const CONFIG = {
    endpoint: window.location.origin + "/api/detect",
    clientId: document.currentScript ? document.currentScript.getAttribute("data-id") || "demo_store" : "demo_store"
  };

  // Behavioral state
  let clickCount = 0;
  let maxScrollDepth = 0;
  let cartAdded = false;
  const startTime = Date.now();
  let ipMock = "192.168.1.100"; // Fallback IP

  // Generate a mock IP list to cycle through for demo testing
  const demoIps = [
    "185.220.101.4", "103.208.220.30", "194.38.20.120", "45.132.224.23",
    "91.220.203.2", "82.102.23.40", "198.51.100.12", "203.0.113.88"
  ];
  // Select a random demo IP for this script instance to simulate external visits
  const demoIp = demoIps[Math.floor(Math.random() * demoIps.length)];

  // Simple Device Fingerprint
  function getFingerprint() {
    const canvas = document.createElement("canvas");
    let glRenderer = "Unknown GPU";
    try {
      const gl = canvas.getContext("webgl");
      if (gl) {
        const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
        if (debugInfo) {
          glRenderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
        }
      }
    } catch(e) {}

    const components = [
      navigator.userAgent,
      screen.width + "x" + screen.height,
      new Date().getTimezoneOffset(),
      navigator.language,
      glRenderer
    ];
    
    // Hash components
    let hash = 0;
    const str = components.join("|");
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash = hash & hash; // Convert to 32bit integer
    }
    return "fp_" + Math.abs(hash).toString(36);
  }

  const fingerprint = getFingerprint();

  // Send telemetry
  function sendSignal(honeypotClicked = false) {
    const dwellTime = Math.round((Date.now() - startTime) / 1000);
    const payload = {
      ip: demoIp,
      userAgent: navigator.userAgent,
      referrer: document.referrer || "Direct",
      fingerprint: fingerprint,
      source: window.location.search.includes("utm_source=google") ? "Google Ads" : 
              window.location.search.includes("utm_source=meta") ? "Meta Ads" : "Direct",
      honeypotClicked: honeypotClicked,
      behavior: {
        dwellTime: dwellTime,
        scrollDepth: maxScrollDepth,
        clickCount: clickCount,
        cartAdded: cartAdded
      }
    };

    fetch(CONFIG.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    })
    .then(r => r.json())
    .then(data => {
      console.log("[AdShield AI] Telemetry response:", data);
    })
    .catch(err => {
      console.error("[AdShield AI] Telemetry failed:", err);
    });
  }

  // Inject Layer 1 Honeypot Link
  function injectHoneypot() {
    const container = document.createElement("div");
    // Completely invisible to humans via absolute offsets and opacity
    container.style.cssText = "position:absolute; left:-9999px; top:-9999px; width:1px; height:1px; overflow:hidden; opacity:0; z-index:-999;";
    
    const honeypotLink = document.createElement("a");
    honeypotLink.href = "/adshield-honeypot-trigger-page";
    honeypotLink.innerText = "Verification Portal - Do Not Follow";
    // Avoid keyboard tab-focus
    honeypotLink.setAttribute("tabindex", "-1");
    honeypotLink.setAttribute("aria-hidden", "true");
    honeypotLink.setAttribute("rel", "nofollow");
    
    honeypotLink.addEventListener("click", function(e) {
      e.preventDefault();
      console.warn("[AdShield AI] Bot warning: Honeypot element click registered!");
      sendSignal(true);
    });
    
    container.appendChild(honeypotLink);
    
    if (document.body) {
      document.body.appendChild(container);
    } else {
      document.addEventListener("DOMContentLoaded", () => {
        document.body.appendChild(container);
      });
    }
  }

  // Event Listeners
  document.addEventListener("click", function(e) {
    // Exclude clicking on our honeypot link itself
    if (e.target && (e.target.innerText === "Verification Portal - Do Not Follow" || e.target.href && e.target.href.includes("adshield-honeypot"))) {
      return;
    }
    
    clickCount++;
    
    // Check if clicked element looks like an Add to Cart button
    if (e.target) {
      const text = (e.target.innerText || e.target.value || "").toLowerCase();
      if (text.includes("cart") || text.includes("buy") || text.includes("checkout") || text.includes("purchase")) {
        cartAdded = true;
      }
    }
    
    // Send event immediately on click velocity milestones
    if (clickCount === 1 || clickCount % 3 === 0) {
      sendSignal(false);
    }
  });

  // Track max scroll depth
  window.addEventListener("scroll", function() {
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollHeight > 0) {
      const scrollPercent = Math.round((window.scrollY / scrollHeight) * 100);
      if (scrollPercent > maxScrollDepth) {
        maxScrollDepth = scrollPercent;
      }
    }
  });

  // Periodically send signal (e.g. every 10s)
  const reportInterval = setInterval(() => {
    sendSignal(false);
  }, 10000);

  // Send final signal when user leaves
  window.addEventListener("beforeunload", function() {
    clearInterval(reportInterval);
    sendSignal(false);
  });

  // Initialize
  injectHoneypot();
  // Initial page load signal
  sendSignal(false);
})();
`;

  return new Response(scriptContent, {
    headers: {
      "Content-Type": "application/javascript",
      "Cache-Control": "no-cache",
    },
  });
}
