import { NextResponse } from "next/server";
import { tickDialer } from "@/lib/dialer";
import { isCronAuthorized } from "@/lib/cron-auth";

export const maxDuration = 30;

export async function POST(request: Request) {
  if (!isCronAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const result = await tickDialer();
  return NextResponse.json(result);
}
