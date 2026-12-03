# Hasr | Brick and Cement Takeoff

Brick and cement takeoff tool for architects, by Haroon Yasser. Built on Scaleline (MIT, Copyright (c) 2026 Will Whitmire). See LICENSE.

## Files
- `index.html` - the Coming soon page. This is what visitors see at /takeoff/ for now. Bilingual (follows the site's `lang`) and themed (follows the site's `theme`).
- `app.html` - the tool itself: sign-up gate, then the takeoff app.
- `fonts/`, `sw.js`, `manifest.webmanifest`, icons - assets used by the tool.

## How to launch (the switch)
Open `index.html`, find this line near the top:

    var HASR_LIVE = false;

Change `false` to `true`. From then on, anyone opening /takeoff/ is sent straight to `app.html`, the real tool. To close it again, set it back to `false`. Nothing else needs to change.

## Fonts
Self-hosted in `fonts/` (no external requests, works offline):
- IBM Plex Sans (Latin, variable 400-700) and IBM Plex Sans Arabic (Arabic, 400/500/600/700) - SIL Open Font License 1.1, (c) IBM.
- Ubuntu Sans Mono (Latin, variable 400-700) - Ubuntu Font Licence 1.0, (c) Canonical.

Files taken unmodified from Google Fonts. `fonts/fonts.css` holds the @font-face rules.
