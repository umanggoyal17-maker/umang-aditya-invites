# Umang & Aditya — bride-v2

An independent, static redesign of the bride-side wedding invitation. No build,
framework, server, invitation analytics, external fonts, or backend is required.
Background music is a free, licensed instrumental served from this folder.

## Isolation

Every new file lives in `bride-v2/`. This version does not import the original
invitation's code or shared styles and does not write to its local-storage keys.
It registers no service worker. All artwork, fonts and active audio are self-hosted.
The original root redirect, `bride/`,
`bride-wedding-day/`, and `nimantran-assets/` are unchanged.

## Improvements

- The approved Mountain Cameo card: ivory, jasmine, a symbolic couple, a snowy
  panorama and a fine gold frame, with the selected intertwined U/A lettering.
- The selected initials are extracted from the approved artwork and embedded
  in SVG containers; these are not newly drawn vector letterforms.
- A matching, locally hosted 1200 × 630 PNG social preview and touch icon.
- Self-hosted Cormorant Garamond and Manrope, with Great Vibes calligraphy for
  the bride/groom names. Parents' names and the date on the family page use a
  dedicated, genuine bold Manrope font rather than synthetic bold.
- The function labels in Meet us here use larger 22–27px Georgia bold serif
  lettering, distinct from the venue names and addresses. No extra font download
  is needed for this system-font treatment.
- A full-viewport, tap-anywhere 9.2-second opening: jade doors open in one marble gateway;
  the whole gateway disappears before the gold Ganesh drawing and statue appear;
  the blessing clears before the card reveal. Hard visibility boundaries prevent
  gateway/deity overlap. Skip, Escape, direct links and a replay control remain
  available. Only artwork is visible during the opening: no top toolbar, music
  icon, bottom hint or section links, and no reserved header/footer space.
  The gateway fills the viewport height without stretching; narrow screens crop
  its outside edges while keeping the central doors and initials visible. The
  blessing stays centred and fits within the screen. Desktop uses a wide
  mountain background. The final reveal aligns with the actual card underneath.
  Loading or drawing failures never block it. Browser address/navigation bars
  are browser UI, not part of this page and are not programmatically hidden.
  The full cover is one keyboard-accessible start button. Tapping background,
  artwork or the decorative lotus starts the opening. Escape skips; a Skip
  button is available to keyboard/screen-reader users and appears only when
  keyboard-focused. The small music button remains on the revealed invitation.
  The lotus appears on every normal visit and reload, including browser-history
  restores and the `#invitation` cover link. There is no remembered intro-seen
  flag; old stored flags are ignored. Direct section links still bypass it.
  Reduced-motion visitors see the static card, including on replay. Blocked
  storage does not prevent opening. No JavaScript means no intro or content gate.
- A continuous illustrated invitation: the reveal leads to an oversized wedding
  date and four-part live countdown, family blessings, all six ceremonies,
  directions and a matching closing. Mobile follows the approved preview;
  desktop uses a wider, centred keepsake layout.
- Full schedule, families, and directions in the initial HTML, even without JS.
- Larger panoramic day scenes lead compact, clearly separated event timelines,
  rather than shrinking each ceremony into a thumbnail. The garden, Haldi-to-
  Cocktail terrace and wedding mandap keep the jade/ivory/gold palette, with
  daylight, fairy-light and diya moods respectively.
  Two small birds occasionally cross the sky, never the text. Garden blossoms
  sway, Cocktail lights softly glow, wedding diyas flicker, and mountain mist
  drifts through the date/family/closing landscapes. Only one visible scene is
  animated at a time, with a bird pair plus one ambient treatment. Text never
  moves. A small pause/resume button inside each scene controls all scenery
  independently of music; its preference uses a bride-v2-only storage key.
  Motion pauses off-screen, during the opening and while the page is hidden.
  Reduced-motion, no-JavaScript and missing-observer visitors get still artwork;
  a blocked scenery script never hides invitation content. Printed art is still.
  Accessible 16/17/18 January tabs show one complete day at a time, reducing
  scrolling without changing the continuous invitation. Arrow keys, Home and
  End switch days; direct day/event links select the matching card. All days
  remain visible without JavaScript, when the tabs script fails, and in print.
  Small/short screens and enlarged text can still scroll naturally; no event
  content is clipped to force a fixed screen height.
- Mehndi is 16 January at 5:00 PM as requested. Laavan has no clock time:
  its poetic timing is Taaron Ki Chhaon Meh, on both the card and the calendar
  download. Other timings in IST remain unchanged.
  The party is titled Cocktail throughout, with matching drinks-bar artwork
  replacing the sitar/tabla illustration. No instruments appear in its panorama;
  earlier square artwork remains unused rather than being overwritten.
