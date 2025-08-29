import { NextResponse } from "next/server";
import { Logger } from "@/utils/logger";

const logger = new Logger("API:Dashboard");

// TODO: Implement metrics aggregation for the dashboard.
export async function GET() {
  logger.info("GET /api/dashboard - not implemented");
  return NextResponse.json({ error: "Not Implemented" }, { status: 501 });
}
