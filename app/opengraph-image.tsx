import { personalClientConfig } from "@/config/site-client";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og/card";

export const runtime = "nodejs";
export const alt = "Tarun Hasija — Personal portfolio";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgCard(personalClientConfig.fullName);
}
