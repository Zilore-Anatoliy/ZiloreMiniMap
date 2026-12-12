<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="website/img/winter-banner-en-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="website/img/winter-banner-en-light.svg">
    <img alt="ZiloreMiniMap v0.0.13 Winter Edition" src="website/img/winter-banner-en-dark.svg" width="100%">
  </picture>
</p>

# ZiloreMiniMap — Tactical Minimap, GPS Navigator & Squad Hub for SCUM

[![Version](https://img.shields.io/badge/version-v0.0.13-0ea5e9?style=flat-square)](https://github.com/Zilore-Anatoliy/ZiloreMiniMap/releases)
[![Platform](https://img.shields.io/badge/Windows-10%20%2F%2011%20x64-10b981?style=flat-square)](https://minimap.zilore.app/en/)
[![Languages](https://img.shields.io/badge/languages-9%20languages%20·%201125%20keys-f59e0b?style=flat-square)](https://minimap.zilore.app/en/)
[![Relay](https://img.shields.io/badge/Aegis%20Relay-v16.7-6366f1?style=flat-square)](infra/relay/README.md)
[![Security](https://img.shields.io/badge/Enterprise%20Gates-136%20PASS-22c55e?style=flat-square)](https://minimap.zilore.app/en/#security)
[![Website](https://img.shields.io/badge/website-minimap.zilore.app-3b82f6?style=flat-square)](https://minimap.zilore.app/en/)

> 🎄 **Happy New Year 2027!** · [Русский](README.md) | **English** | [Official Website](https://minimap.zilore.app/en/) | [User Guide](https://minimap.zilore.app/en/guide/) | [Squad Invite Portal (/squad/)](https://minimap.zilore.app/squad/) | [Discord Community](https://discord.gg/xbWXKahvS)

**ZiloreMiniMap** is an external tactical minimap, full-island interactive map, voice GPS navigator, and encrypted squad coordination companion for **SCUM**. It runs cleanly on top of the game without modifying game files or reading game memory.

---

## Key Features

- **Minimap & Full Tactical Map (`M`)** — circular or square minimap with heading-up rotation, smooth zoom, smart map labels, custom zones, quick waypoints (`Insert`), and movement history trail.
- **Road & Direct Navigation** — automatic route calculation tailored to your travel mode (on foot, car, motorcycle, bicycle, boat, or aircraft), automatic rerouting, and custom danger-zone avoidance.
- **Island POIs & Personal Vehicles** — instant filters for bunkers, traders, landmarks, and water sources, respawn timers, and automatic personal vehicle tracking via `!info`.
- **Game Clock, Weather & Wind** — wristwatch-calibrated in-game clock, day/night tracking, weather forecast, and wind indicator.
- **Squad & Private Groups** — encrypted sharing of live positions, tactical pings, waypoints, and shared squad routes via private groups or direct P2P/LAN connections.
- **Voice Assistant & Navigation (`F4`, `V`)** — natural turn-by-turn voice prompts, zone alerts, and an interactive SCUM voice assistant.
- **Modern UI & 9 Languages** — Light, Dark, OLED, and Windows System themes, crisp scaling from 1366×768 laptops to 4K displays, and 9 interface languages (`EN`, `RU`, `DE`, `ES`, `FR`, `IT`, `JA`, `KO`, `ZH`).

---

## Interface Screenshots

Actual **ZiloreMiniMap v0.0.13** screenshots (Windows 11 Fluent UI, 9 languages). Click any image to view full resolution:

<table>
  <tr>
    <td align="center" width="50%"><a href="website/img/screenshots/01-hud-minimap.webp"><img src="website/img/screenshots/01-hud-minimap.webp" alt="Circular HUD Minimap Overlay" width="420"/></a><br/><sub><b>Circular HUD Minimap Overlay</b> · HUD 60–144+ Hz</sub></td>
    <td align="center" width="50%"><a href="website/img/screenshots/02-tray-flyout.webp"><img src="website/img/screenshots/02-tray-flyout.webp" alt="Fluent System Tray Flyout" width="420"/></a><br/><sub><b>Fluent System Tray Flyout</b> · Windows 11 Tray</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><a href="website/img/screenshots/07-settings-appearance.webp"><img src="website/img/screenshots/07-settings-appearance.webp" alt="Appearance, Themes & Live HUD Preview" width="420"/></a><br/><sub><b>Appearance, Themes & Live HUD Preview</b> · Settings · 2/10</sub></td>
    <td align="center" width="50%"><a href="website/img/screenshots/08-settings-gps.webp"><img src="website/img/screenshots/08-settings-gps.webp" alt="Precision GPS, Aviation & Wind" width="420"/></a><br/><sub><b>Precision GPS, Aviation & Wind</b> · Settings · 3/10</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><a href="website/img/screenshots/11-settings-transport-voice.webp"><img src="website/img/screenshots/11-settings-transport-voice.webp" alt="Transport Voice Studio v2" width="420"/></a><br/><sub><b>Transport Voice Studio v2</b> · Settings · 5/10</sub></td>
    <td align="center" width="50%"><a href="website/img/screenshots/13-settings-squad-groups.webp"><img src="website/img/screenshots/13-settings-squad-groups.webp" alt="Squad — Groups & Discord Invites" width="420"/></a><br/><sub><b>Squad — Groups & Discord Invites</b> · Settings · 7/10</sub></td>
  </tr>
</table>

<details>
<summary><b>View all 18 screenshots (Setup Wizard, EULA &amp; all 10 Settings Studio tabs)</b></summary>

<table>
  <tr>
    <td align="center" width="50%"><a href="website/img/screenshots/03-onboarding-step1.webp"><img src="website/img/screenshots/03-onboarding-step1.webp" alt="First-Time Setup Wizard — Start" width="420"/></a><br/><sub><b>First-Time Setup Wizard — Start</b> · Quick Setup</sub></td>
    <td align="center" width="50%"><a href="website/img/screenshots/04-onboarding-step2.webp"><img src="website/img/screenshots/04-onboarding-step2.webp" alt="Setup Wizard — Keys & Verification" width="420"/></a><br/><sub><b>Setup Wizard — Keys & Verification</b> · Quick Setup</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><a href="website/img/screenshots/05-eula-security.webp"><img src="website/img/screenshots/05-eula-security.webp" alt="License Agreement & EAC-Safe Policy" width="420"/></a><br/><sub><b>License Agreement & EAC-Safe Policy</b> · Security</sub></td>
    <td align="center" width="50%"><a href="website/img/screenshots/06-settings-general.webp"><img src="website/img/screenshots/06-settings-general.webp" alt="General Settings & Profile" width="420"/></a><br/><sub><b>General Settings & Profile</b> · Settings · 1/10</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><a href="website/img/screenshots/12-settings-hotkeys.webp"><img src="website/img/screenshots/12-settings-hotkeys.webp" alt="Hotkeys & SCUM Conflict Scanner" width="420"/></a><br/><sub><b>Hotkeys & SCUM Conflict Scanner</b> · Settings · 6/10</sub></td>
    <td align="center" width="50%"><a href="website/img/screenshots/09-settings-audio-tts.webp"><img src="website/img/screenshots/09-settings-audio-tts.webp" alt="Audio Navigation & Neural TTS" width="420"/></a><br/><sub><b>Audio Navigation & Neural TTS</b> · Settings · 4/10</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><a href="website/img/screenshots/10-settings-audio-packs.webp"><img src="website/img/screenshots/10-settings-audio-packs.webp" alt="Voice Packs & Vocal Mastering DSP" width="420"/></a><br/><sub><b>Voice Packs & Vocal Mastering DSP</b> · Settings · 4/10</sub></td>
    <td align="center" width="50%"><a href="website/img/screenshots/14-settings-squad-relay.webp"><img src="website/img/screenshots/14-settings-squad-relay.webp" alt="Squad — NAT, P2P & Custom Relay" width="420"/></a><br/><sub><b>Squad — NAT, P2P & Custom Relay</b> · Settings · 7/10</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><a href="website/img/screenshots/15-settings-tools-cloud.webp"><img src="website/img/screenshots/15-settings-tools-cloud.webp" alt="Tools — Updates & Multi-Cloud Backup" width="420"/></a><br/><sub><b>Tools — Updates & Multi-Cloud Backup</b> · Settings · 8/10</sub></td>
    <td align="center" width="50%"><a href="website/img/screenshots/16-settings-tools-admin.webp"><img src="website/img/screenshots/16-settings-tools-admin.webp" alt="Tools — SCUM Admin & Runtime Caches" width="420"/></a><br/><sub><b>Tools — SCUM Admin & Runtime Caches</b> · Settings · 8/10</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><a href="website/img/screenshots/17-settings-logs-security.webp"><img src="website/img/screenshots/17-settings-logs-security.webp" alt="Diagnostic Logs & Integrity" width="420"/></a><br/><sub><b>Diagnostic Logs & Integrity</b> · Settings · 9/10</sub></td>
    <td align="center" width="50%"><a href="website/img/screenshots/18-settings-user-guide.webp"><img src="website/img/screenshots/18-settings-user-guide.webp" alt="Embedded Interactive User Guide" width="420"/></a><br/><sub><b>Embedded Interactive User Guide</b> · Settings · 10/10</sub></td>
  </tr>
</table>

</details>

<details>
<summary><b>New v0.0.13 Feature Previews (Squad Live · Full Map Alt+M · Hotkeys F1 · ShareHub)</b></summary>

| Squad Command Center (Live) | Full Map Alt+M (144 Hz) |
| :---: | :---: |
| ![Squad Live](website/img/preview-squad-live.svg) | ![Full Map Alt+M](website/img/preview-fullmap-altm.svg) |

| Hotkeys Guide F1 (9 Languages) | ShareHub (Discord · Telegram · PNG) |
| :---: | :---: |
| ![Hotkeys F1](website/img/preview-hotkeys-f1.svg) | ![ShareHub](website/img/preview-sharehub.svg) |

</details>

## What's New

<!-- RELEASE_NOTES_START -->
### ZiloreMiniMap v0.0.13 (Winter Edition · 2026-12-12)
- **Smart Windows Overlay Behavior:** in Game-Only mode, the minimap, Settings, Squad Command Center, onboarding wizard, and placement editors stay normal desktop windows when SCUM is not running and never stick on top after `Alt+Tab`.
- **Squad Invites for Discord & Telegram (`/squad/`):** fixed room creation on self-hosted Relay, upgraded the zero-JS invite portal [minimap.zilore.app/squad/](https://minimap.zilore.app/squad/) with rich OpenGraph cards for Discord & Telegram, `zilore://` deep-links, and Direct P2P / LAN.
- **Zilore Aegis Relay v16.7 & Swiss Exit v16.7:** strictly typed WAL worker (zero `eval`), non-blocking AmneziaWG 3.1 command queue (zero `execFileSync`), modular TS decomposition, and 20-point Swiss Exit audit.
- **9 Languages & Architecture:** 100% 9-language `F1` Hotkeys Guide (**1125 keys × 9 languages**), 397 prod C# files ≤ 700 LOC, and **136 defensive gates**.
<!-- RELEASE_NOTES_END -->

---

## Installation & Quick Start

1. Download **`ZiloreMiniMap-Setup-v0.0.13.exe`** (or portable **`ZiloreMiniMap.zip`**) from [GitHub Releases](https://github.com/Zilore-Anatoliy/ZiloreMiniMap/releases) or [minimap.zilore.app/en](https://minimap.zilore.app/en/).
2. Launch `ZiloreMiniMap` and complete the short First-Time Setup wizard (language, theme, and coordinate copy key).
3. Keep the default coordinate copy shortcut in **SCUM** or assign your preferred key — tracking starts automatically.

---

## Featured Partner Server · SCUM GRAND LIGHT (Project GRAND)

<table>
  <tr>
    <td width="96" align="center"><a href="https://wargm.ru/server/79269/shop"><img src="website/img/partner-grand-logo.svg" alt="GRAND LIGHT" width="76"/></a></td>
    <td>
      <b>GRAND LIGHT [PVE, Custom Loot x5, Skills x10, Mods, Mechs B2/Z1]</b> · <code>195.18.27.162:7009</code><br/>
      100% PVE with zero PvP zones, 400+ custom quests, custom farming, vehicle damage OFF, and scheduled 3-hour MSK restarts.<br/>
      <a href="https://wargm.ru/server/79269/shop"><b>WARGM Shop (Auto-Delivery)</b></a> · <a href="https://minimap.zilore.app/en/grand/"><b>Server Showcase</b></a> · <a href="https://discord.gg/6DK8uQuMVc"><b>GRAND Discord</b></a>
    </td>
  </tr>
</table>

---

## Server Infrastructure · Zilore Aegis Relay v16.7 (`infra/relay/`)

- **One-Shot Domain Installer (`setup-zilore-all.sh`):** deploys on `relay.zilore.app:443` with automatic **Let's Encrypt** ECDSA SSL, DoH/DoT/DoQ/DoH3, Post-Quantum TLS 1.3 (`X25519MLKEM768`), and a **50-point security audit**.
- **AmneziaWG 3.1 + Selective Routing:** full Windows 11 Fluent WebUI (EN / RU) key manager with built-in SVG QR codes, per-key GB/TTL quotas, Home Router Wizard (**Keenetic / OpenWrt / MikroTik v7**), and selective AI + Games routing with direct local ISP bypass.
- **Defense-in-Depth & HA:** eBPF/XDP pre-stack dropper, kernel honeypot 4h auto-ban, Spamhaus/FireHOL/CINS threat feeds, Fail2Ban `recidive`, WebAuthn Passkeys, Telegram/Webhook watchdog alerts, and AES-256-GCM Multi-Node HA cluster.
- **Server Docs:** [`infra/relay/README.md`](infra/relay/README.md) · [`infra/relay/README-DEPLOY.md`](infra/relay/README-DEPLOY.md) · [`infra/relay/README-SWISS-EXIT.md`](infra/relay/README-SWISS-EXIT.md) · [`infra/relay/ROADMAP.md`](infra/relay/ROADMAP.md)

---

## Support & Community

- **Website & Docs:** [minimap.zilore.app/en](https://minimap.zilore.app/en/) · [User Guide](https://minimap.zilore.app/en/guide/)
- **Discord:** [Join Discord Server](https://discord.gg/xbWXKahvS)
- **Email:** support@zilore.app
