# Version 3 (Cinematic Noir): Elementor build notes

Colors: Black #090807 · Panel #0F0D0B · Card #14110E · Line rgba(255,236,214,.09) · Text #CDC4B9 · Muted #8E8479 · White #F7F1EA · Amber #E0A86C · Copper #A7764D · Ember #D9773C.
Fonts: Bebas Neue (titles, uppercase) · Instrument Serif italic (accent words in amber) · Manrope (body, UI).

## Where each component comes from (recreated in plain CSS/JS)
| Component | Source | Elementor build |
|---|---|---|
| Kinetic letter reveal on H1 | Componentry "Kinetic Text Reveal" | Heading widget + the `.kt` split script in main.js |
| Grayscale-to-colour circle reveal on posters | Componentry "Hover Transition" | Two stacked images + clip-path transition (custom CSS) |
| Plasma glow footer | Componentry "Closing Plasma" (CSS version, no WebGL) | 3 blurred circles with keyframe drift |
| Poster carousel with arrows + progress bar | Shadcn Studio Carousel | Elementor Pro Loop Carousel, or the scroll-snap row |
| Bento grids (work, reasons) | Shadcn Studio Bento Grid | Grid container |
| Vertical tabs with sliding highlight | uiverse.io glider radio tabs / Shadcn Tabs | Tabs widget (vertical) + glider CSS |
| Spotlight hover cards | uiverse.io spotlight card | Container + 4-line pointermove script |
| Rotating conic glow button | uiverse.io animated border button | Button widget + `::before` conic-gradient + @property |
| Border beam on feature cards | uiverse.io border beam | Container `::after` with a conic-gradient mask |
| Flip cards (mistakes) | uiverse.io flip card | Elementor Pro Flip Box widget |
| Animated checkbox + progress ring | uiverse.io checkbox | HTML widget + main.js |
| Floating-label inputs + underline | uiverse.io input | Form widget + custom CSS |
| Eyebrow shimmer, submit dots | Loading UI "text-shimmer", "bouncing-dots" | CSS keyframes |

## Cinematic effects
- Letterbox bars: two black divs that animate from 50% height to 4vh on load (CSS keyframe).
- HUD: "REC" blink, scene label, live timecode (main.js).
- Film grain: SVG noise on body::after, stepped jitter animation.
- Ken Burns: slow scale on the hero image (CSS keyframe).
- Acts timeline: line fills as you scroll (main.js); in Elementor use Motion Effects or the script.
All motion is turned off under prefers-reduced-motion.
