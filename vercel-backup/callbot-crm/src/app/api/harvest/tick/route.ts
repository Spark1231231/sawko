import { NextResponse } from "next/server";
import { tickHarvest } from "@/lib/harvest";
import { isCronAuthorized } from "@/lib/cron-auth";

export const maxDuration = 60;

export async function POST(request: Request) {
  if (!isCronAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const result = await tickHarvest({ chain: true });
  return NextResponse.json(result);
}
