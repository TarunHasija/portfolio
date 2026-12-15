# Portfolio design system

This document describes the current Next.js, TypeScript, Tailwind CSS v4 and Motion implementation. It lives in the repository only; it does not add a page or UI to the website.

The visual foundation and component code were adapted from Aditya Ojha's MIT-licensed portfolio source. Keep `LICENSE` and the existing asset/font notices when reusing or distributing the code. This is a local implementation, not an embedded copy of the live website.

## Source of truth

| Concern | Source |
| --- | --- |
| Semantic colors, radii, layout and CSS motion tokens | `app/globals.css` |
| Root frame, local fonts and providers | `app/layout.tsx` |
| Homepage composition | `app/page.tsx` |
| Content, section ordering and visibility | `config/` and `config/site.ts` |
| Shared UI primitives | `components/ui/` |
| Navigation, chrome and shared decorations | `components/shared/` |
| Homepage sections | `components/landing/` |
| Component demos and detail routes | `app/components/[id]/` |
| Component metadata and documentation | `config/components.ts` and `content/components/` |
| Shared entrance animations | `lib/motion.ts` |
| Demo metrics and activity | `config/demo.ts` |
| Downloadable component registry | `registry.json`, generated into `public/r/` |

Update the source tokens before changing this document. Prefer existing components and semantic utilities to one-off styles.

## Portfolio views

Keep the fixed bottom pill with **Dashboard** and **Playground** visible on desktop and mobile. `components/portfolio/view-nav.tsx` owns the switcher. Dashboard (`/`) contains the reference recreation and its internal pages. Playground (`/vibe-coding`) preserves the six masonry cards, square outer corners and click-to-expand previews; its content is editable in `config/vibe-coding.ts`.

The pill uses the shared background, muted surface, border and text tokens, with 44px link targets. A single persistent active indicator moves horizontally between equal-width tabs over 220ms using `MOTION_EASE`; it is positioned immediately on initial load and stays independent of page layout animations. Navigation uses local routes and `aria-current`. Mobile section-menu and back-to-top controls sit above the pill to avoid collisions.

Playground fills the viewport width with no maximum-width cap and zero outer padding on desktop and mobile. Its six masonry cards retain unequal sizes, zero gaps, square outer corners and shared 1px semantic border lines. Grid surfaces use native rectangular boxes to avoid the inset SVG seams. The composer inside the first card retains its rounded design, and the expanded preview retains its existing corners. Shared site chrome is hidden on this view; the bottom switcher and stack folder remain visible. DM Sans and light/dark tokens remain shared with Dashboard. A static radial background uses existing accent colors at 12% opacity with 64px blur (40px on mobile). The grid enters with a short 180ms opacity fade; the bottom switcher animates independently of the page width. Card expansion retains its shared-element motion. These rules live in `components/portfolio/vibe-coding.module.css`.

### Floating tech stack folder

`components/shared/stack-folder.tsx` renders a blue glass folder fixed at the bottom-right, with a gold clip and three separately animated paper sheets. Opening folds the cover forward in 3D and fans the paper layers. Six circular, frosted-glass logo badges rise into an arc: Figma, Flutter, Codex, Claude, Notion and GitHub. Tool names remain available to assistive technology and are visually hidden; the Codex entry uses the OpenAI mark. Tool content is editable in `config/stack-folder.ts`.

Hover previews the contents; click or tap pins them open. A second tap, outside click or Escape closes the folder. The folder stays fixed at the bottom-right while the circular badges form a shallow horizontal fan above-left, with only 44px of vertical spread. Circles are 48px on desktop, 38px on mobile and 28px below 360px so all six fit without overlapping navigation. The folder has no surrounding focus box; keyboard focus outlines only its caption. Radix Popover anchors to the stationary trigger, manages dismissal and restores focus. Motion springs animate the separate layers and staggered badges; reduced-motion states are immediate. Mobile places the folder above the bottom navigation, and back-to-top sits above the folder.

User-supplied SVG assets live at `public/images/blink-emoji.svg` and `public/images/normal-emoji.svg` and are used by the hero avatar.

## Layout and spacing

- The centered site frame uses `--frame-max-w: 48rem` (768px at a 16px root size). Shared header, surface, gutters and floating controls read the same variable.
- Frame and section boundaries use subtle 1px borders. Dashed separators are part of the reference's visual language.
- The homepage is a vertical composition with `gap-y-4` (16px). Its main surface is `bg-background`; the surrounding frame uses `bg-muted/20`.
- Common horizontal insets are `px-4` (16px), `px-4.5` (18px) and `px-6` (24px). Match the surrounding section rather than imposing a new global inset.
- Typical compact gaps are 4, 6, 8, 12 and 16px. Tailwind's default spacing unit is 4px.
- Use bounded text widths and wrapping. Do not introduce horizontal page overflow on narrow screens.
- The components catalog can widen the frame in card view. Preserve its shared frame alignment.

