# Sora UI Custom Cursor

Adapted from Sora UI's Custom Cursor by Alexsandr Senaviev (@soralabs):
- https://21st.dev/@soralabs/components/custom-cursor
- https://github.com/SoraLabsOSS/ui/blob/cb8dabf17b1fbc066d989ef9eea01b2f8ec0d1cb/apps/www/registry/primitives/effects/custom-cursor/index.tsx

The portfolio follows the supplied component's motion and appearance: a 16px default dot, 48px hover ring, 30% hover fill, spring stiffness 150, damping 22, mass 0.8, and a 375ms hover transition with easing [0.625, 0.05, 0, 1]. The color is blue (#3876f2). The native platform cursor remains visible. Global event delegation applies the supplied target-hover behavior to existing site controls, and the overlay stacking order keeps it visible over dialogs.

The reusable implementation is `components/ui/custom-cursor.tsx`, with the supplied `CustomCursor`, `CustomCursorTarget` and variant exports. A standalone usage example is in `components/ui/custom-cursor-demo.tsx`. It is no longer mounted site-wide; the portfolio uses native CSS cursor images. Styling uses Tailwind utilities from `app/globals.css`.

Copyright (c) 2026 Alexsandr Senaviev
Sora UI — https://github.com/SoraLabsOSS/ui

## MIT License

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
