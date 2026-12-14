# Changelog

All notable changes across the **HA Dash Suite** (`Wall Taste`, `Phone Taste`, and `Phone Bauhaus`).

---

## Kids Gym Bento

### v1.0 (`?v=1`)
- **Added:** Pastel pink & lavender Liquid Glass Bento dashboard for Echo Show 8 with abstract gymnastics SVG background (ribbons, hoops, silhouettes, twinkling stars).
- **Added:** Left-column lighting controls (Ceiling, RGB Lamp swatches, Cupboard WLED effects, quick mood presets) and right-column Music Assistant studio with typo-tolerant fuzzy search and full library browser.

---

## Wall Taste

### v1.21 (`?v=21`)
- **Added:** Full-screen seasonal snowfall canvas overlay wired to `input_boolean.dashboard_snow` (zero CPU when off) plus a snowflake toggle pill in the header.

### v1.20 (`?v=20`)
- **Added:** Instant as-you-type fuzzy search across your Music Assistant library (typo-tolerant Levenshtein edit distance, word-prefix, and subsequence matching).
- **Improved:** Auto-debounced global provider search merges with local fuzzy results and automatically retries with the closest library match when a misspelling returns zero server hits.

### v1.19 (`?v=19`)
- **Improved:** Restyled the Music search bar into a Liquid Glass pill capsule with dual-edge specular catchlights, diagonal caustic sheen, spring-swell focus optics, and refractive glass action pills (0% idle CPU).

### v1.18 (`?v=18`)
- **Added:** Instant search result filter pills (`All · Songs · Artists · Albums · Playlists · Radio`) with live per-category counts and a one-tap `← Library` return button.

### v1.17 (`?v=17`)
- **Improved:** Upgraded the Music page player to a large centered hero album-art layout (`260px` / `34dvh`).
- **Added:** Global Music Assistant search bar (`music_assistant.search`) across tracks, albums, artists, playlists, and radio.
- **Added:** Full library browse tabs (`Playlists · Radio · Albums · Artists · Tracks`) with lazy loading.

### v1.16 (`?v=16`)
- **Added:** Brought the 6-column vertical mixing-console speaker faders onto the dedicated **Music** navigation page (`184px` faders, `56px` speaker join/leave buttons) above Playlists & Radio.

### v1.15 (`?v=15`)
- **Improved:** Reordered Living Room quick presets to `Off · Chilled · Bright`.
- **Added:** Smooth 1-second transition (`transition: 1`) on Living Room scenes and off action.

### v1.14 (`?v=14`)
- **Added:** Dedicated lightbulb icon toggle switch on every room light row.
- **Improved:** Brightness sliders now scale proportionally across each room card to fit cleanly without scrolling.

### v1.12 – v1.13 (`?v=12` → `?v=13`)
- **Improved:** Converted the 6 Home Music speaker volume controls from horizontal rows into a 6-column vertical mixing-console fader bank.
- **Improved:** Increased vertical speaker toggle buttons and fader tracks by 50% (`54px` buttons, `168px` faders) for wall-touch ergonomics.

### v1.10 – v1.11 (`?v=10` → `?v=11`)
- **Improved:** Doubled Home Music transport button height (`72px`) and enlarged player typography.
- **Added:** Inline Radio & Playlists quick-launch controls below the speaker bank.
- **Fixed:** Tapping any speaker tile reliably joins or removes it from the active Music Assistant group even when playback is paused or idle.

### v1.8 – v1.9 (`?v=8` → `?v=9`)
- **Improved:** Locked the Rooms view to 100% viewport height with zero vertical scrolling across 3 balanced columns.
- **Added:** Dynamic flex-weight card scaling so rooms with more lights receive proportionally taller cards.

### v1.7 (`?v=7`)
- **Improved:** Redesigned Overview Room cards into touch-friendly 2×3 tiles with full-width light toggle and target temperature stepper bars.
- **Added:** Enlarged 10-day forecast cards with live condition animations and subtle weather-driven color tints.

### v1.5 – v1.6 (`?v=5` → `?v=6`)
- **Added:** `Hello <Name>` header greeting driven by wall-tablet face detection with `localStorage` persistence and 24h HA history lookup.
- **Improved:** Locked Overview columns to strict `30% / 40% / 30%` widths with single-line greeting truncation.
- **Fixed:** Added throttled `pointerdown` screensaver postpone in `wall-taste.html` to preserve the 5-minute screensaver timeout.

### v1.4 (`?v=4`)
- **Improved:** Enlarged bottom navigation dock (`680px`, `64px` touch buttons).
- **Added:** 10-day daily forecast with tap-to-inspect detail sheet and locked Rainfall chart Y-axis to `0–100%`.
- **Added:** Standalone Kiosk Satellite Custom Page wrapper (`wall-taste.html`).

### v1.2 – v1.3 (`?v=2` → `?v=3`)
- **Added:** Dedicated Climate tab (`heating-glass` layout in Liquid Glass styling) and hourly + daily forecast split view.
- **Added:** Full-screen Music console with room grouping, Radio/Playlists switcher, and spinning `.gleam` rim animations on active cards.
- **Fixed:** Resolved React hooks-in-loop error on the Music tab and restored bottom dock visibility on the Camera view.

### v1.1
- **Added:** Initial `wall-taste` build porting the 3-column wall-tablet layout into the Liquid Glass design system with 9-tab Weather, RoomMind room tiles, Music Assistant, and live Camera feed.

---

## Phone Bauhaus

### v1.2 (`?v=2`)
- **Added:** Built `custom:phone-bauhaus-card` from the Bauhaus Bento design system wired to live Home Assistant entities (lights, locks, RoomMind climates, blinds, TV, Music Assistant).
- **Added:** Instant Light / Dark architectural theme toggle.
- **Fixed:** Bumped resource URL query string (`?v=2`) to bypass HA Companion app 31-day 404 cache.

---

## Phone Taste

### v2.5
- **Added:** Liquid Glass optics, spinning metallic rim gleams, breathing LEDs, flickering heating flame indicators, and live atmospheric weather card.
- **Improved:** Added hold-to-unlock safety gesture on the Front Door tile and live wattage badge in the header.
