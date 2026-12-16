# Portfolio Hub — Swiss Editorial Design System Rules

This repository adheres strictly to the **Swiss Editorial Architectural Portfolio** aesthetic. Every screen, component, and stylesheet must reflect tactile archival clarity, typographic precision, and engineering rigor.

## 1. Color Palette (Locked Tokens)

| Role | Token | Hex | Usage |
| :--- | :--- | :--- | :--- |
| **Canvas** | `--bg-canvas` | `#F7F6F2` | Warm archival paper page background |
| **Elevated Surface** | `--bg-elevated` | `#FFFFFF` | Cards, drawer panels, form surfaces |
| **Subtle Surface** | `--bg-subtle` | `#EFECE4` | Tech tags, code blocks, muted containers |
| **Hairline Border** | `--border-hairline` | `#DDD8CC` | 1px structural dividers, card borders, grid rules |
| **Ink Primary** | `--ink-primary` | `#141413` | Primary headlines, primary buttons, active tabs |
| **Ink Secondary** | `--ink-secondary` | `#525049` | Body copy, descriptions, secondary labels |
| **Ink Muted** | `--ink-muted` | `#78756C` | Eyebrows, captions, timestamps, metadata |
| **Accent** | `--accent` | `#B45309` | Burnt Terracotta / Amber highlights, active accents |
| **Accent Hover** | `--accent-hover` | `#92400E` | Interactive hover state for accent links/controls |
| **Status Online** | `--status-online` | `#15803D` | Live healthy service probes |
| **Status Offline** | `--status-offline` | `#B91C1C` | Offline or failed service probes & form errors |

## 2. Typography System

- **Display & Section Headings (`--font-serif`)**: `'Instrument Serif', Georgia, serif`
  - Crisp negative tracking (`-0.025em` to `-0.03em`), generous line-height (`1.04`–`1.12`), italic emphasis for key editorial words.
- **UI & Body Copy (`--font-sans`)**: `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif`
  - Clean humanist grotesque for navigation, prose, buttons, and forms.
- **Metrics, Code, Trees & Telemetry (`--font-mono`)**: `'JetBrains Mono', ui-monospace, monospace`
  - Used for section numbers (`01 — PROJETOS`), latency (`14ms`), SQL snippets, folder trees, and tech tags.

## 3. Layout & Craft Principles

- **Asymmetric Architectural Grids**: Use structured 12-column grids and Bento layouts separated by crisp `1px` hairlines (`#DDD8CC`).
- **Modular UI Primitives**: All shared UI elements (`TopNav`, `SectionHeader`, `StatusPill`, `Button`, `Tag`) live in `frontend/src/components/ui/` and consume tokens from `frontend/src/design-system/tokens.css`.
- **Restrained Elevation**: Rely on surface contrast (`#F7F6F2` vs `#FFFFFF` vs `#EFECE4`) and hairline borders rather than heavy shadows.
- **Code Quality**: Keep components small, single-responsibility, and strictly below ESLint cyclomatic complexity `14`.

## 4. Explicit Bans (NEVER Use)

- **NO dark neon AI-template clichés** (no `#0a0a0f` glow cards, neon cyan/magenta outlines, or glassmorphism over dark gradients).
- **NO purple/cyan or rainbow gradients** on text, buttons, or backgrounds.
- **NO stock AI buzzwords** ("revolutionary", "next-gen AI-powered", "synergy", "disruptive").
- **NO giant blurred drop shadows** or floating 3D blobs.
- **NO monolithic single-file pages** — split distinct sections and UI primitives cleanly.
