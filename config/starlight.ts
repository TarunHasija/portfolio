/** Figma 5489:5226 composition with the original Flutter animation timings. */
export const starlightConfig = {
  title: "Starlights",
  description: "Stand out or promote your profile in college by showcasing your event, product, talents or achievements in any field.",
  cta: "Let’s get in...",
  entranceMs: 1200,
  entranceDistance: 48,
  replayResetMs: 160,
  floatPeriodMs: 6000,
  artworkWidth: 352,
  artworkHeight: 288,
  // The native 62px status bar is outside the web page's content.
  pageWidth: 402,
  pageHeight: 812,
} as const;

export type StarlightPiece = {
  id: string;
  asset: string;
  sourceWidth: number;
  sourceHeight: number;
  width: number;
  height: number;
  mirrorX?: boolean;
  top?: number;
  left?: number;
  right?: number;
  bottom?: number;
  interval: readonly [number, number];
  floatHeight?: number;
  floatDelayMs?: number;
  label?: string;
};

// Positions are relative to the collage's Figma bounds (x=18, y=259).
// Layer order and the two horizontal reflections follow the design.
export const starlightPieces = [
  { id: "primary-photo", asset: "figma-primary-photo.png", sourceWidth: 326, sourceHeight: 326, width: 163, height: 163, top: 0, left: 101, mirrorX: true, interval: [0, 0.55] },
  { id: "left-photo", asset: "figma-left-photo.png", sourceWidth: 180, sourceHeight: 180, width: 90, height: 90, top: 138, left: 19, interval: [0.04, 0.59] },
  { id: "hashtag-hand", asset: "figma-hand.png", sourceWidth: 1312, sourceHeight: 1199, width: 160, height: 146, top: 16, left: 192, interval: [0.23, 0.8], floatHeight: 3.5, floatDelayMs: 180, label: "Hashtag hand decoration" },
  { id: "mic", asset: "figma-mic.png", sourceWidth: 1312, sourceHeight: 1199, width: 171, height: 157, top: 131, left: 93, interval: [0.23, 0.8], floatHeight: 3, floatDelayMs: 360, label: "Microphone decoration" },
  { id: "right-photo", asset: "figma-right-photo.png", sourceWidth: 240, sourceHeight: 240, width: 120, height: 120, top: 168, left: 232, interval: [0.08, 0.63] },
  { id: "like", asset: "figma-like.png", sourceWidth: 1312, sourceHeight: 1199, width: 101, height: 93, top: 64, left: 0, mirrorX: true, interval: [0.18, 0.75], floatHeight: 2.5, floatDelayMs: 0, label: "Like decoration" },
] as const satisfies readonly StarlightPiece[];
