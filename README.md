<div align="center">

<br />

# AURELIA &amp; CO.

*Sculpted Light, Worn Forever.*

An avant-garde fine jewellery maison prototype crafted around editorial art direction, real-time ambient light simulation, optical loupe inspection, bespoke SVG craftsmanship, and generative gallery acoustics.

<br />

![React](https://img.shields.io/badge/React-19.0-1E1624?style=flat-square&logo=react&logoColor=C5A059)
![TypeScript](https://img.shields.io/badge/TypeScript-7.0-1E1624?style=flat-square&logo=typescript&logoColor=C5A059)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-1E1624?style=flat-square&logo=tailwindcss&logoColor=C5A059)
![Vite](https://img.shields.io/badge/Vite-8.3-1E1624?style=flat-square&logo=vite&logoColor=C5A059)
![Web Audio API](https://img.shields.io/badge/Web_Audio_API-Generative-1E1624?style=flat-square&logoColor=C5A059)
![License](https://img.shields.io/badge/License-MIT-C5A059?style=flat-square)

<br />

<img src="./src/assets/images/hero_editorial_portrait_1797833916793.jpg" alt="Aurelia & Co. Editorial Campaign Portrait" width="380" />

<br />

[Overview](#overview) · [Signature Experiences](#signature-experiences) · [Art Direction](#art-direction--design-system) · [Sound Architecture](#ambient-soundscape-architecture) · [Project Structure](#project-structure) · [Getting Started](#getting-started)

<br />

</div>

---

## Overview

**Aurelia & Co.** is a single-page React + Tailwind CSS interactive prototype for a contemporary Parisian haute joaillerie house. Built with strict restraint and zero generic template patterns, it explores how physical luxury cues—light temperature, optical magnification, weighted velvet motion, tactile finishes, and quiet gallery acoustics—translate to the browser.

> **Prototype Scope:** All state runs purely client-side with zero backend dependencies. Saved wishlist studies persist across reloads in `localStorage`, and appointment booking is simulated with instant confirmation references.

---

## Signature Experiences

| Feature | Description |
| :--- | :--- |
| **Magnetic Custom Cursor** | Spring-damped `requestAnimationFrame` ring cursor (enabled on fine-pointer desktops) that morphs into a frosted-glass pill reading `INSPECT`, `DRAG`, `SAVE`, or `BOOK` over interactive surfaces. |
| **Editorial Hero & Live Ambient Light** | Asymmetric overlapping serif typography paired with an arched editorial portrait and hairline echo frame. The interactive **Candlelight → Daylight** slider (`2400 K` – `6200 K`) dynamically shifts canvas color temperature, drop shadow vectors, specular glints, photo grading, and ambient audio warmth in real time. |
| **Interactive 3× Master Loupe** | Switchable macro specimen stage (*Solstice Solitaire Ring* and *L'Aurore Teardrop Pendant*) featuring a pointer-tracked **224 px brass-rimmed 3× optical loupe**, live crosshair reticle, and animated `stroke-dashoffset` hairline SVG annotations linked to the specification ledger. |
| **Asymmetric Lookbook & Velvet Drawer** | Staggered two-column magazine lookbook where each plate crossfades smoothly from studio macro to editorial view on hover. Clicking any piece opens a deep plum **Velvet Slide-Out Drawer** with view toggles, full provenance specs, size selection, and direct saving. |
| **Bespoke Solitaire Configurator** | Architectural multi-layered inline SVG ring studio with live switching across **3 metal alloys** (*18k Champagne Gold*, *Platinum 950*, *Rose Lilac Gold*), **3 diamond cuts** (*Pear*, *Oval*, *Emerald*), **carat scale** (`1.50 ct` – `4.00 ct`), **Crown / Profile views**, pointer-reactive specular tilt, and curved **interior band engraving**. |
| **Private Collection Vault & Booking** | Slide-out wishlist drawer persisting both lookbook pieces and configured bespoke rings (with miniature inline SVG thumbnails and one-click **Load Study** restore). Includes a simulated **Private Appointment** booking tab with salon city, date, ambient session slot, and generated reference confirmation. |
| **Discreet Ambient Sound Toggle** | Corner frosted-glass toggle (`Quiet` / `Sound On`) synthesizing a continuous gallery soundscape and subtle micro-interaction audio cues with zero external audio files. |

---

## Art Direction & Design System

### Colour Palette

| Role | Name | Hex | Usage |
| :--- | :--- | :--- | :--- |
| Primary Canvas | **Warm Alabaster** | `#FAF7F2` | Default daylight-dusk ground (shifts live between `#F2E7D8` and `#FCFAF7`). |
| Primary Ink & Vault | **Deep Plum Charcoal** | `#1E1624` | Editorial headlines, footer canvas, Velvet Drawer & Private Collection interiors. |
| Secondary Accent | **Soft Lilac Silk** | `#E6DFF0` | Subtle active states, light highlights, diamond cool-dispersion tint. |
| Structural Hairlines | **Brushed Champagne Gold** | `#C5A059` | 1 px framing dividers, arched echoes, loupe bezel, active underlines. |

### Typography

- **Display & Editorial Serif:** [`Cormorant Garamond`](https://fonts.google.com/specimen/Cormorant+Garamond) (Light `300`, Regular `400`, Italic) — oversized tight-tracking display headlines and engraved interior scripts.
- **UI & Micro-Labels:** [`Plus Jakarta Sans`](https://fonts.google.com/specimen/Plus+Jakarta+Sans) (Light `300` – Medium `500`) — wide-tracked uppercase indexes, navigation links, and tabular numeric ledgers (`tabular-nums`).

### Motion Grammar

- Compositor-first animations (`transform`, `opacity`, `clip-path`, `stroke-dashoffset`) settled with a weighted silk curve: `cubic-bezier(0.16, 1, 0.3, 1)`.
- Full `prefers-reduced-motion` support disabling continuous decorative keyframes while keeping every interactive control instantaneous.

---

## Ambient Soundscape Architecture

All audio is generated procedurally via the native **Web Audio API** (`GalleryAudioEngine` inside `src/App.tsx`) with lazy browser-compliant initialization and click-free gain envelopes.

| Layer / Cue | Synthesis Design |
| :--- | :--- |
| **Gallery Harmonic Bed** | Softly detuned `Fmaj9` chord drone (`F2`, `C3`, `E3`, `G3`, `A3`) using pure sine/triangle oscillators shaped by a breathing low-pass filter (`0.075 Hz` LFO). |
| **Room Acoustics** | Gentle band-pass filtered pink noise simulating quiet high-ceiling salon air. |
| **Light-Reactive Timbre** | Low-pass filter cutoff dynamically sweeps from `290 Hz` (Candlelight warmth) to `680 Hz` (Daylight clarity) as the user adjusts the Ambient Light slider. |
| **Crystalline Overtones** | Sparse generative harmonic pings (`C5`–`C6`) fading over `4.8 s` at randomized `6.5–14 s` intervals. |
| **Micro-Interaction Feedback** | Whisper-level crystalline taps on switches, throttled slider detents, soft harmonic glides on drawer open/close, dual-bell chime on wishlist save, and an `Fmaj7` swell upon appointment confirmation. |

---

## Project Structure

```text
├── index.html                  # Document metadata, OpenGraph tags & Google Fonts
├── metadata.json               # Application manifest
├── package.json                # Dependencies and npm scripts
├── tsconfig.json               # TypeScript compiler configuration
├── vite.config.ts              # Vite + React + Tailwind v4 plugin & asset copy hook
└── src/
    ├── main.tsx                # React 19 root mount
    ├── index.css               # Tailwind v4 @theme tokens, custom slider & keyframes
    ├── App.tsx                 # Single-file maison prototype & GalleryAudioEngine
    └── assets/
        └── images/
            ├── hero_editorial_portrait_*.jpg
            ├── loupe_solitaire_ring_*.jpg
            ├── loupe_teardrop_pendant_*.jpg
            ├── lookbook_cuff_macro_*.jpg
            ├── lookbook_earrings_editorial_*.jpg
            └── lookbook_ring_editorial_*.jpg
```

---

## Getting Started

### Prerequisites

- **Node.js** `20+` (or **Bun**)
- **npm** `10+`

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/aurelia-maison.git
cd aurelia-maison

# 2. Install dependencies
npm install

# 3. Start the development server on http://localhost:3000
npm run dev
```

### Available Scripts

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts Vite development server on port `3000` (`0.0.0.0`). |
| `npm run build` | Builds the optimized production bundle into `dist/` and copies unbundled `src/assets/`. |
| `npm run preview` | Serves the production build locally for verification. |
| `npm run lint` | Runs strict TypeScript type-checking via `tsc --noEmit`. |
| `npm run clean` | Removes build output artifacts (`dist/`). |

---

## Tech Stack

- **UI Framework:** React 19 + TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** `lucide-react` (`1.25px` minimal stroke weight)
- **Bundler:** Vite 8
- **Persistence:** Browser `localStorage` (`aurelia_private_collection_v1`)
- **Audio Synthesis:** Native Web Audio API (zero external sound assets)

---

## License

Released under the [MIT License](https://opensource.org/licenses/MIT). Conceptual brand and imagery created exclusively for interactive UI prototyping and editorial design exploration.
