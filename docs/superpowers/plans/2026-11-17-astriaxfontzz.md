# AstriaxFontzz Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a complete, production-quality Windows desktop font generator and typography studio application named **AstriaxFontzz** crafted by **Sriharee (Kakashi)**, featuring a premium dark glassmorphism UI, real-time typography generator, symbol & glyph pack studio, Windows font installer/manager, multi-font comparison, collections, .axfproj projects, and high-res export (PNG/JPG/SVG/PDF).

**Architecture:** Electron 35+ with TypeScript backend and Vite + React 19 + Tailwind CSS frontend. IPC bridge communicates with native Windows font APIs (Registry, shell:fonts, PowerShell font registration) and opentype.js font parser. High-DPI Canvas/SVG renderer with style presets and effects pipeline. Standalone packaging via electron-builder into `AstriaxFontzz.exe` and installer `AstriaxFontzz Setup.exe`.

**Tech Stack:** Electron, Node.js, TypeScript, React 19, Vite, Tailwind CSS, Lucide React, Opentype.js, Canvas2D, JSPDF, Electron-Builder.

**Spec:** User specification for AstriaxFontzz (Sections 1-44) plus Symbol & Icon font pack integration.

## Global Constraints
- App name: **AstriaxFontzz** (PC Font Generator)
- Developer branding: **Sriharee (Kakashi)** subtly integrated (Titlebar, Dashboard, Sidebar, About)
- Visual style: Premium dark glassmorphism, translucent panels, subtle neon cyan/purple accents, custom frameless window controls
- Offline-first: Full local font enumeration, local symbol library, local typography canvas, and JSON database
- Windows support: Enumerate Windows fonts from Registry/Fonts dir, install fonts via `%LOCALAPPDATA%\Microsoft\Windows\Fonts` and registry without requiring admin restart
- Drag & Drop: Drop .ttf/.otf/.woff files into the application to inspect and install
- Export: 1x, 2x, 4x resolution in PNG, JPG, pure SVG vectors, and PDF

## Review Focus
1. Font enumeration resilience: Non-blocking asynchronous font scanning that handles corrupted fonts or odd permissions without crashing.
2. Windows Font Installation: Proper registration in Windows registry and GDI notification so newly installed fonts are instantly available in-app without reboot.
3. Symbol & Glyph rendering: Unicode symbols and custom symbol packs render correctly across different font selections with fallbacks.
4. Canvas text rendering & effects: Accurate stroke, glow, shadow, letter spacing, and line height calculation when exporting at 1x, 2x, 4x.
5. Project persistence & recovery: Validating and safely parsing `.axfproj` files with schema checks and auto-save recovery.

---

### Task 1: Project Scaffolding & Build Configuration

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `tsconfig.node.json`
- Create: `vite.config.ts`
- Create: `tailwind.config.js`
- Create: `postcss.config.js`
- Create: `electron-builder.json`
- Create: `build.bat`
- Create: `index.html`

**Interfaces:**
- Produces: Electron + Vite + React 19 + Tailwind workspace configuration and npm scripts (`npm run dev`, `npm run build`, `npm run package`).

- [ ] **Step 1: Create package.json with dependencies and scripts**
  Include electron, react, react-dom, lucide-react, opentype.js, jspdf, tailwindcss, vite, electron-builder, typescript.
- [ ] **Step 2: Configure tsconfig.json, vite.config.ts, and tailwind.config.js**
  Enable custom glassmorphism utilities, dark theme colors, path aliases (`@/`).
- [ ] **Step 3: Create index.html and root entry points**
  Root HTML with dark background, inter / futuristic typography fonts, and title `AstriaxFontzz`.
- [ ] **Step 4: Verify package setup and run build test**
  Run `npm install` and verify build setup.

---

### Task 2: Core Windows Backend & IPC Engine

**Files:**
- Create: `src/main/main.ts`
- Create: `src/main/preload.ts`
- Create: `src/main/fontScanner.ts`
- Create: `src/main/fontInstaller.ts`
- Create: `src/main/database.ts`
- Create: `src/main/exportHandler.ts`
- Create: `src/types/index.ts`

