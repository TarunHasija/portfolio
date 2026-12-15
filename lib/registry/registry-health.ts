import "server-only";
import type { RegistryHealth } from "@/config/registry-health";

export async function fetchRegistryHealth(): Promise<RegistryHealth | null> {
  return {
    status: "healthy", statusReason: "Sample registry health, not a live service report.",
    score: 98.2,
    breakdown: { reliability: 44.2, correctness: 25, installability: 20, hygiene: 9 },
    availability7d: 100, availability30d: 99.8,
    monitoringLimited: true, checkedAt: "2026-12-02T00:00:00Z",
  };
}