### Responsive behavior

The project uses Tailwind's standard breakpoints: `sm` 640px, `md` 768px, `lg` 1024px, `xl` 1280px and `2xl` 1536px. Individual components also use container queries or measured dimensions where their layouts require them.

Desktop side decorations and dotted frame gutters appear at `xl`. Mobile layouts reduce columns, adapt navigation and hide decorations that cannot fit. Keep touch interactions and keyboard access available when a hover treatment carries information.

## Themes and colors

`ThemeProvider` applies a `.dark` class using `next-themes`. The initial default is dark, system mode is supported, and explicit choices persist in browser storage. Theme changes are silent and disable broad transition flashes.

Use Tailwind semantic classes such as `bg-background`, `text-foreground`, `text-muted-foreground`, `border-border` and `ring-ring`. Values below are copied from the current CSS; retain OKLCH precision instead of substituting approximate hex values.

| CSS token | Light | Dark |
| --- | --- | --- |
| `--background` | `oklch(1 0 0)` | `oklch(0.145 0 0)` |
| `--foreground` | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` |
| `--card`, `--popover` | `oklch(1 0 0)` | `oklch(0.205 0 0)` |
| `--primary` | `oklch(0.488 0.243 264.376)` | `oklch(0.707 0.165 254.624)` |
| `--primary-foreground` | `oklch(0.985 0 0)` | `oklch(0.379 0.146 265.522)` |
| `--secondary` | `oklch(0.967 0.001 286.375)` | `oklch(0.274 0.006 286.033)` |
| `--muted`, `--accent` | `oklch(0.97 0 0)` | `oklch(0.269 0 0)` |
| `--muted-foreground` | `oklch(0.556 0 0)` | `oklch(0.708 0 0)` |
| `--border` | `oklch(0.922 0 0)` | `oklch(1 0 0 / 10%)` |
| `--input` | `oklch(0.922 0 0)` | `oklch(1 0 0 / 15%)` |
| `--ring` | `oklch(0.708 0 0)` | `oklch(0.556 0 0)` |
| `--destructive` | `oklch(0.577 0.245 27.325)` | `oklch(0.704 0.191 22.216)` |
| `--success` | `oklch(0.52 0.15 150)` | `oklch(0.75 0.18 155)` |

Muted foreground communicates secondary descriptions, metadata and labels. Foreground communicates primary reading text. Primary is the blue accent; destructive and success communicate status. Do not hardcode white text or black surfaces where a semantic token exists.

Decorative palettes are separately named in CSS: `--mascot-*`, `--hero-wave-stop-*`, `--footer-earth-*`, `--meadow-*`, `--logo-*` and `--diwali-*`. Heatmap cells use `--heatmap-level-0` through `--heatmap-level-4`; charts use `--chart-1` through `--chart-5`. Preserve their theme overrides and existing value formats, including RGB triplets used by canvas code.

## Typography

Fonts are self-hosted in `public/fonts/` and loaded with `next/font/local`.

| Role | Font | Implementation |
| --- | --- | --- |
| Interface and body | DM Sans, variable weight 100–1000 | `font-sans`, `--font-sans` |
| Editorial contrast | Instrument Serif, regular/italic 400 | `font-serif`, `--font-instrument-serif` |
| Metadata, numbers, code | Geist Mono, variable weight 100–900 | `font-mono`, `--font-geist-mono` |
| Handwritten side notes and doodles | Caveat, 400 | Shared `handwriting` export in `components/shared/doodles.tsx` |


The hero retains its left-aligned serif name and introduction, with 48px of space beneath the animated banner (40px on mobile). The name uses the original Instrument Serif regular 400 weight and −0.006em tracking, at 30px on mobile and 36px from `sm`; the glitch component is not used. The user's normal/blinking emoji SVGs replace the hand sticker. `BlinkingAvatar` swaps the two preloaded SVG layers on hover or visible keyboard focus; tapping blinks for 400ms and then restores the normal emoji. During the blink, the images translate 4px right, rotate 6 degrees clockwise and scale to 1.08 over 220ms, then settle back without shifting layout. Reduced motion keeps the image swap and disables the transform.

Pinterest stickers are currently disabled via `heroDecorationsEnabled = false` in `config/decorations.ts`; their component, styles and image assets are retained. When enabled, the two small stickers sit outside the content column, in the empty left and right margins: 80px for THINKING and 108px for the Ferrari. They are absolutely positioned in document space near the introduction, so they scroll out of view and return when scrolling back up. They are never fixed or sticky. Below 1080px they are hidden because there is insufficient empty margin space. Their source URLs and local image paths are in `config/decorations.ts`; transparent lossless WebP derivatives live in `public/images/pinterest/`, alongside original JPEGs and source notes. They are decorative, noninteractive images and remain clear of the introduction and fixed controls.

Typical sizes are `text-xs` 12px, `text-sm` 14px, `text-base` 16px, `text-lg` 18px, `text-xl` 20px and `text-2xl` 24px. The reference also uses explicit 9–11px metadata. Keep those source treatments when matching the reference; do not use them for new essential instructions or long reading text.

Section headings use `text-xl font-semibold`, dashed top/bottom borders, a muted background tint, `px-6` and `py-2`. Keep serif accents deliberate and sparse. Use mono for compact technical labels rather than all body copy. Preserve existing line-height and tracking choices when extending a section.

Skills remain informational chips. Hover reveals brand color on the icon only, using a 180ms color/opacity transition; Figma-family icons crossfade to the shared full-color `FigmaMark`. GitHub, Notion and file icons use the foreground token, and non-product skills use the primary accent. Labels, borders and geometry stay consistent. Touch devices show the color treatment directly; reduced motion removes the transition. The Design category includes FigJam; Development contains Flutter, Dart, Firebase, Git and GitHub; Tools contains Notion, Claude, design.md, ChatGPT and Agentic AI.

## Shape, borders and elevation

The current CSS radius foundation is `--radius: 0.45rem` (7.2px). Derived radii are:

| Utility | Calculation | At 16px root |
| --- | --- | --- |
| `rounded-sm` | radius − 4px | 3.2px |
| `rounded-md` | radius − 2px | 5.2px |
| `rounded-lg` | radius | 7.2px |
| `rounded-xl` | radius + 4px | 11.2px |
| `rounded-2xl` | radius + 8px | 15.2px |
| `rounded-3xl` | radius + 12px | 19.2px |
| `rounded-4xl` | radius + 16px | 23.2px |

Pills use `rounded-full`. Existing demonstrations also have explicit component-specific radii. The Dashboard uses CSS border radii. Playground retains its SVG squircle geometry, with surfaces measured before the first paint to avoid flashes during navigation.

Favor borders and inset rings over heavy shadows. Reserve depth, perspective and stronger shadows for existing interactive demonstrations and stickers. Keep focus outlines visible instead of relying on a subtle border alone.

## Motion

Use CSS transitions for simple color/opacity/transform changes and Motion for presence, springs and coordinated movement. Keep component-specific motion where it already exists.

| Token/helper | Current behavior |
| --- | --- |
| `--motion-duration-fast` | 180ms |
| `--motion-duration-base` | 220ms |
| `--motion-duration-slow` | 280ms |
| `--motion-ease-standard` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `--motion-ease-smooth` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` |
| `reveal()` | 8px upward entrance, opacity 0→1, viewport once, margin −40px |
| Reveal spring | stiffness 420, damping 34, mass 0.7 |
| Reveal opacity | 180ms with standard easing |
| `revealOnMount()` | Same entrance when conditional content mounts |
| `revealDelay(index)` | 40ms stagger capped at 200ms |
| `.micro-transition` | Shared compact interaction transition |
| `.micro-transition-slow` | Slower shared transition |
| `.micro-press` | Fast transform feedback on press |

