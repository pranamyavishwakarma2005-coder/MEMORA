# MEMORA
### Your business remembers everything.

MEMORA is an AI-assisted business memory and management platform designed to help Indian small-scale businesses organize customer information, business records, tasks, and important follow-ups.

Small businesses often manage their operations through handwritten notes, phone calls, WhatsApp conversations, and personal memory. MEMORA aims to bring this scattered information together into one organized platform.

## Vision

Build a flexible business management platform that adapts to different types of Indian small businesses instead of being restricted to one industry.

### Target Business Categories
- Tailoring and clothing shops
- Kirana and general stores
- Repair and service shops
- Salons and beauty businesses
- Retail shops
- Other small-scale businesses

## Current Status: Checkpoint 1 — Application Shell

Checkpoint 1 establishes the persistent, responsive SaaS application shell on top of the Checkpoint 0 foundation, without connecting a backend, authentication, or hardcoded industry features.

### Included in Checkpoint 1

- **Persistent Application Shell:** MainLayout, responsive Sidebar, top Navbar, WorkspaceIdentity and reusable layout components.
- **Responsive Navigation:** Desktop sidebar and mobile/tablet navigation.
- **Routed Destinations:** Overview, Workspace, Dashboard, Customers, Business Records, Reminders, Memory Assistant, Settings and 404 fallback.
- **Reusable Components:** Cards, badges, page headers and module placeholders.
- **Frontend Architecture:** Centralized routes, application configuration and shared TypeScript types.

## Planned Features

- **Customer Memory:** Maintain customer profiles and interaction history.
- **Business Records:** Organize orders, services, and transactions.
- **Smart Reminders:** Track pending work, deadlines, and follow-ups.
- **AI-Assisted Memory:** Convert everyday business notes into structured information.
- **Natural Language Search:** Find business information using everyday language.
- **Business Dashboard:** View important activities and pending tasks.

## Technology Stack

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React

### Planned Backend and Infrastructure
- Supabase
- PostgreSQL
- Supabase Authentication
- Cloudflare Pages

## Project Structure

```text
src/
├── assets/
├── components/
│   ├── common/
│   └── layout/
├── config/
├── hooks/
├── layouts/
├── pages/
├── routes/
├── services/
├── types/
├── utils/
├── App.tsx
├── index.css
└── main.tsx
```

## Running Locally

### Prerequisites
- Node.js
- npm
- Git

### Installation

1. Clone the repository:

```bash
git clone https://github.com/pranamyavishwakarma2005-coder/MEMORA.git
```

2. Navigate into the project:

```bash
cd MEMORA
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in your terminal.

## Development Roadmap

- [x] Initialize React + TypeScript + Vite
- [x] Create GitHub repository
- [x] Build frontend foundation
- [x] Build application shell and navigation
- [ ] Develop business configuration system
- [ ] Implement customer management
- [ ] Implement business records
- [ ] Build business memory engine
- [ ] Add reminders and search
- [ ] Integrate Supabase and PostgreSQL
- [ ] Implement authentication and security
- [ ] Test and deploy the application

## Development Principles

- Support different types of small businesses.
- Keep core functionality useful without AI.
- Protect customer and business information.
- Require confirmation before saving AI-generated information.
- Prefer free and open-source tools during development.
- Build and test incrementally.

## Author

Developed as an independent software project.

---

**MEMORA — Your business remembers everything.**