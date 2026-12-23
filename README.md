# Docs Dark Mode

A lightweight, free, Manifest V3 Brave/Chromium extension that brings a clean, zero-flash dark mode to `docs.google.com`.

## Features

- **Zero-FOUC startup:** Runs at `document_start` with synchronous `localStorage` caching to prevent white flashes.
- **Independent page canvas toggle:** Darken both the editor chrome and the document page canvas (Docs & Sheets), or keep pages light while the UI stays dark.
- **Three curated themes:** `Obsidian`, `Midnight`, and low-blue-light `Warm`.
- **Page brightness control:** Fine-tune canvas brightness from `70%` to `110%`.
- **Colour-accurate editing:** Keeps colour pickers and swatches un-inverted, restores a crisp white local caret, and leaves Slides canvases true to audience view.
- **Print & PDF safe:** Automatically disables all dark styling and filters inside `@media print`.
- **Quick shortcut:** Press `Alt + Shift + D` on any `docs.google.com` tab to toggle dark mode instantly.
- **Minimal privacy footprint:** Uses only the `storage` permission, scoped strictly to `https://docs.google.com/*`. No telemetry, no external requests, no inline scripts.

## Install in Brave

1. Open `brave://extensions` in Brave.
2. Enable **Developer mode** (top-right toggle).
3. Click **Load unpacked**.
4. Select the cloned/extracted `google-docs-dark-mode` directory (the folder containing `manifest.json`).
