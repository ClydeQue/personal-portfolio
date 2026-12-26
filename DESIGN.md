---
name: Clyde Que
description: A portfolio with a light switch, built from the dots and arcs of its mark.
colors:
  orange: "#ff9c30"
  cyan: "#04dff8"
  magenta: "#ff1ffd"
  violet: "#a208ff"
  ground: "#ffffff"
  ink: "#16121d"
  ink-2: "#57525f"
  ink-3: "#6e6878"
  line: "#e4e1e8"
  soft: "#f5f3f7"
  ground-dark: "#0f0c14"
  ink-dark: "#f6f4f9"
  ink-2-dark: "#b9b2c5"
  ink-3-dark: "#958da4"
  line-dark: "#2c2735"
  soft-dark: "#1b1723"
typography:
  display: { fontFamily: "Gabarito, Arial, sans-serif", fontSize: "clamp(3rem, 1.9rem + 3.4vw, 5rem)", fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.03em" }
  page-title: { fontFamily: "Gabarito, Arial, sans-serif", fontSize: "clamp(2.375rem, 1.9rem + 1.7vw, 3.25rem)", fontWeight: 800, lineHeight: 1.02, letterSpacing: "-0.03em" }
  headline: { fontFamily: "Gabarito, Arial, sans-serif", fontSize: "clamp(1.625rem, 1.45rem + 0.75vw, 2rem)", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.022em" }
  title: { fontFamily: "Gabarito, Arial, sans-serif", fontSize: "clamp(1.1875rem, 1.1rem + 0.4vw, 1.375rem)", fontWeight: 700, lineHeight: 1.2, letterSpacing: "-0.012em" }
  body: { fontFamily: "Gabarito, Arial, sans-serif", fontSize: "1.0625rem", fontWeight: 400, lineHeight: 1.6 }
rounded:
  media: "12px"
  tile: "clamp(20px, 1.9vw, 26px)"
  pill: "99px"
spacing:
  gap: "clamp(14px, 1.4vw, 18px)"
  gutter: "clamp(20px, 4.6vw, 48px)"
  sidebar: "224px"
components:
  button-solid: { backgroundColor: "{colors.ink}", textColor: "{colors.ground}", rounded: "{rounded.pill}", height: "46px", padding: "0 1.35em" }
  button-plain: { backgroundColor: "{colors.ground}", textColor: "{colors.ink}", rounded: "{rounded.pill}", height: "46px", padding: "0 1.35em" }
  choice: { backgroundColor: "{colors.soft}", textColor: "{colors.ink}", rounded: "{rounded.pill}", height: "44px" }
  choice-pressed: { backgroundColor: "{colors.ink}", textColor: "{colors.ground}" }
---

# Design System: Clyde Que

The values live in `src/styles/tokens.css`. This file says how to use them.

## Overview

**Creative North Star: "The light switch"**

The site is one room. Personal is the room with the lights off: a violet-black page, and Clyde as loose
particles. Professional is the same room with the lights on: a white page, and his photo on the same spot.
The switch sits in the sidebar, so any page can be seen either way.

- Dots carry people, place and activity: the figure, the sidebar marker, the GitHub year.
- Arcs carry structure: the mark, the career path, the cut corner of the photo.
- A project always appears in its client's colours, with its real screenshots.

Clyde's reference for the layout is https://bryllim.com/resources: a sidebar, one calm column, short rows.
He asked for something similar, not a copy, so its icons, monospace labels, section numbers and counters
stay out.

## Colors

- Both grounds use the same token names. Write `var(--ground)` and `var(--ink)`, never a fixed colour.
- **Ink** is text and the solid button. **Ink 2** is supporting text. **Ink 3** is small notes.
- **Soft** is the contact panel and unpressed choices. **Line** separates rows.
- **Orange, cyan, magenta, violet**: only as the mark, the sidebar marker, stops on the career path, award
  dots and row dots. Never as a ground.
- `--black` and `--white` are for the few things that keep their colour in both lights.

**The Both Lights Rule.** Every change is looked at in both views. A test checks that text reaches 4.5:1 on
both grounds.

**The Client Colour Rule.** Tiles, panels and case-study headers take `ground` and `ink` from
`src/data/projectLooks.js`. The pair must reach 4.5:1. A test checks it.

## Typography

One family, Gabarito, because its letters are cut flat like the arcs. Weight and size make the
hierarchy: 800 for page titles, 700 for headings, 600 for labels and emphasis, 400 for text. Lines of
text stay under 66 characters. No capitals-only labels, no small line above a heading, no monospace.

## Layout

- A block of up to 1200px: a 224px sidebar that stays, and one column for the page.
- Under 1024px the sidebar becomes a bar with a Menu button. The menu holds the same links and the switch.
- Home opens with the text at left and the stage at right. The stage runs to the top and right edge of the
  window. Under 700px it stands above the text.
- Project tiles stand in two columns. An odd number opens with a wide tile, so none is left alone.

## Elevation & Depth

Only things that can be pressed, and screenshots, cast a shadow. A button has a lit top edge, a
thicker bottom edge and a soft shadow, and it sinks 2px when pressed. Screenshots are slabs standing
in space with real perspective. Text and sections stay flat.

## Shapes

Buttons and choices are pills. Tiles have large round corners, screenshots small ones. The photo has one
corner cut by a big arc. Icons are flat-cut strokes on a 24px grid.

## Components

- **Sidebar**: mark, six links, the light switch, Email me, and three quiet links. Every link has a small
  dot. The marker is a big dot in a colour of the mark, and it rolls to the page you open like a drop.
- **Light switch**: Personal and Professional. The light page grows out of the pressed button as a circle,
  or shrinks back into it. A new choice always lands on Home.
- **Particle figure**: a head and shoulders in 22,000 loose particles with depth and no face. It lines up
  with the photo (`standIn`). Hovering turns it a little and spreads the particles, a click sends a ripple,
  and otherwise it is still.
- **Buttons**: `solid` for the main action, `plain` for the others. Links that navigate are `<a>`.
  Buttons are 46px high, every other target at least 24px, and 44px in the phone menu.
- **Choices**: the project filter and the activity years. Pressed is the ground colour on ink.
- **Project tile and panel**: the whole surface opens the project. The screenshot leans toward the pointer.
- **Entries**: rows for writing, resources and the projects on the resume. A dot rolls in beside the row
  you point at.
- **Solid mark**: in the contact panel of every page. It turns with the scroll and comes apart on click.

**The One Motion Rule.** Each material moves in its own way: the light grows, the marker rolls, particles
part, screenshots stand up, the career path draws, tiles rearrange, the mark turns. Nothing fades in just
because it was scrolled to. Everything is added under `MOTION` from `src/app/motion.js`, so a visitor who
asks for less motion gets the finished page.

## Do's and Don'ts

- **Do** show content without waiting for an animation.
- **Do** add a look in `projectLooks.js` for every new project.
- **Don't** let the figure fly in, turn or sway by itself, and don't draw Clyde's face in particles.
- **Don't** put a hover effect on anything that is not clickable. The particle figure is the one exception.
- **Don't** use gradients, glass, card outlines, badges or decorative icons.
- **Don't** tint, grey out or fake a screenshot. If there is none, say so.
