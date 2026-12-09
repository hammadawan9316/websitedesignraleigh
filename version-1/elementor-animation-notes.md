# WebsiteDesignRaleigh.com V5 dark: how to rebuild each animation

| Section | Effect | How to build it |
|---|---|---|
| All sections | Headings, cards and panels fade up when scrolled into view | Elementor: Advanced > Motion Effects > Entrance Animation > **Fade In Up** (vary the delay: 0, 100, 200 ms) |
| Hero | Headline and buttons fade in on load | Same Entrance Animation, with delays of 0 / 300 / 500 ms |
| Hero | Copper light softly pulses | Custom CSS on the hero section: radial-gradient background + `@keyframes glowPulse` (opacity .75 → 1) |
| Hero | Deck of website screenshots; hover fans it out; auto-rotates | Custom HTML widget + small JS (the "Orbit Card Stack" block in index-v5-dark.html) |
| Buttons | Copper gradient + shine sweep on hover | Button widget + custom CSS (`::before` skewed white gradient, `left` transition) |
| Cards | Lift 4px + copper border on hover | Elementor: Style > Border (hover color #D9A877) + Advanced > Motion Effects > Mouse Effects off; Custom CSS `transform:translateY(-4px)` on hover |
| Work grid | Card lifts on hover, screenshot zooms slightly | Image widget hover: CSS `transform:scale(1.05)` inside overflow hidden |
| Process | Timeline line fills, dots turn copper | Custom CSS + 5-line IntersectionObserver JS (or a simple Fade In Right entrance on the line) |
| Why us | Flipping word in the headline | Elementor Pro **Animated Headline** widget (Rotating > Flip), or the small JS in the file |
| Reviews | Testimonial slider with arrows and dots | Elementor **Testimonial Carousel** or Loop Carousel widget |
| FAQ | Accordion | Elementor **Accordion** widget |
| Contact | Loading dots on the submit button | Custom CSS (`@keyframes bob`) or your form plugin's own loader |

## Global colors (Site Settings > Global Colors)
- Base #0D0C0E
- Surface #141215 (alternate sections)
- Card #1A181C
- Line #2A2629
- Copper #B07D52
- Copper light #D9A877
- Cream #F3E3CF
- Heading #F7F2EC
- Body #B8B0A8

## Global fonts
Montserrat (headings, buttons, labels) · Lato (body)
