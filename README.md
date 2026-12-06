# Dorei

**Your devices. One ecosystem.**

Dorei is a local-first desktop operating layer for Windows, designed to connect and automate a user's devices without becoming another general-purpose chatbot.

The initial target is a lightweight Windows desktop companion with a macOS-inspired Dynamic Island interface, system monitoring, local automation, optional on-device AI, and a foundation for connecting Android, macOS, and an Ubuntu server.

> **Status:** Project scaffold / MVP planning. The desktop application and backend are not implemented yet.

## Product principles

- **Local-first:** core desktop functions work without cloud AI or a remote server.
- **On-demand:** optional services and models start only when needed.
- **Native where it matters:** Rust handles desktop lifecycle and OS integration.
- **AI is optional:** deterministic tools handle predictable operations; a local LLM can interpret natural-language requests.
- **Safe by default:** destructive actions and sensitive commands require confirmation.
- **Modular:** device clients and services can be added without rewriting the desktop core.

## MVP scope

1. **Dorei Island** — floating, expandable, always-on-top desktop interface; activity and notification display.
2. **System Monitor** — CPU, memory, GPU, disk, network and process information.
3. **Automation Engine** — registered actions for launching apps, approved commands, file operations and Docker workflows.
4. **Device Hub foundation** — authenticated device pairing and status, with later Android/macOS clients.
5. **Local Intelligence** — optional Ollama integration for intent interpretation and tool selection.
6. **Runtime Manager** — lazy service/model startup, task priorities and resource-aware scheduling.

## Architecture

```text
React + TypeScript
        |
     Tauri 2
        |
 Rust desktop core  ---- Windows APIs / system integrations
        |
 Local Python API (optional)
        |
 Automation / scheduler / cache
        |
 Ollama (optional local inference)

Future device connectivity:
Windows <-> Ubuntu server <-> macOS / Android
             HTTPS + WebSockets
             Tailscale for remote access
```

### Technology choices

| Area | Technology |
|---|---|
| Desktop shell | Tauri 2 |
| UI | React + TypeScript |
| Native desktop core | Rust |
| Optional local service | Python + FastAPI |
| Local model runtime | Ollama |
| Speech recognition (later) | faster-whisper |
| Local persistence | SQLite |
| Remote connectivity (later) | HTTPS, WebSockets, Tailscale |

Kubernetes, Redis, NATS, PostgreSQL and vector databases are intentionally excluded from the first MVP. Add infrastructure only when real workload or multi-device requirements justify it.

## Repository layout (planned)

```text
dorei/
├── README.md
├── requirements.txt
├── .gitignore
├── backend/
│   └── __init__.py
└── docs/
    └── architecture.md
```

The Tauri/React application will be added in the first implementation milestone.

## Development setup

### Prerequisites

- Windows 11 (primary development target)
- Git
- Rust toolchain (`rustup`)
- Node.js LTS
- Tauri 2 prerequisites for Windows (Microsoft C++ Build Tools and WebView2)
- Python 3.11 or newer for the optional backend
- Ollama only if local LLM features are enabled

### 1. Clone the repository

```powershell
git clone <your-repository-url>
cd dorei
```

### 2. Set up the optional Python backend

```powershell
py -3.11 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
```

### 3. Run the backend (once implemented)

The backend entry point will be added during implementation. The intended development command is:

```powershell
uvicorn backend.main:app --reload --host 127.0.0.1 --port 8765
```

### 4. Run the desktop app (once implemented)

The Tauri application and its `package.json` will be added in the desktop foundation milestone. The intended development command is:

```powershell
npm install
npm run tauri dev
```

## Security model

- Bind the local development API to `127.0.0.1` by default.
- Do not expose the local API directly to the public internet.
- Pair remote devices using authenticated, revocable credentials.
- Use encrypted transport for remote connections.
- Expose a small allowlist of registered automation tools.
- Require confirmation for destructive file operations, elevated commands, shutdown/restart and other sensitive actions.
- Never pass arbitrary model-generated shell text directly to PowerShell.

## Current status and next steps

- [x] Product name and MVP direction defined
- [x] Initial architecture selected
- [x] Python backend dependency manifest added
- [ ] Tauri + React desktop shell
- [ ] Dorei Island window and interaction states
- [ ] Rust system monitoring and global shortcuts
- [ ] Local automation registry and permission checks
- [ ] Optional Ollama adapter
- [ ] Device pairing and connectivity service

## License

License not yet selected. Choose a license before publishing or accepting external contributions.


## First implementation: Dorei Island + Rust Core

The first desktop foundation is in `apps/desktop/`.

### Run on Windows

From the repository root:

```powershell
cd apps/desktop
npm install
npm run tauri dev
```

### Build a desktop bundle

```powershell
npm run tauri build
```

### Implemented in this foundation

- Tauri 2 desktop shell with a transparent, always-on-top window.
- React + TypeScript Dorei Island with animated expand/collapse.
- Rust command exposed through Tauri IPC.
- CPU usage, RAM usage, process count and uptime via `sysinfo`.
- Basic Rust unit test for system metrics.

GPU telemetry, disk/network metrics, automation, voice and device connectivity remain future implementation work.

For detailed desktop setup instructions, see [apps/desktop/README.md](apps/desktop/README.md).
