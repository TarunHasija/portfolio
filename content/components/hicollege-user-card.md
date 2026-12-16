# HiCollege UserCard

A reusable React adaptation of the HiCollege Flutter profile card. Work and Fun share equal bounds and flip around the Y axis in 500 ms using ease-in-out cubic motion with depth compensation. Reduced motion switches instantly.

```tsx
import { HiCollegeUserCard } from "@/components/ui/hicollege-user-card";

<HiCollegeUserCard followTheme={false} defaultMode="work" />
```

Props: `name`, `station`, `work`, `fun`, `defaultMode`, `followTheme`, `interactive`, `className`, `onModeChange`, `onViewProfile`. Each face has `subtitle`, optional local `avatarSrc` and `stickerSrc`, and up to five `rows`. A row contains `icon`, `text`, and optional `at` text.

The site theme selects Work in light mode and Fun in dark mode. The mode switch supports native button keyboard activation, announces the current face, and keeps the hidden face inert. Profile details, metro feedback and waves are local demonstrations only. No production services, accounts or credentials are connected.

Source: `components/ui/hicollege-user-card.tsx` and `components/ui/hicollege-user-card.module.css`. Bundled artwork and typefaces originate from the local HiCollege mobile assets. See `public/images/hicollege/SOURCES.md` for provenance. No registry publication is claimed.
