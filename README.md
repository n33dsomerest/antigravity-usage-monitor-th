<div align="center">

<img src="assets/logo.svg" alt="Antigravity Usage & Speed Monitor Logo" width="84" />

# Antigravity Usage & Speed Monitor (TH + Active Model)

**[English](README.md) | [ภาษาไทย](README.th-TH.md)**

Real-time **Active Model (Model Orchestrator)** tracking, token usage, generation speed (`tok/s`), `TTFT`, Context Window, Quota Pool, and Subagent analytics monitor built exclusively for **Google Antigravity App (Desktop)** — 100% offline, Zero-LLM, and read-only.

[![Release](https://img.shields.io/github/v/release/n33dsomerest/antigravity-usage-monitor-th?style=flat-square&color=2A5E76&label=release)](https://github.com/n33dsomerest/antigravity-usage-monitor-th/releases/latest)
[![Stars](https://img.shields.io/github/stars/n33dsomerest/antigravity-usage-monitor-th?style=flat-square&color=f59e0b)](https://github.com/n33dsomerest/antigravity-usage-monitor-th/stargazers)
[![License](https://img.shields.io/github/license/n33dsomerest/antigravity-usage-monitor-th?style=flat-square&color=3b82f6)](LICENSE)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0%20npm%20packages-10b981?style=flat-square)](#local-development)
[![Supported App](https://img.shields.io/badge/support-Antigravity%20App%20(Desktop)%20Only-6366f1?style=flat-square)](#support-scope)

[Support Scope](#support-scope) · [Features](#features) · [Installation](#installation) · [Usage](#usage) · [Safety & Privacy](#safety--privacy)

</div>

---

## Support Scope

> [!IMPORTANT]
> **Tested & Supported Only on Google Antigravity App (Desktop)** (`Windows` / `macOS` / `Linux`).
> All **Antigravity CLI (`agy`)**, **Antigravity IDE (`.monaco-workbench` / `~/.antigravity-ide`)**, standalone HTTP server, external credential readers, and online auto-updater modules were intentionally removed so only verified Desktop App features remain.

This repository (`n33dsomerest/antigravity-usage-monitor-th`) is an independent fork adding real-time **Model Orchestrator Active Model** tracking on top of the Thai desktop fork of Antigravity Usage Monitor.

---

## Features

- **Real-Time `Active Model` Card (Model Orchestrator Tracking)**:
  - Hover the capsule bar to immediately see which underlying model is **actually running** behind Model Orchestrator (e.g., `Gemini 4 Neon` `XHigh` → `Gemini 4 Hydrogen` `High`), with live `Plan` / `Execute` / `Review` / `Direct` phase badges, handoff source, live elapsed timer, and a compact running-subagent indicator.
  - Combines **silent read-only plugin hooks** (`hooks.json` → `live-state.json`, zero chat injection) with local `transcript.jsonl` + `GetCascadeTrajectory` fallback for instant updates even mid-step.
  - Registered as a standard widget (`active_model`) — enabled by default at the top of the Hover Card and customizable in **Settings → Structure** for both Hover Card and Live Overview.
- **Thai-First Experience & THB (`฿`) Currency**: Localized UI (`th-TH` by default, switchable to `en-US` / System), compact panel typography (`sm`), and approximate local cost conversion in Thai Baht (`฿`).
- **1–2 Slot Capsule Bar (Locked Pixel Geometry)**:
  - Compact 2-decimal precision (`64.30%`, `52.87%`) with tabular numerals so numbers never jitter.
  - Customize **1 or 2 slots**, drag/swap Left ↔ Right, or toggle a single metric (`Gemini 5h ↔ 7d` and `Context` by default).
  - Defaults to **Composer Mount** with **Move Permission beside Model** enabled (`Dual Titlebar` and `Sidebar Only` also supported).
- **Smooth 60fps UI & Running Context Spin**:
  - Smooth `420ms easeInOutCubic` `requestAnimationFrame` transitions on capsule percentages and SVG rings.
  - GPU-composited `60fps` `ease-in-out` rotation on the colored Context Window ring while the AI is actively running (`is-running`).
  - Adaptive Real-Time polling (`700ms` active / `2000ms` idle / `8000ms` hidden) with fast incremental step delta fetching and throttled disk cache writes.
- **Full Split View & Empty New-Chat Support**:
  - Each visible Split View pane gets an independent capsule and hover card bound to its own conversation, active model, and real Context Limit (`256k` / `512k`, etc.), including empty new chats before the first prompt.
- **10-Category Context Breakdown & Multi-Pool Quotas**:
  - Tracks `Gemini`, `Gemini 4 Neon`, `Orchestrator (Neon)`, `Gemini 4 Hydrogen`, `Gemini 4 Carbon`, `Gemini 4 Argon`, and `Claude & GPT` with built-in offline pricing (`pricing-catalog.json`) + user-defined custom pricing overrides.
- **Zero-LLM & Offline Read-Only Safety**:
  - Zero external requests by default, zero `app.asar` binary patching, zero chat injection, and zero MCP tool token overhead.

---

## Installation

**No `npm install` or external packages required.**
Keep the destination folder named **`usage-monitor`** inside your local Antigravity plugins directory.

> [!TIP]
> If you previously installed another fork into `~/.gemini/config/plugins/usage-monitor`, remove or back up that folder first before cloning this repository so there is no conflict.

### Option 1: Git Clone (Recommended)

**Windows (PowerShell):**
```powershell
git clone https://github.com/n33dsomerest/antigravity-usage-monitor-th.git "$env:USERPROFILE\.gemini\config\plugins\usage-monitor"
```

**macOS / Linux:**
```bash
git clone https://github.com/n33dsomerest/antigravity-usage-monitor-th.git ~/.gemini/config/plugins/usage-monitor
```

### Option 2: Install by Asking Antigravity Directly

Copy and paste this prompt into Antigravity App:

```text
Clone https://github.com/n33dsomerest/antigravity-usage-monitor-th.git into ~/.gemini/config/plugins/usage-monitor and enable the usage-monitor plugin
```

### Option 3: Manual ZIP Download

1. Download the archive from [`Releases`](https://github.com/n33dsomerest/antigravity-usage-monitor-th/releases) (or **Code → Download ZIP**).
2. Extract it into your plugins folder and rename the extracted folder to **`usage-monitor`** so the final path is:
   - **Windows:** `%USERPROFILE%\.gemini\config\plugins\usage-monitor`
   - **macOS / Linux:** `~/.gemini/config/plugins/usage-monitor`

---

## Usage

1. Open **Antigravity App** → go to **Customizations → Plugins / Installed** and enable **`usage-monitor`**.
2. **First-Time Activation (Windows / Desktop):**
   - On Windows, the plugin automatically adds `--remote-debugging-port=0` (keeping existing arguments untouched) to Antigravity App shortcuts (`Desktop`, `Start Menu`, `Taskbar`) if needed so the Composer/Titlebar capsule can attach.
   - Restart **Antigravity App** once (via the updated shortcut) if the Composer capsule doesn't appear immediately on the first enable; afterwards it attaches automatically (`Ctrl+Shift+P` → **Reload Window** reloads UI updates anytime).
3. **Capsule Interactions:**
   - **Hover** for quick summary (`Active Model` + `Context Window` + `Quota Pools` by default).
   - **Click** to open the full 4-tab Popover (`Live`, `Consumption`, `Details`, `Settings`).
   - **Right-click** to force-refresh telemetry immediately.

---

## Safety & Privacy

- **100% Local Processing**: All settings (`settings.json`), hook live state (`live-state.json`), and usage caches stay strictly on your own machine under `~/.gemini/antigravity/sidecar_data/usage-monitor/panel/data/` (never inside the plugin repository).
- **Silent Hooks**: `hooks.json` only records real-time model/phase state locally and always returns `{}` — it never injects messages or alters prompts.
- **Zero Auto-Download & Optional Read-Only Release Notifier**: Offline by default (`pluginUpdateMode: 'off'`). You can optionally enable **Notify new releases (Read-Only)** in Settings, which only sends a read-only `GET` to `n33dsomerest/antigravity-usage-monitor-th/releases/latest` and never downloads or modifies files automatically. Update anytime manually with:
  ```powershell
  # Windows (PowerShell)
  git -C "$env:USERPROFILE\.gemini\config\plugins\usage-monitor" pull --ff-only
  ```
  ```bash
  # macOS / Linux
  git -C ~/.gemini/config/plugins/usage-monitor pull --ff-only
  ```

---

## Local Development

Uses native Node.js ESM (`v22+` recommended) and Web Components with **0 npm dependencies**:

```bash
cd sidecars/panel
node scripts/build-bundle.mjs
```

---

## Attribution & License

- Built on top of [`Lavich99/antigravity-usage-monitor-th`](https://github.com/Lavich99/antigravity-usage-monitor-th) and upstream [`yuhuan-dev/antigravity-usage-monitor`](https://github.com/yuhuan-dev/antigravity-usage-monitor).
- Model Orchestrator active-model & phase tracking architecture inspired by [`thanasud/apec-telemetry`](https://github.com/thanasud/apec-telemetry).
- Licensed under the [GNU General Public License v3.0](LICENSE).
