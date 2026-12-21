# Starlights artwork

The six transparent PNGs are unchanged copies from `D:/apps/hi_college/mobile/assets/images`, resolved through `lib/gen/assets.gen.dart`:

- `star_light_pic_1.png`, `star_light_pic_2.png`, `star_light_pic_3.png`
- `star_light_like.png`, `star_light_hastag_hand.png`, `star_light_mic.png`

The current composition follows [Figma frame 5489:5226](https://www.figma.com/design/SL3MBbwp2iABSVhudxlAi0/HiCollege-Polished?node-id=5489-5226). Its seven `figma-*` PNG/SVG files were downloaded directly from the Figma design-context asset exports: three portrait ellipses, the hand, microphone, like decoration, and back icon. The original Flutter assets remain in the HiCollege project for provenance. Figma's two horizontal reflections, layer order, artwork positions, 290.02px description width and 354×56px CTA with 12px corners are preserved. The web canvas is 402×812px, omitting the design's native 62px OS status bar from its 402×874px frame. Light and dark versions use the HiCollege surfaces and text colors.

Motion still follows `lib/features/star_light/presentation/views/star_light_onboard_view.dart`. The three photographs remain still after the staggered 1200 ms entrance. The hand, microphone and like artwork use the original 6000 ms sine cycles, amplitudes 3.5/3/2.5, and start delays 180/360/0 ms after the entrance controller completes. Both the gallery thumbnail and expanded demo show the entire page, scaled to fit their containers.

The portfolio entrance was subsequently softened at the user's request: a 48px slide with staggered opacity and a subtle 0.985→1 scale, using the site's soft-landing easing. Replay keeps the page and images mounted, fades the artwork out over 160 ms before resetting its timeline, and then re-enters without resizing or flashing the page. Repeated replay requests cancel the previous reset instead of queuing multiple sequences. The original stagger intervals, 1200 ms timeline, continuous floating motion and SpringPress physics remain.

Touch compression follows `lib/shared/widgets/spring_press.dart`: 0.86 scale over 120 ms with Flutter's easeOutBack, then a mass-1, stiffness-360, damping-18 spring from zero velocity. Reduced motion shows the completed composition without floating or spring animation.

Outfit Regular and Medium are copied to `/public/fonts/hicollege`, with the existing font license. No HiCollege files were changed. The demo CTA opens the portfolio UserCard preview, with no backend or native navigation.

For delivery, transparent, lossless WebP copies use twice the displayed dimensions. The six served assets
total 321,436 bytes instead of 3,453,657 bytes (90.7% smaller). Duplicate PNG exports have been removed from the portfolio. The timeline pauses outside the viewport and in hidden
tabs, resuming at the same phase with the original visible timing and motion.
