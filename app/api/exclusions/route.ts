import { NextResponse } from "next/server";
import { db } from "../../../lib/db";

export async function GET() {
  try {
    const exclusions = db.getExclusions();
    return NextResponse.json({ success: true, exclusions });
  } catch (error) {
    console.error("API Get Exclusions error:", error);
    return NextResponse.json({ success: false, error: "Server Error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { ip, fingerprint = "N/A", reason = "Manual Exclusion", syncStatus = "Pending" } = body;

    if (!ip) {
      return NextResponse.json({ success: false, error: "IP address is required" }, { status: 400 });
    }

    const newExclusion = db.addExclusion({
      ip,
      fingerprint,
      reason,
      syncStatus
    });

    return NextResponse.json({ success: true, exclusion: newExclusion });
  } catch (error) {
    console.error("API Add Exclusion error:", error);
    return NextResponse.json({ success: false, error: "Invalid payload" }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const ip = searchParams.get("ip");

    if (!ip) {
      return NextResponse.json({ success: false, error: "IP parameter is required" }, { status: 400 });
    }

    db.removeExclusion(ip);
    return NextResponse.json({ success: true, message: `Exclusion for ${ip} removed` });
  } catch (error) {
    console.error("API Delete Exclusion error:", error);
    return NextResponse.json({ success: false, error: "Server Error" }, { status: 500 });
  }
}
