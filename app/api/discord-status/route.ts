import { NextResponse } from "next/server";
import type { LanyardData } from "@/lib/discord-status";

export function GET() {
  return NextResponse.json({
    discord_status: "offline", activities: [], spotify: null,
    listening_to_spotify: false,
  } satisfies LanyardData);
}
