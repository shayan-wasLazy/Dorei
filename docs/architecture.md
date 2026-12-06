# Dorei architecture notes

## Ownership boundaries

- **Rust/Tauri:** application lifecycle, windows, global shortcuts, native OS integration and low-level system events.
- **React/TypeScript:** Dynamic Island, dashboard, settings and visual state.
- **Python:** optional higher-level orchestration, local model adapters and workflows that benefit from Python libraries.
- **Ollama:** optional local inference. Dorei must remain usable when it is stopped.
- **SQLite:** local configuration, cache metadata and application state.

## Execution model

Features are activated on demand. The desktop shell must not load speech, vision or language models at startup. A resource manager will track active tasks and pause nonessential work when a game or other high-priority application is active.

## Distributed services

The Ubuntu server is a later milestone. It may host device coordination, synchronisation and backups. The Windows desktop must continue to function independently if the server is offline.

Kubernetes is deferred until there are multiple real worker nodes and a demonstrated need for orchestration.
