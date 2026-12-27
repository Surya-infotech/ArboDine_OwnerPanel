# ArboDine Owner & Manager Panel (`arbodine-owner-panel`)

Multi-branch restaurant operations, POS, KDS, inventory, HRMS, finance, CRM, and reporting portal for **ArboDine**, built with React 18, Vite, Material UI, and Firebase Cloud Messaging.

## Overview
- **Package:** `arbodine-owner-panel` (`v1.0.0`)
- **Production Domain:** `https://arbodine.net` (tenant subdomains: `*.arbodine.net`)
- **Local Dev Host / Port:** Configured via `.env` (`arbodine.local`, port `80`)

## Installation
```bash
npm install
```

## Environment Variables (`.env`)
- `VITE_BACKEND_URL` — Backend API base URL (`http://localhost:8081` or `https://backend.arbodine.com`)
- `VITE_HOST` / `VITE_PORT` — Hostname (`arbodine.local` or `arbodine.net`) and dev server port (`80`)
- `VITE_URL` / `VITE_HOME_URL` — Sign-in and landing page URLs
- `VITE_WEBSITE_DOMAIN` — Customer storefront base domain (`arbodine.website` or `arbodine.com`)
- `VITE_OWNERTOKEN_NAME` / `VITE_MANAGERTOKEN_NAME` / `VITE_OWNERID_NAME` — Auth storage keys
- `VITE_ENCRYPTION_SECRET_KEY` — Client vault encryption key
- `VITE_DEFAULT_LANGUAGE` / `VITE_SOFTWARE_NAME` — Default UI language (`English`) and software title (`ArboDine`)
- `VITE_FIREBASE_VAPID_KEY` — Firebase Web Push VAPID public key (`arbordy-business-solutions`)

## Scripts
- `npm run dev` — Start Vite development server
- `npm run build` — Build production bundle into `dist/`
- `npm run lint` — Run ESLint
- `npm test` — Run Vitest unit tests (`vitest run`)
- `npm run preview` — Preview production build locally