`MotionProvider` sets `reducedMotion="user"`. Components also use `useReducedMotion`, `motion-reduce`/`motion-safe` utilities and CSS media queries. Preserve these paths for canvas effects, stickers, reveals and continuous movement. Animate transforms and opacity where possible; keep layout stable during loading.

### Silent interaction policy

The website has no audio playback behavior. Theme switching, clipboard actions, the hero wave, stickers, campfire and lightsaber use visual feedback without sound. Reusable components and generated registry source also omit audio props and playback code. Do not reintroduce `<audio>`, `new Audio`, Web Audio synthesis or sound effects without an explicit request.

## Cursor

`components/shared/smooth-cursor.tsx` renders the supplied triangular cursor shape at 26 × 29px, with a charcoal `#333333` fill, rounded white outline and soft drop shadow. It follows mouse coordinates through a damped Motion spring (stiffness 850, damping 48, mass 0.35), updating MotionValues without a React render for every move. First entry snaps to the pointer so the arrow never flies in from the corner. Reduced motion follows immediately.

The native cursor is hidden only after the custom cursor is positioned on a fine hover pointer. Text inputs, editable content and elements marked `data-native-cursor` retain platform cursors. Touch/coarse pointers and forced-colors mode use native behavior. Pointer exit and window blur restore native cursors. The decorative overlay ignores pointer events and screen readers.