- Bombay Summer by Shane Ivers: a free CC BY 4.0 Indian instrumental with
  bansuri, sitar and tabla, chosen for the warm, gentle direction rather than
  as a recording or imitation of Saibo. The single local audio element starts
  directly inside the cover tap handler, loops through the reveal and scrolling,
  and has only a small on/off button. There are no player dialogs or embeds.
  Audio downloads only after a cover tap or explicit music-button gesture.
  A remembered off choice is respected, including during opening replays.
  Reduced-motion and direct-link visitors can use the music button.
  Loading/decoding failures do not block the opening or falsely indicate music
  is playing. Quiet mastering and short fades are baked into the audio file.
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
The Mehndi time and Laavan's poetic timing are the user-provided updates above;
other ceremony times remain unchanged. No contact numbers, new addresses or
guest data are added.
The existing residential address is retained as requested. This is a
public invitation: the address and directions remain public. The social preview
does not include residential or family details. There is no RSVP data collection.
There are no SoundCloud, YouTube or other third-party player connections.
Music is served from GitHub Pages itself. The soundtrack preference uses only
`umang-aditya:bride-v2:instrumental-music`, never the original invitations' keys.
Leaving the tab pauses audio; returning can resume the same user-started track.
The invitation never depends on successful audio playback.

## Local preview

From the repository root, run `python3 -m http.server 8000`, then visit
`http://localhost:8000/bride-v2/`. Open, skip or complete the invitation, then
reload or reopen the base URL: the full-screen cover must appear again and wait for a tap.
An old intro-seen flag must not suppress it. `#schedule` and `#venues` still
bypass the intro. Music never starts on page load; its remembered mute choice
is independent of whether the opening has been viewed.

## Publishing

Commit only `bride-v2/` to the branch already used by GitHub Pages. If Pages
currently publishes `main` from the repository root, pushing that commit makes
the new folder available without changing any existing page or Pages settings.
The anticipated path is `/umang-aditya-invites/bride-v2/`; it is not a confirmed
publication until the Pages deployment and a fresh HTTP check succeed.

## Validation

Validate responsive layouts at 320–1920 CSS pixels in Chrome and WebKit,
the cover/skip/replay keyboard flows, frame-by-frame gateway/blessing separation,
reduced motion, blocked storage, disabled JavaScript, calendar, maps,
sharing, countdown dates and automated accessibility checks. Browser emulation
is not testing on physical phones or inside WhatsApp. Social metadata is provided,
but WhatsApp's preview cache and actual in-app behaviour are not guaranteed.

Check that the date follows the reveal, every ceremony remains accessible through
the day tabs (and all six appear without JavaScript/in print), countdown expiry
never displays negative values, and no soundtrack is
requested without guest action. Check actual cover-tap audio progression,
scrolling, looping, pause/resume, remembered mute, rapid toggles and failed audio
requests. Automated browser checks cover mobile and
desktop, including gateway/blessing separation and WCAG AA checks.
Scenery checks also cover actual bird/wing movement inside the sky, motionless
event text, a single active scene, global pause/resume, remembered motion
preferences, independent audio, hidden/off-screen pausing, reduced motion,
print output, blocked scripts/storage and a missing scene image.

## Assets

`assets/mountain-cameo-art.webp` preserves the selected, original generated
Mountain Cameo concept; CSS crops its right-hand card without changing the design.
The jade/gold monograms preserve that exact approved lettering, with transparent
paper treatment. Opening artwork and Ganesh line data are independent optimised
copies assembled in the approved ceremonial preview. The illustrations under
`assets/inside/` are the approved original Mountain Cameo ceremony scenes,
matching landscape and selected initials. `assets/inside/cocktail-party.webp`
is a matching replacement scene with a cocktail bar, glasses and a shaker,
without musical instruments. The newer `mehndi-garden-wide.webp`,
`haldi-cocktail-wide.webp` and `wedding-glow-wide.webp` are independent panoramic
variations of the approved artwork, used in the day cards. `snow-blossom-spray.webp`,
`living-diya-bowl.webp` and `living-diya-flame.webp` are separate resized copies
of the original invitation's decorative assets; the originals are not changed
or imported at runtime. Bird silhouettes are lightweight decorative SVGs.
Exact panorama prompts and source details are in `assets/inside/LIVING-SCENES.md`.
Earlier `shankh.m4a` and
`wedding-music.m4a` copies remain unused. There are no cousin-card assets.
`social-preview.html` is the editable 1200 × 630 source;
`assets/mountain-cameo-og.png` is its rasterised output for social clients.
The Latin webfonts are Cormorant Garamond, Manrope and Great Vibes from Google Fonts,
distributed under the SIL Open Font License; their licenses are in `assets/`.

## Music source

Music: Bombay Summer by Shane Ivers — https://www.silvermansound.com

- Source: https://www.silvermansound.com/free-music/bombay-summer
- License: https://creativecommons.org/licenses/by/4.0/
- Attribution, provenance and audio edits: `assets/music/MUSIC-CREDIT.md`.
- The credit, source and license links remain in the invitation footer.
- No purchase, account, subscription or payment is used. This is not Saibo.
- Do not replace it with a commercial recording without the relevant permission.
