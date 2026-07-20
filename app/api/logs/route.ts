import { NextResponse } from "next/server";
import { db } from "../../../lib/db";

export async function GET() {
  try {
    const logs = db.getLogs();
    return NextResponse.json({ success: true, logs });
  } catch (error) {
    console.error("API Get Logs error:", error);
    return NextResponse.json({ success: false, error: "Server Error" }, { status: 500 });
  }
}

export async function DELETE() {
  try {
    db.clearLogs();
    return NextResponse.json({ success: true, message: "Logs cleared successfully" });
  } catch (error) {
    console.error("API Clear Logs error:", error);
    return NextResponse.json({ success: false, error: "Server Error" }, { status: 500 });
  }
}
