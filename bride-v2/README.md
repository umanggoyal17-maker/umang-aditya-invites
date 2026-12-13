# Umang & Aditya — bride-v2

An independent, static redesign of the bride-side wedding invitation. No build,
framework, server, invitation analytics, external fonts, or backend is required.
Optional music streams through SoundCloud after a guest chooses to play it.

## Isolation

Every new file lives in `bride-v2/`. This version does not import the original
invitation's code or shared styles and does not write to its local-storage keys.
It registers no service worker. All artwork is self-hosted.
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
- A continuous illustrated invitation: the reveal leads to an oversized wedding
  date and four-part live countdown, family blessings, all six ceremonies,
  directions and a matching closing. Mobile follows the approved preview;
  desktop uses a wider, centred keepsake layout.
- Full schedule, families, and directions in the initial HTML, even without JS.
- Accurate ceremony names, original timings in IST, and explicit unknown Mehndi
  timing. Laavan retains its original 9:15 PM data and its corrected poetic title.
- Optional Saibo piano instrumental by Parth Bhavsar (thepianoguy05), through
  the creator's public SoundCloud embed. Guests can start/pause it from the
  cover or header; the full native player opens in a separate music panel,
  with attribution and a source link at the end of the invitation. On browsers
  that require a direct gesture, tap Play inside SoundCloud, then Continue
  invitation; the same player keeps running without being moved or reloaded.
  No third-party player requests occur before a guest chooses to play. Music
  does not start automatically, and playback status follows actual progress.
- An all-day wedding-date calendar download with the exact evening schedule in
  its description, native sharing/copy fallback, and a date-aware countdown to
  18 January 2027 at 7:00 PM IST. It refreshes each second while the page is
  visible and resumes after returning from another tab or browser history.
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
Choosing music connects to SoundCloud, whose own privacy and cookie practices
apply. The recording is not downloaded, copied into this repository, extracted,
edited or synchronized to the opening. Playback can vary by network/browser or
if the creator later changes availability. The invitation never depends on it.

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
reduced motion, blocked storage, disabled JavaScript, calendar, maps,
sharing, countdown dates and automated accessibility checks. Browser emulation
is not testing on physical phones or inside WhatsApp. Social metadata is provided,
but WhatsApp's preview cache and actual in-app behaviour are not guaranteed.

Check that the date follows the reveal, every ceremony remains visible without
tabs, countdown expiry never displays negative values, and no soundtrack is
requested without guest action. Check actual music progression, pause/resume,
loading cancellation and provider failures. Automated browser checks cover mobile and
desktop, including gateway/blessing separation and WCAG AA checks.

## Assets

`assets/mountain-cameo-art.webp` preserves the selected, original generated
Mountain Cameo concept; CSS crops its right-hand card without changing the design.
The jade/gold monograms preserve that exact approved lettering, with transparent
paper treatment. Opening artwork and Ganesh line data are independent optimised
copies assembled in the approved ceremonial preview. The illustrations under
`assets/inside/` are the approved original Mountain Cameo ceremony scenes,
matching landscape and selected initials. Earlier `shankh.m4a` and
`wedding-music.m4a` copies remain unused. There are no cousin-card assets.
`social-preview.html` is the editable 1200 × 630 source;
`assets/mountain-cameo-og.png` is its rasterised output for social clients.
The two Latin webfonts are Cormorant Garamond and Manrope from Google Fonts,
distributed under the SIL Open Font License; their licenses are in `assets/`.

## Music source

Saibo — Instrumental Version by Parth Bhavsar | thepianoguy05:
https://soundcloud.com/user-190451302/saibo-instrumental-version
SoundCloud track ID: `1126253347`; published 17 September 2021; approximately
3 minutes 16 seconds. The creator enables embedding for all. The recording is
all-rights-reserved, not Creative Commons and not licensed for rehosting.
Use only its normal, branded SoundCloud embed; do not download or substitute
a direct media URL. This piano interpretation differs from Naveen Kumar's
YouTube recording. Native controls, artist attribution and the source link
remain available. No login, subscription, API credentials or download is used.