## Experience interactions

Experience entries expand independently on click, Enter or Space; the current role starts open. Headers keep role, company and dates visible. Details use a 220ms height/opacity transition with the standard easing, and the plus indicator rotates on the shared spring. Reduced motion is immediate. Each button exposes `aria-expanded` and `aria-controls`; collapsed panels are inert and hidden from assistive technology. Hover/focus uses the existing muted surface treatment and dashed separators.

## Component conventions

- Reuse `Button`, `Tooltip`, dialog, popover, menu and command primitives from `components/ui/`.
- Use `cn()` from `lib/utils.ts` to merge conditional Tailwind classes.
- Keep component props typed. Separate editable content in `config/` from presentation and interaction state.
- Keep pages/layouts as Server Components where possible. Use `"use client"` for state, event handlers and browser APIs.
- Use actual buttons for actions and links for navigation. Give icon-only controls an accessible name.
- Preserve copy success/error states, keyboard shortcuts, visible focus, Escape dismissal and `aria-expanded`/`aria-pressed` state where applicable.
- Decorative assets should not create duplicate screen-reader output. Meaningful images need descriptive alternative text.
- Keep local font/sticker assets and existing icon systems; do not substitute emoji for designed icons.

## Local implementation and external destinations

Homepage sections, internal routes, component demos, source previews, themes and animations are implemented in this repository. They do not depend on an iframe of `akoder.xyz`.

External destinations remain in editable reference content: project live sites, GitHub repositories, social profiles, bookmarks, provider links and component installation commands. Opening those links navigates to the relevant external site; it does not mean the local UI is loaded from that site. A seasonal scene iframe, where enabled, uses a local asset.

GitHub contributions use TarunHasija’s real public calendar, fetched on the server with a 15-minute cache. The tokenless integration parses GitHub’s public calendar markup; optional server-only `GITHUB_TOKEN` enables GraphQL and public repository stickers. If both sources fail, show an unavailable state with a profile link, never sample activity. Website traffic metrics, visitor counts and service status still use labeled fixtures. The sponsor feature, checkout and claim routes are removed. Component suggestions remain a local demonstration without outbound submissions. Do not describe this demo as a connected production service.

## Change verification

Run `npm run lint`, `npm run typecheck` and `npm run build` after relevant code changes. `npm run registry:build` regenerates downloadable source after edits to registered UI components; production builds also run it automatically.

For visual changes, compare matching desktop/mobile viewports and verify theme, focus, touch behavior and reduced motion. For sound changes, check both homepage interactions and component demos, then scan app source and generated registry output for remaining playback code. Keep documentation aligned with the implemented behavior.

### Playground composer

The first Playground card contains `components/portfolio/playground-composer.tsx`, locally implemented from the public BoardUI Composer Attachments reference. A static, inert, accessibility-hidden visual sits beneath one full-card button; only the expanded Preview exposes interactive controls. The shape has an inset gray branch/project bar with a sample context meter and a rounded input panel. A 56px attachment strip sits above the prompt, with image thumbnails, file-type icons, a clockwise preparation ring, and percentage-to-dismiss fade/blur. Files prepare sequentially at 1100ms per file with a 240ms gap; reduced motion completes immediately. No preparation progresses while the preview is closed; reopening resumes saved progress. The grid illustration has no running motion. The toolbar has an Add menu, permission picker, silent microphone animation preview, and blue gradient send controls. The Add glyph rotates 45 degrees in 200ms; its anchored menu scales from 95% with a 280ms decelerating entrance and a 150ms exit. It contains Files and folders, Goal, Plan mode, and four colored plugin actions. Goal opens a field; Plan mode changes the permission; plugin actions add local sample files. Permissions show four modes with descriptions. The model selector is removed from the composer toolbar. Microphone and send glyph changes use opacity/blur transitions; microphone bars use the observed staggered .7–1.05s waveform cycles. Attachment tiles enter one at a time and animate out on removal. Percentage/dismiss swaps take 300ms. Menus reuse Radix primitives. Draft and attachment state survive closing the preview. Sample content and timing are editable in `config/playground-composer.ts`; colors adapt to the existing theme. Narrow containers wrap toolbar groups without horizontal overflow. AI, upload, microphone, and actual context usage services are not connected.
