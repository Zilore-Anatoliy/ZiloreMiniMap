<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="website/img/winter-banner-en-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="website/img/winter-banner-en-light.svg">
  <img alt="ZiloreMiniMap v0.0.18 — Happy New Year 2027!" src="website/img/winter-banner-en-dark.svg" width="100%">
</picture>

<img src="website/img/newyear-garland-2027.svg" alt="New Year 2027 Animated Garland" width="100%" height="26">

### 🎄 Happy New Year 2027! · ZiloreMiniMap v0.0.18 (Winter Edition)

<p>
  <a href="https://github.com/Zilore-Anatoliy/ZiloreMiniMap/releases/latest"><img src="website/img/badges/badge-version-v0.0.18.svg" alt="Version v0.0.18"></a>
  <img src="website/img/badges/badge-windows-x64.svg" alt="Windows 10/11 x64">
  <img src="website/img/badges/badge-9-languages.svg" alt="9 Languages">
  <img src="website/img/badges/badge-EAC--Safe.svg" alt="100% EAC-Safe">
  <a href="https://minimap.zilore.app/en/"><img src="website/img/badges/badge-website.svg" alt="minimap.zilore.app"></a>
</p>

<p>
  <a href="README.md"><strong>Русский README</strong></a> ·
  <a href="https://minimap.zilore.app/en/"><strong>Official Website</strong></a> ·
  <a href="https://minimap.zilore.app/squad/"><strong>Squad Portal /squad/</strong></a> ·
  <a href="https://minimap.zilore.app/en/guide/"><strong>User Guide</strong></a> ·
  <a href="https://github.com/Zilore-Anatoliy/ZiloreMiniMap/releases/latest"><strong>Download v0.0.18</strong></a>
</p>

</div>

---

# ZiloreMiniMap — Tactical Minimap, GPS Navigator & Squad Hub for SCUM

**ZiloreMiniMap** is a lightweight external **SCUM** tactical overlay for Windows 10/11 x64 featuring silky **144 Hz** rendering, offline island road routing, encrypted Discord & Telegram squad coordination, and 100% **Easy Anti-Cheat** safety (zero memory reading, zero DLL injection).

---

## What's New

<!-- RELEASE_NOTES_START -->
### ZiloreMiniMap v0.0.18 (Winter Edition · Post-Quantum · 2026-12-13)
- **Studio Female & Male Neural Voices (DSP v16):** recalibrated `ru_RU-irina-medium` and `ru_RU-dmitri-medium` to eliminate grain & formant wobble, paired with natural studio EQ and gentle de-essing.
- **Post-Quantum Squad Encryption (ML-KEM-768):** hybrid FIPS 203 `ML-KEM-768` + `AES-256` key exchange with live Command Center status and automatic legacy OS fallback.
- **100% 9-Language Interface (1,421 keys):** every dialog, sidebar, Squad Command Center, embedded `Alt+M` wizard, and voice assistant now supports all 9 languages with instant live switching.
- **RAM, SSD & Runtime Hardening:** 160-tile active map cache budget with 12 s post-close trim, 20–50x fewer `automatic.log` writes, hardened cryptographic integrity & session protection, and zero UI blocking calls.
- **Squad Command Center:** unified Windows 11 Fluent hub with live server status banner, 1-click **Reconnect**, smart 90 s backoff when unreachable, and clean `IP:port` probe parsing.
- **GDPR Zero-Telemetry Disclosure:** official GDPR Privacy Notice placed alongside the EULA in both the Windows installer and the app — zero data collected, strictly local logs.
<!-- RELEASE_NOTES_END -->

---

## Visual Highlights · v0.0.18

| 144 Hz, -95% SSD & Win11 Topmost | SCUM Watch, Vehicles & GPS |
| :---: | :---: |
| <img src="website/img/preview-v16-perf-topmost.svg" alt="v0.0.18 Performance and Topmost" width="440"> | <img src="website/img/preview-v16-routing-gps.svg" alt="v0.0.18 Watch Clock, Vehicles and GPS" width="440"> |
| **Embedded 3-Field Squad Wizard (`Alt+M`)** | **1-Click Death Clear & Selective Cleanup** |
| <img src="website/img/preview-v15-squad-wizard.svg" alt="3-Field Squad Wizard" width="440"> | <img src="website/img/preview-v15-death-cleanup.svg" alt="Death Marker Cleanup" width="440"> |

---

## Key Features

