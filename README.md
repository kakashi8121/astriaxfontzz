# AstriaxFontzz

> **PC Font Generator & Creative Typography Studio**  
> *Crafted by **Sriharee (Kakashi)*** • Version `v1.0.0`

![AstriaxFontzz Logo](assets/branding/icon.png)

---

## 1. Overview

**AstriaxFontzz** is a modern, production-grade Windows desktop typography studio and font generator built for digital artists, designers, game developers, and creators. It combines a high-performance system font browser, real-time typography generator with live canvas and glowing neon presets, rich Unicode symbol & tech glyph explorer, side-by-side font comparator, Windows font installation engine, and multi-resolution vector/raster export studio.

Designed with an ultra-premium **dark glassmorphism identity**, subtle neon accents, smooth animations, and custom frameless title bar controls, AstriaxFontzz feels like a standalone professional desktop product.

---

## 2. Key Features

### ⚡ Real-Time Typography Generator
- **WYSIWYG Live Canvas**: Interactive rendering with zoom (Fit, 50%–200%), dark studio background, transparent checkerboard, and alignment grid overlays.
- **Fine-Grained Controls**: Real-time font size (12px–280px), font weights (100–900), letter-spacing (-5px to 40px), line-height (0.8 to 2.5), alignment (left, center, right), and opacity.
- **Multi-Pass Effects Pipeline**:
  - **Neon Glow**: Configurable glow radius, intensity, and custom glowing color.
  - **Outline / Stroke**: Precise vector outer stroke thickness and color.
  - **Gradient Typography**: Linear / radial gradient text fill with arbitrary angles and color stops.
  - **Drop Shadow**: Independent X/Y offsets, Gaussian blur, opacity, and color.
- **8 Built-in Style Presets**: *Cyberpunk, Neon Glow, Minimalist Clean, Royal Luxury, Apex Gaming, Anime Dramatic, Retro Synthwave, Glassmorphic Ice*.
- **User Custom Presets**: Save, apply, and manage your own custom effect combinations.

### 📋 Copy & Paste Fonts & Fancy Text Generator (NEW)
- **40+ Unicode Font Styles** for instant copy-pasting anywhere across the web and apps (Discord, Instagram, X/Twitter, Steam, Gaming Bios):
  - *Gothic & Fraktur* (Bold Fraktur, Medieval Monastic)
  - *Script & Cursive* (Bold Calligraphy, Royal Italic)
  - *Fancy & Bold* (Double-Struck / Blackboard Bold, Fullwidth Monospace, Small Caps)
  - *Modern & Tech* (Circled Bubble, Inverted Black Badges, Squared Badges, Strikethrough, Cyber Slash, Double Underline)
  - *Glitch & Fun* (Upside Down / Inverted Text, Zalgo Glitch Corrupted, Wide Spaced Aesthetic)
  - *Symbols & Frames* (Cyber Hex Sigils, Japanese Blade & Dragon, Royal Wings, Audio Equalizer, 8-Bit Matrix Shade, Celestial Sparkles)
- **Direct Clipboard Integration**:
  - **Copy Image to Clipboard (`Ctrl+V`)**: Instant 1-click button in Generator and Export Studio to copy the high-res rendered typography directly to system clipboard as a PNG image. Paste with `Ctrl+V` immediately into Discord, Word, Slack, or Photoshop without saving any file.
  - **Copy SVG Vector to Clipboard**: Copy pure SVG vector XML to clipboard with 1-click.
  - **Copy Plain & Fancy Text**: 1-click copy buttons throughout the app.

### ⌬ Symbols, Glyphs & Cyber Runes Studio
- Comprehensive library of **Unicode symbols & glyph packs** organized into 12+ categories:
  - *Cyber & Tech, Geometric & Shapes, Arrows & Vectors, Stars & Badges, Math & Physics, Japanese & Kanji Typography, Currency & Crypto, Dingbats & Ornaments, Box & Framing, Ligatures & Typography, Futuristic & Sci-Fi*.
- One-click copy or direct insertion into the active typography headline.
- Quick Cyber Sigil combinations (e.g. `⌬ ⚡ ⌬`, `【 刀 • 龍 】`, `« ✦ ASTRIAX ✦ »`).

### 📚 Font Library & Instant Search
- **Dual Views**: Seamless toggle between responsive **Grid View** and compact **List View**.
- **Instant Debounced Search**: 150ms debouncing across font family, style, category, format, and metadata.
- **Category Filters**: Filter by *All, Sans Serif, Serif, Monospace, Display, Handwritten, Symbols*.
- **Detailed Character Map Inspector**: Modal displaying full A-Z, a-z, 0-9, and punctuation sets rendered in that font.

### ⚖️ Font Comparison Studio
- Compare 2 to 6 fonts simultaneously on a unified comparison board.
- Synchronized sample text, sizing slider, and metrics.
- One-click "Select Winner" badge, favorite toggle, and quick launch into Generator.

