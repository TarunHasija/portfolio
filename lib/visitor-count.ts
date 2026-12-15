import { demo } from "@/config/demo";

/** Reference snapshot, not a live visitor counter. */
export async function getVisitorCount(): Promise<number> {
  return demo.visitors;
}