**Interfaces:**
- Consumes: Node.js fs, path, child_process, electron BrowserWindow, ipcMain.
- Produces: Window management (frameless, custom titlebar controls), `api.scanFonts()`, `api.installFont(filePath)`, `api.openFontsFolder()`, `api.saveProject(data)`, `api.loadProject()`, `api.exportImage(options)`, `api.getStore()`, `api.setStore()`.

- [ ] **Step 1: Define TypeScript interfaces in `src/types/index.ts`**
  FontMetadata, StylePreset, ProjectData, TextEffectSettings, CollectionItem, UserSettings.
- [ ] **Step 2: Implement Windows Font Scanner in `src/main/fontScanner.ts`**
  Query registry `HKLM\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Fonts` & `HKCU\Software\Microsoft\Windows NT\CurrentVersion\Fonts` and scan fonts folders asynchronously. Extract family, style, weight, format, file path.
- [ ] **Step 3: Implement Windows Font Installer in `src/main/fontInstaller.ts`**
  Validate file (.ttf, .otf), copy to user fonts directory, register in registry, broadcast font change via PowerShell / WinAPI.
- [ ] **Step 4: Implement Local Storage Database in `src/main/database.ts`**
  Persistent JSON storage in AppData for favorites, collections, presets, history, and auto-save recovery.
- [ ] **Step 5: Setup Electron Main Window and Preload Bridge in `src/main/main.ts` & `src/main/preload.ts`**
  Frameless window, minimize/maximize/close IPC handlers, secure contextBridge.

---

### Task 3: Visual Design System, Brand Identity & Assets

**Files:**
- Create: `src/ui/styles/globals.css`
- Create: `assets/branding/logo.svg`
- Create: `assets/branding/generate-icons.js`
- Create: `src/ui/components/TitleBar.tsx`
- Create: `src/ui/components/Sidebar.tsx`
- Create: `src/ui/components/Toast.tsx`
- Create: `src/ui/components/Modal.tsx`

**Interfaces:**
- Consumes: `src/types/index.ts`, Lucide icons.
- Produces: Frameless titlebar with AstriaxFontzz brand, window controls, sidebar navigation with 8 sections, toast notification dispatcher.

- [ ] **Step 1: Design App Logo and Iconography**
  Create stylized futuristic "A" typography logo in SVG and generate multi-resolution icon assets (.ico, .png).
- [ ] **Step 2: Build Global Glassmorphism CSS in `src/ui/styles/globals.css`**
  Semi-transparent glass panels (`backdrop-blur-md bg-zinc-950/70 border border-white/10`), neon glow utility classes, scrollbar styling, animations.
- [ ] **Step 3: Implement Custom Window TitleBar in `src/ui/components/TitleBar.tsx`**
  Left: `AstriaxFontzz - PC Font Generator` + signature. Right: search shortcut, settings button, minimize, maximize/restore, close.
- [ ] **Step 4: Implement Sidebar Navigation in `src/ui/components/Sidebar.tsx`**
  Nav items: Home (Dashboard), Font Library, Generator, Symbols & Glyphs, Favorites, Collections, Installed Fonts, Export, Settings. Footer: `AstriaxFontzz • Crafted by Sriharee (Kakashi) • v1.0.0`.
- [ ] **Step 5: Build Toast Notification System in `src/ui/components/Toast.tsx`**
  Glassmorphic floating toast notification stack (success, info, error, warning).

---

### Task 4: Dashboard & Welcome Experience

**Files:**
- Create: `src/ui/pages/Dashboard.tsx`
- Create: `src/ui/components/FirstRunWizard.tsx`
- Create: `src/ui/components/StatCard.tsx`
- Create: `src/ui/components/QuickPreview.tsx`

**Interfaces:**
- Consumes: Font list, favorites, collections, recent fonts.
- Produces: Dashboard landing page, First-run setup modal.

- [ ] **Step 1: Implement First-Run Setup Wizard**
  Welcome screen, theme selection (Dark/Light/System), accent color picker, initial font scan trigger, dismiss/skip option.
