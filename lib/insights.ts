import "server-only";
import { demoInsights } from "@/config/demo";

// Local fixture keeps the complete interactive chart available without a
// private analytics token. Its section is explicitly labeled Sample data.
export async function getInsights() {
  return demoInsights;
}
