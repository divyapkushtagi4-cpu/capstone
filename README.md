# UberNova Fullstack Scaffold

UberNova is split into two apps:

- `backend`: Express, MongoDB, Mongoose, JWT cookies, Socket.io ride matching.
- `frontend`: Vite, React, Tailwind, Framer Motion, Recharts, Mapbox-ready rider dashboard.

## Run Locally

Install Node.js first, then run:

```bash
cd web/fullstack/backend
cp .env.example .env
npm install
npm run dev
```

In a second terminal:

```bash
cd web/fullstack/frontend
cp .env.example .env
npm install
npm run dev
```

Set `VITE_MAPBOX_TOKEN` in `frontend/.env` to enable the real Mapbox dark map. Without it, the rider dashboard uses a styled dark map fallback.

## Backend Highlights

- `User`, `Ride`, and `Transaction` Mongoose models include validation and geospatial indexes.
- Auth uses JWTs in HTTP-only cookies with `protectRoute` and `authorizeRoles`.
- Zod validates auth and ride request payloads.
- Socket.io handles `updateLocation`, `ride:accept`, and `ride:reject`.

## Frontend Highlights

- Tailwind theme tokens define `nova-black`, `neon-cyan`, `electric-purple`, glass panels, and motion keyframes.
- React Router includes protected rider, driver, and admin routes.
- Landing page uses Framer Motion and CSS-built neon car visuals.
- Driver and admin dashboards include live request UI, analytics charts, active rides, users, and surge controls.
