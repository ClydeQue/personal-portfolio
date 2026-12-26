# Product

<!-- impeccable:product-schema 1 -->

Facts come from this repository, `VOICE.md` and Clyde's requests. Lines marked
(inferred) were not confirmed by Clyde.

## Platform

web

## Users

- Recruiters and engineering leads deciding whether to interview Clyde. (inferred)
- Owners of small businesses and university offices who need a system built. (inferred)
- Both arrive from a link, often on a phone, and give the page a minute or less. (inferred)

## Product Purpose

The personal portfolio of Kenneth Clyde Que at https://www.kcque.dev. It shows who he is,
what he has built, for whom, and how to reach him. It works when a visitor can name one
project and his role in it after a short visit.

## Positioning

Working systems for real organizations: solar sales and inventory, court booking, camera
rental, a receipt photobooth, university queues and cafeteria records.

## Operating Context

- Two saved views: Personal (dark, particle figure) and Professional (light, photo, Home as a resume).
- A sidebar on every page. Under 1024px it becomes a bar with a Menu button.
- 13 projects, 4 roles, 2 writing notes, 4 collection resources, one resume PDF.
- GitHub activity is a committed snapshot refreshed by a scheduled workflow.

## Capabilities and Constraints

- React 19 and Vite SPA on Vercel. A merge into `main` deploys.
- Private systems have no public screenshots. Say so, never fake one.
- `ims` links to the client's page only, never to the system.
- Home location stays off the site.

## Brand Commitments

- The mark: one orange arc, one cyan arc, one magenta arc, violet where the last two overlap.
- Personal shows the original particle figure: loose particles with depth, no face, still until someone
  hovers or taps. Professional shows his regular photo (Clyde, 2026-12-27).
- A sidebar instead of a top navigation, after https://bryllim.com/resources but not a copy
  (Clyde, 2026-12-27).
- GSAP scroll motion, parallax and minimal 3D (Clyde, 2026-12-26).
- First-person voice from `VOICE.md`. Bold emphasis stays selective.
- Buttons must look and feel like buttons. No hover effect on anything that is not clickable.

## Evidence on Hand

- Screenshots and logos in `public/images`, portrait `public/images/profme.webp`.
- Employment certificate and resume in `public/portfolio`.
- No testimonials, client metrics or adoption numbers. Do not invent them.

## Product Principles

1. The work leads. The interface stays out of its way.
2. Every page answers one question first.
3. Motion explains where something came from or went. Otherwise it does not move.
4. Nothing is claimed that the repository cannot back.

## Accessibility & Inclusion

WCAG 2.2 AA: keyboard, visible focus, 4.5:1 text, 44px targets, reduced motion, 200% zoom.
