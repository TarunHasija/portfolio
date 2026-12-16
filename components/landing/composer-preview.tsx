"use client";

import { PlaygroundComposer, useComposerState } from "@/components/portfolio/playground-composer";

export function ComposerPreview() {
  const state = useComposerState(false);
  return <PlaygroundComposer state={state} staticPreview />;
}
