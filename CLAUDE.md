# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start dev server (http://localhost:3000)
npm run build        # Production build
npm start            # Start production server
npm run lint         # Run ESLint
```

No test framework is configured yet.

## Architecture

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript 5 · Tailwind CSS v4 · Recharts · Lucide React icons

**Two-panel app** — client dashboard (`/dashboard/*`) and admin panel (`/admin/*`), separated by user type determined at login via email domain (`@freeagents.co` → admin, else → client).

### Key Architectural Decisions

- **Centralized copy** in `lib/copy.ts` — all user-facing Spanish text lives here. Never hardcode UI strings in components.
- **Mock data only** — `lib/mockData.ts` has all data (8 projects, 6 clients, 12 PQRS requests, invoices, activity logs, notifications, team members). No backend, no API routes, no database. State changes are simulated client-side.
- **Auth via React Context** — `contexts/AuthContext.tsx` provides `useAuth()` hook with `clientId` for data filtering. User persisted to localStorage. Route guards in layout files.
- **Toast system** — `components/ui/Toast.tsx` exports `ToastProvider` (wraps app in root layout) and `useToast()` hook.
- **CSS variables for theming** — `app/globals.css` defines the dark theme with gold accents. Components use Tailwind utilities referencing these variables (e.g., `bg-surface`, `text-primary`).

### Route Structure

```
/                        → redirects to /login
/login                   → public login page
/dashboard               → client home (stats, project cards, activity)
/dashboard/project/[id]  → project detail (tabs: overview, metrics, deployments, actions)
/dashboard/monitoring    → CPU/RAM/network charts with Recharts
/dashboard/plan          → plan details, comparison, billing
/dashboard/support       → PQRS form + request history
/admin                   → admin dashboard (stats, alerts, activity)
/admin/projects          → projects table with search/filters
/admin/clients           → client cards with expandable details
/admin/plans             → plan cards (client + freeagent tiers)
/admin/requests          → PQRS management with expandable threads
/admin/settings          → team, notifications, platform info
```

### Data Model (lib/mockData.ts)

Key interfaces: `Project` (with `ProjectMetrics`, `DeploymentRecord[]`, `Incident[]`), `Client` (with `Invoice[]`), `SupportRequest` (PQRS with `ThreadMessage[]`, priority, category), `ActivityLogEntry`, `AppNotification`, `TeamMember`.

Project statuses: `'en_marcha' | 'revisando' | 'reiniciando' | 'detenido' | 'actualizando'`

### Component Organization

- `components/ui/` — Button, Card, Badge, Modal, ProgressBar, StatsCard, Tabs, Table, SearchFilter, MetricsChart, ActivityFeedItem, Select, EmptyState, Toast
- `components/layouts/` — ClientSidebar, ClientHeader, AdminSidebar, AdminHeader

### Styling Conventions

- Dark theme: `#1A1A1A` background, `#D4AF37` gold primary accent
- Fonts: Inter (body), Montserrat (headings) — loaded via Google Fonts in root layout
- Icons: Lucide React with `strokeWidth={1.5}`
- Border radius: 16px for cards/containers, 12px for buttons
- All interactive elements use `transition-all 200ms ease-out`

### Voice & Tone (Spanish)

The product uses calm, non-technical language. See `docs/ANALISIS_LEON_DORMIDO.md` for the full translation guide. Key mappings: "Online" → "En marcha", "Offline" → "Revisando", "Deploy" → "Última actualización", "Restart" → "Refrescar".

### Demo Users

- Client: `cliente@empresa.com` (BC Noticias, 2 projects) — any password
- Client: `tech@grupoandina.com` (Grupo Andina, 2 projects) — any password
- Admin: `admin@freeagents.co` — any password

## Path Alias

`@/*` maps to project root — use `@/components/...`, `@/lib/...`, `@/contexts/...`.
