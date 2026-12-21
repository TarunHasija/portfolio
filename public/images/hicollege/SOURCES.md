# HiCollege UserCard demo assets

Copied from the local HiCollege Flutter project at `D:/apps/hi_college/mobile/assets` for this portfolio adaptation. HiCollege source files were not modified.

- `avatar.png`: `images/MaleMemojis.png`, a bundled illustrative Memoji (not a user account).
- `work-mode.png`, `fun-mode.png`: `images/onboarding/choose_mode/*_mode_emoji.png`.
- `work-sticker.png`: `images/stickers/sticker_14.png`.
- `fun-sticker.png`: `images/stickers/sticker_01.png`.
- `metro.png`: `images/metro.png`.
- `hand-wave.svg`, `message.svg`: the original `svgs/hand_wave.svg` and `svgs/message.svg`. The wave action uses the original hand vector in both its ready and sent states.
- `solar-*.svg`: exact `SolarIconData.body` vectors from the installed `flutter_solar_icons` 2.5.0 Bold icons (`masks`, `burger`, `chat_round_like`, `airplane`). The airplane rotates 45 degrees, matching `fun_mode_card.dart`. Solar Icons by [480 Design](https://www.figma.com/community/file/1166831539721848736), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); see `SOLAR-LICENSE.txt`.
- Heroicons use their filled variants: fire, briefcase, puzzle piece (starred society), sparkles, bookmark, user group (project role), and musical note, matching the Flutter row mappings.
- Fonts in `/public/fonts/hicollege`: Outfit Regular and Barlow Condensed SemiBold, matching the Flutter theme and watermark. Both font families are distributed under the SIL Open Font License.

Profile name, station, skills, affiliations and favorites are illustrative mock data. No HiCollege backend or account integration is used.

The avatar, mode icons, and stickers are served as lossless WebP copies generated
from the original PNG exports, preserving their original dimensions and
alpha transparency. The original source artwork remains in the HiCollege project; duplicate PNG exports have been removed from this portfolio.
