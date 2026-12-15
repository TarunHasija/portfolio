"use client";
import type { ReactNode } from "react";

/** Local recreation intentionally has no tracking provider. */
export function PostHogProvider({ children }: { children: ReactNode }) { return children; }
