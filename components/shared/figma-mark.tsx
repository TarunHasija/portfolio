import type { SVGProps } from "react";

export function FigmaMark({ size = 24, ...props }: SVGProps<SVGSVGElement> & { size?: string | number }) {
  return <svg viewBox="0 0 38 57" width={size} height={size} aria-hidden="true" {...props}>
    <path d="M9.5 0H19V19H9.5A9.5 9.5 0 0 1 9.5 0Z" fill="#F24E1E" />
    <path d="M19 0H28.5A9.5 9.5 0 0 1 28.5 19H19Z" fill="#FF7262" />
    <path d="M9.5 19H19V38H9.5A9.5 9.5 0 0 1 9.5 19Z" fill="#A259FF" />
    <circle cx="28.5" cy="28.5" r="9.5" fill="#1ABCFE" />
    <path d="M9.5 38H19V47.5A9.5 9.5 0 1 1 9.5 38Z" fill="#0ACF83" />
  </svg>;
}