- [ ] **Step 2: Build Dashboard Workspace Header & Quick Preview**
  "Create something extraordinary. Explore, preview and generate beautiful typography with AstriaxFontzz." Interactive preview text input that previews with popular fonts.
- [ ] **Step 3: Build Stat Cards & Quick Metrics**
  Total Fonts, Favorites count, Collections count, Recently Used, Installed Fonts.
- [ ] **Step 4: Build Recently Used & Featured Fonts carousel/list**
  Quick access to last edited fonts with instant one-click load into Generator.

---

### Task 5: Font Library, Search & Filter Engine

**Files:**
- Create: `src/ui/pages/FontLibrary.tsx`
- Create: `src/ui/components/FontCard.tsx`
- Create: `src/ui/components/FontListItem.tsx`
- Create: `src/ui/components/FontFilterBar.tsx`
- Create: `src/ui/components/FontDetailModal.tsx`

**Interfaces:**
- Consumes: System font list, search query, filter criteria.
- Produces: Virtualized/paginated Grid & List view, filter by category (Serif, Sans, Mono, Display, Handwritten, Symbols), sorting, search with 150ms debounce, quick favorite toggle, open location in Explorer.

- [ ] **Step 1: Implement Filter Bar and Search Component**
  Debounced search input (name, family, style), category pill filters, sorting dropdown, Grid vs List toggle.
- [ ] **Step 2: Implement FontCard (Grid) & FontListItem (List)**
  Displays font name, dynamic preview with sample text, metadata tags (Format, Weight, Category), action buttons (Preview in Generator, Favorite, Add to Collection, Open Location).
- [ ] **Step 3: Implement Font Detail & Glyph Inspector Modal**
  Large preview modal showing full character set (A-Z, a-z, 0-9, punctuation, symbols) and file details.
- [ ] **Step 4: Virtualized / Paginated rendering**
  Ensure silky smooth 60fps scrolling across 1,000+ fonts with zero lag.

---

### Task 6: Typography Generator Workspace & Live Canvas

**Files:**
- Create: `src/ui/pages/Generator.tsx`
- Create: `src/ui/components/CanvasWorkspace.tsx`
- Create: `src/ui/components/TypographyControls.tsx`
- Create: `src/ui/components/EffectsControls.tsx`
- Create: `src/ui/components/PropertiesInspector.tsx`
- Create: `src/core/canvasRenderer.ts`

**Interfaces:**
- Consumes: Active font, text string, typography settings, effects settings, canvas dimensions.
- Produces: 3-column studio layout (Controls | Live Canvas | Properties Inspector), WYSIWYG high-DPI canvas rendering.

- [ ] **Step 1: Build Typography Controls (Left Panel)**
  Text input area, font selector with instant search, font size (12-250px), weight selector (100-900), letter spacing (-5 to 40px), line height (0.8 to 2.5), alignment (left/center/right), text color picker, background color picker, opacity slider.
- [ ] **Step 2: Build Effects Controls Panel**
  Collapsible effect sections: Shadow (X, Y, blur, color, opacity), Glow (intensity, radius, color), Outline/Stroke (thickness, color), Gradient (linear/radial, angle, color 1 & 2), Blur.
- [ ] **Step 3: Build Live High-DPI Canvas Workspace (Center Panel)**
  Interactive canvas rendering at `window.devicePixelRatio`. Canvas zoom controls (50%, 100%, 200%, Fit), grid overlay toggle, dark/checkerboard/transparent background toggle.
- [ ] **Step 4: Build Properties Inspector (Right Panel)**
  Live readout of active typography properties: Font name, format, pixel size, weight, spacing, dimensions, active effects summary, and Quick Export action.

---

### Task 7: Style Presets & Custom Presets Engine

**Files:**
- Create: `src/ui/components/PresetSelector.tsx`
- Create: `src/core/defaultPresets.ts`
- Create: `src/core/presetManager.ts`

