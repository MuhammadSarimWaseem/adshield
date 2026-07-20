import fs from "fs";
import path from "path";

// Define TypeScript interfaces for our database schema
export interface LogEntry {
  id: string;
  timestamp: string;
  ip: string;
  userAgent: string;
  referrer: string;
  fingerprint: string;
  source: string; // e.g. "Google Ads", "Direct", "Meta Ads"
  riskScore: number; // 0 to 100
  layer: "Layer 1 (Honeypot)" | "Layer 2 (ML)" | "Safe Traffic";
  verdict: "Blocked" | "Allowed" | "Flagged";
  explanation: string; // SHAP style plain English reason
  behavior: {
    dwellTime: number; // seconds
    scrollDepth: number; // percentage
    clickCount: number;
    cartAdded: boolean;
  };
}

export interface ExclusionEntry {
  id: string;
  ip: string;
  fingerprint: string;
  reason: string;
  timestamp: string;
  syncStatus: "Synced" | "Pending" | "Failed";
}

export interface AppSettings {
  googleAdsSyncEnabled: boolean;
  alertEmailEnabled: boolean;
  alertEmailAddress: string;
  alertWhatsappEnabled: boolean;
  alertWhatsappNumber: string;
  fraudThreshold: number; // risk score threshold to block (e.g. 75)
}

interface DatabaseSchema {
  logs: LogEntry[];
  exclusions: ExclusionEntry[];
  settings: AppSettings;
}

const DB_FILE = path.join(process.cwd(), "db.json");

const defaultSettings: AppSettings = {
  googleAdsSyncEnabled: true,
  alertEmailEnabled: true,
  alertEmailAddress: "admin@mystore.com",
  alertWhatsappEnabled: false,
  alertWhatsappNumber: "+15550199",
  fraudThreshold: 70,
};

// Global cache to avoid constant disk reads if desired, but we will write back to disk
function getDb(): DatabaseSchema {
  if (!fs.existsSync(DB_FILE)) {
    const initialDb: DatabaseSchema = {
      logs: [],
      exclusions: [],
      settings: defaultSettings,
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initialDb, null, 2), "utf-8");
    return initialDb;
  }

  try {
    const data = fs.readFileSync(DB_FILE, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Failed to parse database file, resetting to defaults", error);
    return { logs: [], exclusions: [], settings: defaultSettings };
  }
}

function saveDb(db: DatabaseSchema) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), "utf-8");
  } catch (error) {
    console.error("Failed to write to database file", error);
  }
}

export const db = {
  getLogs: (): LogEntry[] => {
    return getDb().logs;
  },

  addLog: (log: Omit<LogEntry, "id" | "timestamp">): LogEntry => {
    const database = getDb();
    const newLog: LogEntry = {
      ...log,
      id: "log_" + Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
    };
    // Keep logs list capped at 100 items for prototype performance
    database.logs = [newLog, ...database.logs].slice(0, 100);
    saveDb(database);
    return newLog;
  },

  clearLogs: (): void => {
    const database = getDb();
    database.logs = [];
    saveDb(database);
  },

  getExclusions: (): ExclusionEntry[] => {
    return getDb().exclusions;
  },

  addExclusion: (exclusion: Omit<ExclusionEntry, "id" | "timestamp">): ExclusionEntry => {
    const database = getDb();
    
    // Avoid duplicate IPs in exclusions
    const existing = database.exclusions.find(e => e.ip === exclusion.ip);
    if (existing) return existing;

    const newExclusion: ExclusionEntry = {
      ...exclusion,
      id: "ex_" + Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
    };
    database.exclusions = [newExclusion, ...database.exclusions];
    saveDb(database);
    return newExclusion;
  },

  removeExclusion: (ip: string): void => {
    const database = getDb();
    database.exclusions = database.exclusions.filter(e => e.ip !== ip);
    saveDb(database);
  },

  getSettings: (): AppSettings => {
    return getDb().settings;
  },

  updateSettings: (settings: Partial<AppSettings>): AppSettings => {
    const database = getDb();
    database.settings = { ...database.settings, ...settings };
    saveDb(database);
    return database.settings;
  },
};
