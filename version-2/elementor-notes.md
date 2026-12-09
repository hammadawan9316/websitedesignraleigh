# Version 2 (Light Luxe): Elementor build notes

Brand: WebsiteDesignRaleigh.com. Wordmark = "Website Design" (Montserrat 700) + "Raleigh" (Fraunces italic, copper). Footer credit: "A Generate Design studio".

Globals: Ivory #F6F0E7 · Paper #FFFCF7 · Blush #F1E2D3 · Line #E6D8C6 · Ink #1B1511 · Text #4F453C · Copper #A7764D · Copper dark #86592F · Gold #E3C4A3.
Fonts: Fraunces (headings, italic copper `<em>` accents), Montserrat (buttons, labels), Lato (body).

Effects (all buildable in Elementor plus small custom CSS/JS):
- Gradient mesh: 3 blurred, absolutely positioned circles with a slow CSS keyframe drift (container custom CSS).
- Clay cards: double box-shadow (soft drop + inner white highlight), radius 28px, hover translateY(-6px).
- Arch images: border-radius 999px 999px 28px 28px on an Image widget.
- Floating chips: Icon Box with the clay shadow and a 6s float keyframe.
- Fade-in-up on scroll: Elementor Motion Effects "Fade In Up" (or the .rv observer in main.js).
- Counters: Elementor Counter widget.
- Review slider: Testimonial Carousel (fade).
- FAQ: Accordion widget. Checklist with progress bar: small JS in main.js.
- Work filter: Elementor Pro Portfolio / Loop Grid with taxonomy filter.

Testimonials are kept word-for-word, so some still mention "Generate Design" by name.