* **HUD Minimap & Independent `Alt+M` Full Map:** circular or square 60–144 Hz radar, GPU acceleration, speed-adaptive zoom, true Game-Only auto-hide, and Zero-UAC auto-launch.
* **Squad for Discord & Telegram ([minimap.zilore.app/squad/](https://minimap.zilore.app/squad/)):** 3-field quick wizard inside `Alt+M`, 60 FPS encrypted radar, `zilore://` deep-links, resilient `relay.zilore.app` sessions, and Direct **P2P / LAN**.
* **Offline Road Navigator & Voice Co-Pilot:** 3x route cache, up to 32 waypoints with `Ctrl+Z` undo, `ZLR-ROUTE` sharing, aviation mode, and offline neural voices (EN/RU).
* **SCUM Watch, `!info` Vehicles & 9 Languages:** drift-free 2-frame watch sync, independent vehicle edge arrows, climate, Zilore AI, 9 UI languages, and 4 Fluent themes (System, Dark, OLED, Light).

---

## Interface Screenshots

| HUD Minimap | Windows 11 Tray | Appearance & Themes |
| :---: | :---: | :---: |
| <img src="website/img/screenshots/01-hud-minimap.webp" alt="HUD Minimap" width="220"> | <img src="website/img/screenshots/02-tray-flyout.webp" alt="Tray Flyout" width="220"> | <img src="website/img/screenshots/07-settings-appearance.webp" alt="Appearance" width="260"> |

<details>
<summary><strong>📸 Show all 18 real interface &amp; settings screenshots (mobile-friendly)</strong></summary>
<br>

| GPS & Aviation | Transport Voice | Squad & Groups |
| :---: | :---: | :---: |
| <img src="website/img/screenshots/08-settings-gps.webp" alt="GPS" width="260"> | <img src="website/img/screenshots/11-settings-transport-voice.webp" alt="Transport Voice" width="260"> | <img src="website/img/screenshots/13-settings-squad-groups.webp" alt="Squad" width="260"> |
| **Onboarding Step 1** | **Onboarding Step 2** | **EAC-Safe Policy** |
| <img src="website/img/screenshots/03-onboarding-step1.webp" alt="Onboarding 1" width="260"> | <img src="website/img/screenshots/04-onboarding-step2.webp" alt="Onboarding 2" width="260"> | <img src="website/img/screenshots/05-eula-security.webp" alt="EULA" width="260"> |
| **General Settings** | **Neural TTS** | **Voice Packs** |
| <img src="website/img/screenshots/06-settings-general.webp" alt="General" width="260"> | <img src="website/img/screenshots/09-settings-audio-tts.webp" alt="TTS" width="260"> | <img src="website/img/screenshots/10-settings-audio-packs.webp" alt="Packs" width="260"> |
| **Hotkeys Studio** | **Squad Network** | **Cloud & Backup** |
| <img src="website/img/screenshots/12-settings-hotkeys.webp" alt="Hotkeys" width="260"> | <img src="website/img/screenshots/14-settings-squad-relay.webp" alt="Network" width="260"> | <img src="website/img/screenshots/15-settings-tools-cloud.webp" alt="Cloud" width="260"> |
| **Admin Tools** | **Diagnostics & Logs** | **Built-in User Guide** |
| <img src="website/img/screenshots/16-settings-tools-admin.webp" alt="Admin" width="260"> | <img src="website/img/screenshots/17-settings-logs-security.webp" alt="Logs" width="260"> | <img src="website/img/screenshots/18-settings-user-guide.webp" alt="Guide" width="260"> |

</details>

---

## Installation & Quick Start

1. Download **ZiloreMiniMap Setup** (registers 1-click `zilore://` deep-links) or **Portable ZIP** from [Releases](https://github.com/Zilore-Anatoliy/ZiloreMiniMap/releases/latest).
2. Set SCUM Video mode to **Windowed Fullscreen (Borderless)**.
3. We recommend binding *Copy Location* to **`F11`** in SCUM and in **ZiloreMiniMap → Settings → Hotkeys**.

<details>
<summary><strong>⌨️ Essential Hotkeys (click to expand)</strong></summary>
<br>

- `Alt+M` — independent SCUM full map · `F1` — 9-language Hotkeys Guide
- `Ctrl+F` — instant search for bunkers, POIs, and sectors
- `K` — distance & bearing ruler · `F` — aviation mode · `V` — voice navigator
- `Ctrl+Z` / `Ctrl+Y` — undo / redo route edits · `Alt+1…5` — zone layers

</details>

---

## Featured Partner Server · SCUM GRAND LIGHT (Project GRAND)

<p>
  <a href="https://minimap.zilore.app/en/grand/"><img src="website/img/partner-grand-logo.svg" alt="SCUM GRAND LIGHT" height="36"></a>
</p>

Original PvE SCUM server: **`195.18.27.162:7009`** · [Server Shop](https://wargm.ru/server/79269/shop) · [Partner Page](https://minimap.zilore.app/en/grand/).

---

## Support & Community

* 🌐 Website: [minimap.zilore.app/en/](https://minimap.zilore.app/en/) · Squad Portal: [minimap.zilore.app/squad/](https://minimap.zilore.app/squad/)
* 💬 Discord: [discord.gg/xbWXKahvS](https://discord.gg/xbWXKahvS) · ✉️ Support: `support@zilore.app`
* © 2026–2027 Zilore · Happy New Year 2027!
