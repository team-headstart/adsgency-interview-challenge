import { NextResponse } from "next/server";
import { Logger } from "@/utils/logger";

const logger = new Logger("API:Generate");

// TODO: Implement generation using your AI service (copy + images).
export async function POST() {
  logger.info("POST /api/ads/generate - not implemented");
  return NextResponse.json({ error: "Not Implemented" }, { status: 501 });
}