**Interfaces:**
- Consumes: Current canvas state.
- Produces: 8 built-in premium presets (Cyber, Minimal, Neon, Luxury, Gaming, Anime, Retro, Glass) + User Custom Presets (save current look, rename, delete).

- [ ] **Step 1: Define Default Presets in `src/core/defaultPresets.ts`**
  Carefully tuned typography presets with specific fonts, neon glows, gradients, shadows, and spacing.
- [ ] **Step 2: Implement Preset Selector Bar & Cards**
  Visual cards with miniature live previews of presets. Single click applies typography effects without overwriting user's custom text.
- [ ] **Step 3: Implement "Save as Custom Preset" dialog**
  Save current effect combination into persistent local storage.

---

### Task 8: Symbols & Glyphs Studio & Bundled Symbol Packs

**Files:**
- Create: `src/ui/pages/SymbolsStudio.tsx`
- Create: `src/ui/components/SymbolCategoryPicker.tsx`
- Create: `src/ui/components/SymbolGrid.tsx`
- Create: `src/core/symbolData.ts`
- Create: `assets/fonts/symbol-pack-info.json`

**Interfaces:**
- Consumes: Unicode symbol datasets and bundled icon/symbol fonts.
- Produces: Rich Symbol & Glyph explorer, 12+ categories, one-click insert into Generator text or copy to clipboard, symbol combination generator.

- [ ] **Step 1: Curate Symbol Datasets in `src/core/symbolData.ts`**
  Categories: Cyberpunk/Runes, Arrows, Geometric Shapes, Stars/Badges, Math/Technical, Currency, Dingbats/Ornaments, Japanese/Asian characters, Emoji & Emoticons, Box Drawing/Frames, Typographic Ligatures.
- [ ] **Step 2: Implement Symbol Studio Page**
  Category navigation, search symbols by name/tag, grid of symbols with hover preview, one-click copy, and "Send to Generator" action.
- [ ] **Step 3: Bundle curated creative fonts & symbol fonts in `assets/fonts/`**
  Include open-source creative fonts (e.g., Space Grotesk, Orbitron, Cinzel, JetBrains Mono, Syne, plus symbol font) for instant offline usage out of the box.

---

### Task 9: Font Comparison Studio

**Files:**
- Create: `src/ui/pages/FontComparison.tsx`
- Create: `src/ui/components/ComparisonColumn.tsx`

**Interfaces:**
- Consumes: Multiple selected fonts, shared sample text and style settings.
- Produces: Side-by-side comparison grid (2-6 fonts), synchronized text input and sizing, "Select Winner" button, favorite button, export comparison button.

- [ ] **Step 1: Implement Font Comparison Workspace**
  Font picker dropdowns to add up to 6 fonts to comparison board.
- [ ] **Step 2: Synchronized Controls**
  Global text input, font size slider, color picker affecting all compared fonts simultaneously.
- [ ] **Step 3: Action Bar**
  Winner selection badge, favorite toggle per font, remove font, and export side-by-side comparison sheet as PNG.

---

### Task 10: Favorites, Collections & Windows Font Manager

**Files:**
- Create: `src/ui/pages/Favorites.tsx`
- Create: `src/ui/pages/Collections.tsx`
- Create: `src/ui/pages/InstalledFonts.tsx`
- Create: `src/ui/components/DragDropOverlay.tsx`
- Create: `src/ui/components/InstallFontModal.tsx`

**Interfaces:**
- Consumes: Local storage collections, Windows font manager IPC.
- Produces: Favorites page, Collections management (create, rename, delete, add/remove fonts), Windows Font Manager with "Open Fonts Directory", "Scan for new fonts", "Install Font from file", Drag & Drop font installer.

- [ ] **Step 1: Implement Favorites Page with empty state & quick actions**
  Empty state with "Explore Font Library" button, sort by name or recently favorited.
- [ ] **Step 2: Implement Collections Page**
  Collection cards ("Gaming Fonts", "Logo Fonts", "Anime Fonts", "UI Fonts"), font count badge, collection detail view with drag/remove.