### 💾 Windows Font Management & Drag-and-Drop
- **Native Windows Font Scanning**: Enumerates fonts from `C:\Windows\Fonts`, `%LOCALAPPDATA%\Microsoft\Windows\Fonts`, and Windows Registry (`HKLM` & `HKCU`).
- **Instant Font Installation**: Drag and drop any `.ttf`, `.otf`, or `.ttc` file into the window to inspect metadata and install directly into Windows user fonts without needing a reboot or admin elevation.
- **Direct Windows Fonts Folder Access**: Quick launch `explorer.exe shell:fonts`.

### 📂 Project System (.axfproj) & Auto-Save
- Save and reload your typography projects in `.axfproj` format.
- Automatic background project persistence with crash recovery on startup.

### 🚀 Production Export Studio
- **Multi-Format Export**:
  - **PNG**: Lossless raster with transparent alpha channel support.
  - **JPG**: High-quality compressed image.
  - **SVG**: Pure, scalable vector XML markup preserving text, gradients, and filters.
  - **PDF**: Print-ready vector document powered by jsPDF.
- **Resolution Multipliers**:
  - **1x Standard** (1080p Web)
  - **2x High-DPI** (4K Retina)
  - **4x Ultra-Print** (8K Master Graphics)
- **Canvas Presets**: *1920×1080 (FHD), 1080×1080 (Square), 1080×1920 (Vertical/Story), 1200×630 (Banner), 2560×1440 (QHD)*.

---

## 3. Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl + N` | New Typography Project |
| `Ctrl + O` | Open Project (`.axfproj`) |
| `Ctrl + S` | Save Project |
| `Ctrl + Shift + S` | Save Project As |
| `Ctrl + F` | Instant Font Search |
| `Ctrl + E` | Export Studio |
| `Ctrl + ,` | Open Settings |
| `Esc` | Close Modal / Overlay |

---

## 4. Directory Structure

```text
AstriaxFontzz/
│
├── src/
│   ├── main/                    # Electron backend & Windows integration
│   │   ├── main.ts              # Frameless window lifecycle & IPC endpoints
│   │   ├── preload.ts           # Secure typed contextBridge API
│   │   ├── fontScanner.ts       # Windows Registry & directory font scanner
│   │   ├── fontInstaller.ts     # Native font installer & GDI notification
│   │   ├── database.ts          # Local persistent JSON database in AppData
│   │   └── exportHandler.ts     # Save/Open dialogs & export filesystem writer
│   │
│   ├── ui/                      # React 19 + Tailwind CSS frontend
│   │   ├── main.tsx             # Entry point
│   │   ├── App.tsx              # Root coordinator & state manager
│   │   ├── components/          # TitleBar, Sidebar, Modals, Canvas, Toast, Controls
│   │   ├── pages/               # Dashboard, Library, Generator, Symbols, Comparison, etc.
│   │   └── styles/              # globals.css glassmorphism design system
│   │
│   ├── core/                    # Pure domain logic
│   │   ├── canvasRenderer.ts    # High-DPI Canvas 2D multi-pass typography renderer
│   │   ├── exportEngine.ts      # Multi-resolution PNG/JPG/SVG/PDF export
│   │   ├── defaultPresets.ts    # 8 style presets
│   │   ├── defaultTypography.ts # Baseline typography parameters
│   │   ├── defaultSettings.ts   # User settings
│   │   ├── projectManager.ts    # .axfproj serialization & auto-save recovery
│   │   └── symbolData.ts        # 80+ curated Unicode and cyber glyphs
│   │
│   └── types/                   # TypeScript interfaces
│
├── assets/
│   └── branding/                # High-res icons (icon.ico, icon.png, logo.svg)
│
├── dist/                        # Compiled production artifacts
├── release/                     # Packaged installer and portable executable
├── tests/                       # Automated unit and integration tests
├── build.bat                    # One-click Windows build script
├── package.json                 # Dependencies and npm scripts
└── electron-builder.json        # Windows NSIS and Portable packaging config
```

---

## 5. Building From Source

### Prerequisites
- **Node.js** v18+ (tested on v24.16.0)
- **Python** 3.8+ (for icon generation)

### Quick One-Click Build
Run the included batch script:
```cmd
build.bat
```
The script will automatically:
1. Verify Node.js and npm dependencies.
2. Generate all high-resolution mipmap icons (`icon.ico` and `icon.png`).
3. Compile the Electron main process and React Vite bundle.
4. Run all automated unit and integration tests.
5. Package the standalone Windows application into `release/`:
   - `release/AstriaxFontzz Setup.exe` (NSIS Installer)
   - `release/AstriaxFontzz.exe` (Portable Executable)

---

## 6. Development Commands

```bash
# Install dependencies
npm install

# Compile Electron main process
npm run build:main

# Compile React renderer with Vite
npm run build:renderer

# Run automated tests
npm test

# Run Electron desktop app in local development
npm start

# Package standalone Windows executables
npm run package
```

---

## 7. Developer Credits

**AstriaxFontzz**  
*Designed & Developed by **Sriharee (Kakashi)***  
Copyright © 2026 Sriharee (Kakashi). All rights reserved.  
Licensed under the [MIT License](LICENSE).
