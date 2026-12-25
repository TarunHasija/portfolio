# Tarun Hasija — Portfolio

A working Next.js, TypeScript, Tailwind CSS and Motion implementation adapted from [Aditya Ojha's MIT-licensed source](https://github.com/AdityaKodez/adityaojha), pinned at `c2d99af01d0872116c263c04885fe062d163d3fb`.

## Run

```bash
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000). Use `localhost` for development so the framework's origin checks allow hot reload.

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

## Included

- Persistent bottom Dashboard / Playground pill. Playground keeps its edge-to-edge masonry grid and expanding previews at `/playground`, with zero gaps between cards, square card edges, zero outer padding, shared theme tokens and a faint background glow.
- A blue glass tech stack folder opens on hover or tap, folding its cover and fanning three paper layers. Circular logo-only badges show Figma, Flutter, Codex, Claude, Notion and GitHub; edit `config/stack-folder.ts` to change them. The supplied emoji SVGs are stored in `public/images/`.

- Personalized homepage: introduction, yearly work folders, verified contact links, component demos, skills, about and education, interactive experience, live GitHub activity, sample traffic insights, Austin Kleon bookshelf, design resources, certificates and footer.
- Dark/light themes, saved theme preference, animated dithered header and footer, entrance/scroll animations, sticker interactions, hover previews, section rail, mobile menu, command palette and back-to-top.
- An empty Components section and catalog, ready for your own entries in `config/components.ts`. Existing reusable primitives and demo source remain available for development.
- Components catalog and project routes.
- Self-hosted copies of the exact Latin DM Sans, Instrument Serif, Geist Mono and Caveat font assets observed on the live reference. Font licenses are in `public/fonts/`.

## Edit content and presentation

See [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) for implemented tokens, layout, typography, component conventions and motion rules. The website is silent; audio playback has been removed from site interactions and reusable demos.

- `config/site-client.ts`: name, location, avatar and links.
- `config/hero.ts`, `config/projects.ts`, `config/socials.ts`, `config/books.ts`, `config/testimonials.ts`, `config/skills.ts`, `config/site.ts`: editable content, ordering and section flags.
- `app/globals.css`: original reusable color, border, typography, frame and motion tokens.
- `components/landing/`: homepage sections.
- `components/ui/` and `app/components/[id]/demos/`: reusable interactive components and demos.
- `content/components/`: component documentation.

Profile content is based on Tarun Hasija’s supplied LinkedIn profile and the Notion portfolio, Peerlist résumé and public project repositories linked from it. The FlowCV résumé is authoritative for experience dates and education where profiles differ: Misfits ends April 2026; CGPA is 9.136. Design case-study years use Behance publication dates; other project years use repository creation dates, not inferred app launch dates. Oryzn and the three other Behance projects use actual project imagery; remaining code-project covers are labeled title artwork, not invented app screenshots. Certificates link to the LinkedIn listing because individual credential URLs were unavailable. The bookshelf contains Steal Like an Artist, Show Your Work! and Keep Going by Austin Kleon. GitHub contributions are live; traffic metrics remain labeled samples. The sponsor feature and its related routes have been removed. The original testimonials, their dedicated page, command-palette link and sitemap entry are removed. Search indexing is disabled for this recreation.

## Local demo services and specific differences

No API keys are needed. There is no analytics tracking or data sent to the original author's private services.

- GitHub contributions fetch the real public calendar for `TarunHasija` directly from GitHub and refresh the server cache every 15 minutes. No token is required. Optional server-only `GITHUB_TOKEN` enables the existing GraphQL integration and public repository stickers. If GitHub is unavailable, the grid shows an unavailable message rather than sample activity. The tokenless calendar depends on GitHub’s public HTML markup; a markup change may require updating the parser.
- Insights still uses deterministic, visibly labeled **Sample data** fixtures in `config/demo.ts`; it is not live website traffic.
- Repository stars, registry health and visitor count use labeled reference snapshots/sample data. Discord is a labeled offline demo.
- Component suggestions return explicit demo feedback and are not sent to Discord or the original author.
- External work/social/bookmark links and registry install commands retain their reference destinations. Other live backend integrations are intentionally not connected.
- Canvas wave pixels and moving testimonials vary with time, device and GPU. The original animation implementations/timings are retained; screenshots cannot match a moving reference frame pixel for pixel.
- Tiny labels and muted text retain the reference's original sizes/contrast. These baseline design choices are documented in the visual verification report rather than silently restyled.

## HiCollege UserCard

The second Playground tile and homepage showcase include a local web adaptation of HiCollege's Flutter UserCard. It is presented as a visual, interactive demo in the Playground; the former component/code page redirects to `/playground#hicollege-user-card`. Edit `components/ui/hicollege-user-card.tsx` and its CSS module for the reusable card; `components/portfolio/user-card-demo.tsx` supplies the responsive demo stage. The Work/Fun faces, 500 ms flip, emoji switch, avatar ring, watermark and row spacing follow the local Flutter implementation. Profile data and actions are illustrative and local. Artwork and font provenance are in `public/images/hicollege/SOURCES.md`, with font licenses alongside the fonts.

## HiCollege Starlights

The third Playground tile and homepage showcase feature Starlights. `components/ui/starlight-onboarding.tsx` ports the original Flutter onboarding composition, title, description and CTA. `config/starlight.ts` records the exact layer positions, entrance intervals, floating amplitudes and delays; the six original transparent images and source notes are in `public/images/hicollege/starlight`. The preview includes a replay control and keyboard-accessible SpringPress decorations, honors reduced motion, and opens the UserCard demo through its CTA. All behavior is local.

## Attribution and preserved work

Original design/code/assets: [Aditya Ojha](https://www.akoder.xyz/). The original MIT notice is retained in `LICENSE`; vendor/font notices remain alongside their files.

The previous empty bento portfolio is archived at `artifacts/previous-bento-20261202.zip`. Its Playground view has also been restored into the current app. Local screenshots and validation notes are in `artifacts/` and are gitignored.

The first Playground card is a static composer preview inspired by BoardUI's public Composer Attachments demo. Click the card to interact in its expanded Preview only. The preview includes a rotating Add/close glyph and anchored menu (files, goal, plan, and four plugins), described permission modes, a silent microphone waveform, image/document attachment tiles, sequential simulated preparation rings, animated removal, file picker, drag/drop, paste, and local send feedback. The model selector is removed from the composer. Drafts and attachments remain in memory when closing the preview. Options live in `config/playground-composer.ts`. The 57% context indicator is sample data; no AI, uploads, or dictation service is connected. The implementation is local and does not use BoardUI Pro source. Asset provenance is recorded in `public/images/composer/SOURCES.md`.
