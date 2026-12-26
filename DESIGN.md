---
name: Clyde Que
description: A portfolio built from the two materials of its mark, dots and arcs.
colors:
  orange: "#ff9c30"
  cyan: "#04dff8"
  magenta: "#ff1ffd"
  violet: "#a208ff"
  ink: "#16121d"
  ink-2: "#57525f"
  ink-3: "#6e6878"
  line: "#e4e1e8"
  soft: "#f5f3f7"
  white: "#ffffff"
typography:
  display: { fontFamily: "Gabarito, Arial, sans-serif", fontSize: "clamp(3.25rem, 1.3rem + 6.6vw, 6rem)", fontWeight: 800, lineHeight: 0.94, letterSpacing: "-0.035em" }
  headline: { fontFamily: "Gabarito, Arial, sans-serif", fontSize: "clamp(2rem, 1.35rem + 2.6vw, 3.25rem)", fontWeight: 700, lineHeight: 1.06, letterSpacing: "-0.026em" }
  title: { fontFamily: "Gabarito, Arial, sans-serif", fontSize: "clamp(1.375rem, 1.2rem + 0.7vw, 1.75rem)", fontWeight: 700, lineHeight: 1.16, letterSpacing: "-0.016em" }
  body: { fontFamily: "Gabarito, Arial, sans-serif", fontSize: "1.0625rem", fontWeight: 400, lineHeight: 1.6 }
rounded:
  media: "14px"
  tile: "clamp(22px, 2.4vw, 32px)"
  pill: "99px"
spacing:
  gap: "clamp(14px, 1.5vw, 20px)"
  gutter: "clamp(20px, 4.6vw, 64px)"
components:
  button-solid: { backgroundColor: "{colors.ink}", textColor: "{colors.white}", rounded: "{rounded.pill}", height: "52px", padding: "0 1.5em" }
  button-plain: { backgroundColor: "{colors.white}", textColor: "{colors.ink}", rounded: "{rounded.pill}", height: "52px", padding: "0 1.5em" }
  choice: { backgroundColor: "{colors.soft}", textColor: "{colors.ink}", rounded: "{rounded.pill}", height: "46px" }
  choice-pressed: { backgroundColor: "{colors.ink}", textColor: "{colors.white}" }
---

# Design System: Clyde Que

The values live in `src/styles/tokens.css`. This file says how to use them.

## Overview

**Creative North Star: "Dots and arcs"**

Clyde's mark is made of thick arcs, and his outline is filled with sparkling dots. The site uses those two
materials and nothing else, so the projects can bring their own colour. The page around them is
plain: white, violet-black ink, one typeface.

- Dots carry people and activity: the opening figure, the GitHub year.
- Arcs carry structure: the mark, the career path, the ring behind the About photo.
- A project always appears in its client's colours, with its real screenshots.

## Colors

- **Orange**: the ground of the Home opening and the menu. The only full-screen brand colour.
- **Cyan, magenta, violet**: only as pieces of the mark, stops on the career path, or award dots.
- **Ink** is text and the solid button. **Ink 2** is supporting text. **Ink 3** is small notes.
- **Soft** is the footer and unpressed choices. **Line** separates rows.

**The Client Colour Rule.** Tiles, panels and case-study headers take `ground` and `ink` from
`src/data/projectLooks.js`. The pair must reach 4.5:1. A test checks it.

## Typography

One family, Gabarito, because its letters are cut flat like the arcs. Weight and size make the
hierarchy: 800 for page titles, 700 for headings, 600 for labels and emphasis, 400 for text. Lines of
text stay under 66 characters. No capitals-only labels, no small line above a heading, no monospace.

## Layout

- One column up to 1240px, with the gutter on both sides.
- Project tiles fill rows of two and three on a 12-column grid (`tileSpans`), two columns under
  1060px and one under 700px.
- The main navigation becomes a Menu button under 1100px.
- The Home opening stands text and portrait side by side in landscape, and stacks them in portrait.

## Elevation & Depth

Only things that can be pressed, and screenshots, cast a shadow. A button has a lit top edge, a
thicker bottom edge and a soft shadow, and it sinks 2px when pressed. Screenshots are slabs standing
in space with real perspective. Text and sections stay flat.

## Shapes

Buttons and choices are pills. Tiles have large round corners, screenshots small ones. Icons are flat-cut
strokes on a 24px grid.

## Components

- **Buttons**: `solid` for the main action, `plain` for the others. Links that navigate are `<a>`.
  Every target is at least 44px.
- **Choices**: the project filter and the activity years. Pressed is white text on ink.
- **Project tile and panel**: the whole surface opens the project. The screenshot leans toward the pointer.
- **Opening figure**: Clyde's outline in 20,000 white sparkles. No face, no depth and no movement of its
  own (Clyde, 2026-12-27). The sparkles part around the pointer, a click sends a ripple, and scrolling
  sends them into the mark. Clyde asked to keep the hover (2026-12-26).
- **Solid mark**: in the footer of every page. It turns with the scroll and comes apart on click.

**The One Motion Rule.** Each material moves in its own way: dots travel, screenshots stand up, the
career path draws, tiles rearrange, the mark turns. Nothing fades in just because it was scrolled to.
Interface feedback stays under 300ms. Everything is added under `MOTION` from `src/app/motion.js`, so
a visitor who asks for less motion gets the finished page.

## Do's and Don'ts

- **Do** show content without waiting for an animation.
- **Do** add a look in `projectLooks.js` for every new project.
- **Don't** put a hover effect on anything that is not clickable. The opening figure is the one exception.
- **Don't** draw Clyde's face in dots, and don't turn or sway the figure.
- **Don't** use gradients, glass, card outlines, badges or decorative icons.
- **Don't** tint, grey out or fake a screenshot. If there is none, say so.