- [ ] **Step 3: Implement Installed Fonts & Drag & Drop Font Installation**
  Full drag-and-drop zone over the app. When `.ttf` or `.otf` files are dropped, opens `InstallFontModal` displaying font name, format, file size, and "Install" button. Calls backend installer, gives success notification, and refreshes font library immediately.

---

### Task 11: Export Engine & Project System (.axfproj)

**Files:**
- Create: `src/ui/pages/ExportStudio.tsx`
- Create: `src/core/exportEngine.ts`
- Create: `src/core/projectManager.ts`
- Create: `src/ui/components/ExportModal.tsx`

**Interfaces:**
- Consumes: Canvas state, format options.
- Produces: Multi-resolution export (1x, 2x, 4x) for PNG, JPG, pure SVG vector text/path, PDF document, project save/load (`.axfproj`), auto-save recovery prompt.

- [ ] **Step 1: Implement High-Res Export Engine in `src/core/exportEngine.ts`**
  Renders canvas at specified resolution scale (1x = 1080p, 2x = 4K, 4x = 8K print) to PNG, JPG, pure vector SVG, or PDF. Supports transparent backgrounds. Auto-suggests filename `AstriaxFontzz_Design_001.png`.
- [ ] **Step 2: Implement Project Save/Load System in `src/core/projectManager.ts`**
  Serialize typography, effects, canvas size, color, background to `.axfproj` (JSON format). Support New Project, Open Project, Save, Save As.
- [ ] **Step 3: Auto-Save Recovery Mechanism**
  Persists working state to localStorage on every change. If application re-launches with uncommitted changes, displays "Recovered Project" prompt with "Restore" or "Discard".

---

### Task 12: Settings, About Page, Keyboard Shortcuts & Polish

**Files:**
- Create: `src/ui/pages/Settings.tsx`
- Create: `src/ui/pages/About.tsx`
- Create: `src/ui/hooks/useKeyboardShortcuts.ts`

**Interfaces:**
- Consumes: App state, store.
- Produces: Settings page (appearance, accent colors, animations, scan locations, export defaults), About page with full developer credits and version info, keyboard shortcut handler.

- [ ] **Step 1: Implement Settings Page**
  Theme mode (Dark/Light/System), Accent Color picker (Cyan, Violet, Emerald, Amber, Rose, Crimson), UI scaling, animation toggle, default export format, reset defaults.
- [ ] **Step 2: Implement About Page**
  `AstriaxFontzz` • `PC Font Generator` • `Designed & Developed by Sriharee (Kakashi)`. Display version `v1.0.0`, electron/node/chrome system info, credits, license, check for updates.
- [ ] **Step 3: Register Global Keyboard Shortcuts**
  `Ctrl+N` (New Project), `Ctrl+O` (Open Project), `Ctrl+S` (Save), `Ctrl+Shift+S` (Save As), `Ctrl+F` (Search), `Ctrl+E` (Export), `Ctrl+,` (Settings), `Esc` (Close modal).

---

### Task 13: Packaging, Installer & Verification

**Files:**
- Create: `electron-builder.json`
- Create: `build.bat`
- Create: `README.md`
- Test: Unit and integration tests for font scanner, project serialization, canvas export.

**Interfaces:**
- Produces: Executable `AstriaxFontzz.exe`, Installer `AstriaxFontzz Setup.exe`, and one-click `build.bat`.

- [ ] **Step 1: Configure Electron Builder for Windows NSIS Installer & Portable EXE**
  Set appName `AstriaxFontzz`, productName `AstriaxFontzz`, companyName `Sriharee (Kakashi)`, installer icon, desktop shortcut, start menu shortcut, uninstall support.
- [ ] **Step 2: Create Windows `build.bat` Rebuild Script**
  Checks dependencies, runs clean build, compiles TypeScript and Vite, packages Electron app into `dist/` or `release/`.
- [ ] **Step 3: Verify and Build Standalone Executables**
  Run packaging command, verify `AstriaxFontzz.exe` and installer are generated properly.
- [ ] **Step 4: Write Comprehensive README.md**
  Documentation of features, architecture, developer credits, shortcuts, installation, and build instructions.
