# HA Dash Suite

Zero-build, standalone Home Assistant custom dashboards for wall tablets and phones — with live interactive GitHub Pages demos, version matrix, and full changelog.

## Dashboards Included

| Dashboard | Version | Custom Element | Target Device | Deployment |
| :--- | :--- | :--- | :--- | :--- |
| **Wall Taste** | `v1.21` | `custom:wall-taste-card` | Wall Tablet (16:10 / 1280×800) | Kiosk Satellite Custom Page + Lovelace |
| **Kids Gym Bento** | `v1.0` | `custom:maya-gym-card` | Echo Show 8 (1280×800) | Kiosk Satellite Custom Page + Lovelace |
| **Phone Taste** | `v2.5` | `custom:phone-taste-card` | Mobile Portrait (390×844) | Lovelace Panel View |
| **Phone Bauhaus** | `v1.2` | `custom:phone-bauhaus-card` | Mobile Portrait (390×844) | Lovelace Panel View |

## Live Demos (GitHub Pages)

Once GitHub Pages is enabled on this repository, open `index.html` for the full interactive showcase or launch individual demos directly:

- **Showcase & Changelog:** `./index.html`
- **Wall Taste (Tablet):** `./demos/wall-taste.html`
- **Kids Gym Bento (Echo Show 8):** `./demos/maya-gym.html`
- **Phone Taste (Mobile Liquid Glass):** `./demos/phone-taste.html`
- **Phone Bauhaus (Mobile Bauhaus Bento):** `./demos/phone-bauhaus.html`

All live demos run 100% client-side with an anonymized mock Home Assistant object (`states`, `callService`, `callWS`) and contain zero private IPs, tokens, or personal data.

## Highlights

- **Zero build step:** Every card is a single ES module loading React 18 directly from `esm.sh`.
- **Dual Lovelace + Kiosk Satellite architecture:** Import the same `*-card.js` inside a Lovelace panel view or a lightweight Kiosk Satellite Custom Page (`local/<name>.html` using `localStorage.hassTokens` + `/api/websocket`).
- **Wall Taste (`v1.15`):**
  - 30% / 40% / 30% 3-column layout with face-aware greeting (`Hello <Name>`)
  - 9-tab Weather module with hourly + clickable 10-day animated/tinted forecast cards and 0–100% Rainfall chart
  - Home Music console with double-height transport buttons, Radio/Playlists quick launch, and 6 vertical mixing-console speaker volume faders with one-tap group join/unjoin
  - Zero-scroll proportional Rooms grid with bulb toggle switches, full-width sliders, and 1-second Living Room scene transitions (`Off · Chilled · Bright`)
  - Dedicated Climate (RoomMind), full-screen Music, and live Camera views
- **Phone Taste (`v2.5`):** Liquid Glass optics, spinning metallic rim gleams, hold-to-unlock Front Door, and one-handed controls.
- **Phone Bauhaus (`v1.2`):** High-contrast architectural 6-column Bento grid with instant Light/Dark mode toggle.

## Quick Setup in Home Assistant

1. Copy the desired `*-card.js` file into `/config/www/`.
2. Add it under **Settings → Dashboards → Resources** as a **JavaScript Module**:
   ```yaml
   url: /local/wall-taste-card.js?v=15
   type: module
   ```
3. Add a Panel-mode Lovelace view:
   ```yaml
   views:
     - title: Wall Taste
       path: home
       type: panel
       cards:
         - type: custom:wall-taste-card
   ```
4. *(Optional — Kiosk Satellite)* Copy `wall-taste.html` into `/config/www/` and set Kiosk Satellite's default dashboard to `local/wall-taste.html`.

> **Cache Tip:** Home Assistant serves `/local/*` with a 31-day `Cache-Control` header. Always increment `?v=N` when updating a card JS file.

## Changelog

See [CHANGELOG.md](./CHANGELOG.md) or the interactive filterable changelog in [index.html](./index.html).
