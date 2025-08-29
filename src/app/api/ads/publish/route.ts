import { NextResponse } from "next/server";
import { Logger } from "@/utils/logger";

const logger = new Logger("API:Publish");

// TODO: Implement publishing across platforms and return per-platform statuses.
export async function POST() {
  logger.info("POST /api/ads/publish - not implemented");
  return NextResponse.json({ error: "Not Implemented" }, { status: 501 });
}
