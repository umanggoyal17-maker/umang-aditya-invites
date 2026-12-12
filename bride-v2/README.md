# Umang & Aditya — bride-v2

An independent, static redesign of the bride-side wedding invitation. No build,
framework, server, analytics, external fonts, or backend is required.

## Isolation

Every new file lives in `bride-v2/`. This version does not import the original
invitation's code or shared styles and does not write to its local-storage keys.
It registers no service worker. Artwork and music are independent, optimised copies of the
existing repository assets. The original root redirect, `bride/`,
`bride-wedding-day/`, and `nimantran-assets/` are unchanged.

## Improvements

- Original jade, ivory, mountain, marble, and Ganesh elements, with restrained gold.
- Custom vector U & A monogram and a locally hosted 1200 × 630 PNG social preview.
- Two self-hosted English font families; readable, high-contrast event details.
- A 5.2-second, keyboard-accessible Ganesh opening with skip and direct links.
  The intro is not shown on repeat visits, direct hash links, or reduced-motion
  preferences. If storage is blocked, the site still works but cannot remember
  a visit after closing the browser. No JavaScript means no intro or content gate.
- Full schedule, families, and directions in the initial HTML, even without JS.
- Accurate ceremony names, original timings in IST, and explicit unknown Mehndi
  timing. Laavan retains its original 9:15 PM data and its corrected poetic title.
- Optional music (off by default), lazy-loaded only when requested. A remembered
  music preference still requires a user gesture; rejected autoplay is handled.
- An all-day wedding-date calendar download with the exact evening schedule in
  its description, native sharing/copy fallback, and a date-aware countdown.
- Responsive desktop/mobile layouts, visible keyboard focus, reduced motion,
  print styles, and no text-hiding scroll animations.
- Personal Open Graph/Twitter metadata; no commercial Product/Offer schema.

## Source of truth and privacy

The event, venue, map, parent, and grandparent details come from the unchanged
`nimantran-assets/wedding.js` at original commit `3967a46`. All six bride-side
ceremonies are retained, with bride-first presentation and #UmangWedsAditya.
No contact numbers, new addresses, guest data, or invented ceremony times are
added. The existing residential address is retained as requested. This is a
public invitation: the address and directions remain public. The social preview
does not include residential or family details. There is no RSVP data collection.

## Local preview

From the repository root, run `python3 -m http.server 8000`, then visit
`http://localhost:8000/bride-v2/`. Preview the first visit in a private window;
reload to check that the opening does not repeat. `#schedule` and `#venues`
bypass the intro even for new visitors.

## Publishing

Commit only `bride-v2/` to the branch already used by GitHub Pages. If Pages
currently publishes `main` from the repository root, pushing that commit makes
the new folder available without changing any existing page or Pages settings.
The anticipated path is `/umang-aditya-invites/bride-v2/`; it is not a confirmed
publication until the Pages deployment and a fresh HTTP check succeed.

## Validation

The local browser suite passed 31 checks, including Chrome at 320, 360, 390,
430, 768, 1024, 1440, and 1920 CSS pixels; WebKit on desktop and an emulated
iPhone 13; an emulated Android touch viewport; all six ceremonies and family
details; source-preserving map targets; calendar download; opt-in music;
sharing fallback; intro skip, Escape, timeout, repeat visits and deep links;
disabled JavaScript; blocked storage; unavailable native dialogs; and countdown states before, on, and
after the wedding. Automated axe-core checks reported no WCAG 2.2 AA-tagged
violations on desktop, mobile, or the intro. Screenshots were visually reviewed.
This is browser automation, not testing on physical phones or inside WhatsApp.
The WhatsApp-compatible PNG and metadata are provided, but WhatsApp's preview
cache and actual in-app behaviour cannot be guaranteed by local browser tests.

## Assets

Artwork and `wedding-music.m4a` are copied from the original Himadri invitation
already present in this repository. The monogram and social-preview layout are
new. `social-preview.html` is the editable 1200 × 630 source; `assets/og-preview.png`
is its rasterised output for social clients that do not support SVG previews.
The two Latin webfonts are Cormorant Garamond and Manrope from Google Fonts,
distributed under the SIL Open Font License; their licenses are in `assets/`.
