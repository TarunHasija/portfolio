// Optional custom side cutouts; the reference hero uses the dithered wave and
// inline stickers rather than these decorations.
export const heroDecorationsEnabled = false;

export const heroDecorations = [
  {
    id: "thinking",
    src: "/images/pinterest/thinking-sticker-cutout.webp",
    width: 440,
    height: 210,
    source: "https://in.pinterest.com/pin/990721618009761469/",
  },
  {
    id: "ferrari",
    src: "/images/pinterest/ferrari-sticker-cutout.webp",
    width: 440,
    height: 144,
    source: "https://in.pinterest.com/pin/4595360578107290496/",
  },
] as const;
