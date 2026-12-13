# Umang & Aditya — bride-v2

An independent, static redesign of the bride-side wedding invitation. No build,
framework, server, analytics, external fonts, or backend is required.

## Isolation

Every new file lives in `bride-v2/`. This version does not import the original
invitation's code or shared styles and does not write to its local-storage keys.
It registers no service worker. All artwork and music are self-hosted copies.
The original root redirect, `bride/`,
`bride-wedding-day/`, and `nimantran-assets/` are unchanged.

## Improvements

- The approved Mountain Cameo card: ivory, jasmine, a symbolic couple, a snowy
  panorama and a fine gold frame, with the selected intertwined U/A lettering.
- The selected initials are extracted from the approved artwork and embedded
  in SVG containers; these are not newly drawn vector letterforms.
- A matching, locally hosted 1200 × 630 PNG social preview and touch icon.
- Two self-hosted English font families; readable, high-contrast event details.
- A lotus-triggered 9.2-second opening: jade doors open in one marble gateway;
  the whole gateway disappears before the gold Ganesh drawing and statue appear;
  the blessing clears before the card reveal. Hard visibility boundaries prevent
  gateway/deity overlap. Skip, Escape, direct links and a replay control remain
  available. Loading or drawing failures never block the invitation.
  The intro is not shown on repeat visits, direct hash links, or reduced-motion
  preferences. Reduced-motion visitors see the static card, including on replay.
  If storage is blocked, the site still works but cannot remember
  a visit after closing the browser. No JavaScript means no intro or content gate.
- Full schedule, families, and directions in the initial HTML, even without JS.
- Accurate ceremony names, original timings in IST, and explicit unknown Mehndi
  timing. Laavan retains its original 9:15 PM data and its corrected poetic title.
- Optional music (off by default), lazy-loaded only when requested. A remembered
  music preference still requires a user gesture; rejected autoplay is handled.
  The optional opening shankh plays only after a user gesture with music enabled.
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

Validate responsive layouts at 320–1920 CSS pixels in Chrome and WebKit,
the lotus/skip/replay keyboard flows, frame-by-frame gateway/blessing separation,
reduced motion, blocked storage, disabled JavaScript, calendar, maps, music,
sharing, countdown dates and automated accessibility checks. Browser emulation
is not testing on physical phones or inside WhatsApp. Social metadata is provided,
but WhatsApp's preview cache and actual in-app behaviour are not guaranteed.

The local suite passed 37 checks for this redesign, including zero simultaneous
gateway/blessing frames across 486 samples and zero automated WCAG AA violations
on the desktop, mobile and opening views. Screenshots were visually reviewed.

## Assets

`assets/mountain-cameo-art.webp` preserves the selected, original generated
Mountain Cameo concept; CSS crops its right-hand card without changing the design.
The jade/gold monograms preserve that exact approved lettering, with transparent
paper treatment. Opening artwork, Ganesh line data, shankh and `wedding-music.m4a`
are independent optimised copies of the invitation's existing artwork/audio,
as assembled in the approved ceremonial preview. There are no cousin-card assets.
`social-preview.html` is the editable 1200 × 630 source;
`assets/mountain-cameo-og.png` is its rasterised output for social clients.
The two Latin webfonts are Cormorant Garamond and Manrope from Google Fonts,
distributed under the SIL Open Font License; their licenses are in `assets/`.
