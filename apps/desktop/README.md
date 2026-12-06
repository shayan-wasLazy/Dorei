# Dorei Desktop

Tauri 2 + React + TypeScript desktop shell for Dorei Island.

## Requirements

- Node.js LTS and npm
- Rust toolchain via rustup
- Windows: Microsoft C++ Build Tools (Desktop development with C++) and WebView2
- Tauri v2 prerequisites: https://v2.tauri.app/start/prerequisites/

## Run on Windows

From this directory:

```powershell
npm install
npm run tauri dev
```

Create a production build:

```powershell
npm run tauri build
```

The floating window is currently configured as a compact, transparent, always-on-top window. The Island expands inside the fixed window bounds; dynamic native resizing and screen-edge positioning are future refinements.

## Current implementation

- Expand/collapse Island with animated content
- Rust command exposed through Tauri IPC
- CPU, RAM, process count and uptime snapshot using sysinfo
- Browser preview degrades gracefully when Tauri APIs are unavailable

GPU telemetry, disk/network metrics, actions, voice and device connectivity are not implemented yet.
