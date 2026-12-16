# MEMORA

**Adaptable Business Memory & Management Platform for Small-Scale Businesses Across India**

MEMORA is a modular SaaS application designed to support diverse small-scale businesses—such as tailoring shops, kirana stores, mobile repair shops, salons, jewellery stores, printing shops, bakeries, garages, and service providers—using shared core workflows paired with configurable business-specific fields.

---

## Current Status: Checkpoint 0 — Project Foundation

This stage establishes the clean frontend architecture without premature backend coupling, hardcoded industry logic, or dashboard feature bloat.

### Included in Checkpoint 0

- **React 19 + TypeScript** setup with strict compiler checks
- **Vite** build tooling with `@tailwindcss/vite` plugin integration
- **Tailwind CSS v4** configured via `src/index.css`
- **React Router** (`react-router-dom`) centralized routing with nested layouts and 404 handling
- **Lucide React** icon integration
- **Scalable folder architecture** ready for incremental checkpoints
- **Secret-safe `.gitignore`** excluding `node_modules`, `dist`, and `.env` files

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| UI Library | React 19 |
| Language | TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS v4 |
| Routing | React Router |
| Icons | Lucide React |
| Linting | Oxlint |
| Planned Backend | Supabase & PostgreSQL *(later checkpoints)* |
| Planned Hosting | Cloudflare Pages *(later checkpoints)* |

---

## Project Structure

```text
src/
├── assets/          # Static images, logos, and local media assets
├── components/
│   ├── common/      # Reusable UI primitives (Card, Badge, etc.)
│   └── layout/      # Structural UI components (Navbar, Footer)
├── config/          # Application metadata and configuration constants
├── hooks/           # Custom React hooks (future checkpoints)
├── layouts/         # Page shell layouts wrapping routed views
├── pages/           # Top-level route views (HomePage, WorkspacePage, NotFoundPage)
├── routes/          # Centralized React Router configuration
├── services/        # External API / persistence services (future checkpoints)
├── types/           # Shared TypeScript interfaces and domain contracts
├── utils/           # Pure helper functions (future checkpoints)
├── App.tsx          # Root component rendering AppRoutes
├── index.css        # Tailwind CSS entry and theme tokens
└── main.tsx         # Application entry point mounting React to #root
```

---

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

### Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start local Vite development server with HMR |
| `npm run build` | Type-check (`tsc -b`) and build production bundle into `dist/` |
| `npm run lint` | Run Oxlint across the codebase |
| `npm run preview` | Preview the production build locally |

---

## Environment & Security

- Never commit `.env`, `.env.local`, or secret keys to version control.
- `.gitignore` is configured to ignore `node_modules`, `dist`, and all `.env*` files (while allowing a future `.env.example` template).
