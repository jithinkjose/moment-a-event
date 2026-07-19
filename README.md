# moment-a-event

A full-stack event planning marketplace where users discover and connect with event service providers — photographers, caterers, stage decorators, auditoriums, entertainment teams, and full-service event management companies.

## Architecture

```
moment-a-event/          ← npm workspace root
├── frontend/            ← React 19 + Vite + TypeScript + Tailwind CSS
├── backend/             ← Node.js + Express + TypeScript + Mongoose
├── shared/              ← Shared TypeScript types & constants (used by both)
├── docker-compose.yml       ← Production stack (frontend + backend + MongoDB)
└── docker-compose.dev.yml   ← Development overrides (hot-reload)
```

### Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite, TypeScript, Tailwind CSS, React Router v6, TanStack Query, Zustand, React Hook Form |
| Backend | Node.js 20, Express, TypeScript, Mongoose |
| Database | MongoDB 7 (NoSQL) |
| Auth | JWT (jsonwebtoken) |
| File uploads | Cloudinary |
| Container | Docker + nginx (production) |

## Core Features

- **Service provider profiles** — team pages with photos, posts, reviews (similar to a Facebook page)
- **Six service categories** — Event Management, Stage Decoration, Food Catering, Photography, Auditorium, Entertainment
- **Search & filter** — by category, city, rating, plan tier
- **Quote system** — users request quotes for free; teams receive the user's contact details
- **Subscription plans** — Basic / Advanced / Premium (monthly or yearly), with a 30-day free trial
- **Review & rating** — verified reviews averaged onto team profiles
- **Role-based access** — User, Team Owner, Admin

## Getting Started

### Prerequisites

- Node.js ≥ 20
- npm ≥ 10
- MongoDB (local or Atlas)
- Cloudinary account (for image uploads)

### Local Development (without Docker)

```bash
# 1. Install all workspace dependencies
npm install

# 2. Configure environment variables
cp backend/.env.example backend/.env       # fill in MONGODB_URI, JWT_SECRET, Cloudinary keys
cp frontend/.env.example frontend/.env     # set VITE_API_URL

# 3. Start backend + frontend together (hot-reload)
npm run dev
```

Frontend: http://localhost:5173  
Backend API: http://localhost:5000/api/v1

### Running with Docker (Production)

```bash
# Build and start all services
docker compose up --build

# App available at:  http://localhost
# API available at:  http://localhost:5000/api/v1
```

### Running with Docker (Development — hot-reload)

```bash
docker compose -f docker-compose.yml -f docker-compose.dev.yml up --build

# Frontend (Vite dev server):  http://localhost:5173
# Backend (tsx watch):         http://localhost:5000
```

## API Overview

All routes are prefixed with `/api/v1`.

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/auth/register` | — | Register user |
| POST | `/auth/login` | — | Login |
| GET | `/teams/search` | — | Search teams |
| GET | `/teams/:slug` | — | Team public profile |
| POST | `/teams` | ✓ | Register a team |
| PATCH | `/teams/me` | Team Owner | Update team |
| GET | `/posts/team/:teamId` | — | Team posts |
| POST | `/posts` | Team Owner | Create post |
| GET | `/reviews/team/:teamId` | — | Team reviews |
| POST | `/reviews` | ✓ | Submit review |
| POST | `/quotes` | ✓ | Send quote request |
| GET | `/quotes/my` | ✓ | My quote requests |
| GET | `/quotes/team` | Team Owner | Received quotes |
| PATCH | `/quotes/:id/respond` | Team Owner | Respond to quote |

## Subscription Plans

| Feature | Basic | Advanced | Premium |
|---------|-------|----------|---------|
| Monthly price | $9.99 | $29.99 | $59.99 |
| Yearly price | $99.99 | $299.99 | $599.99 |
| Photos | 10 | 50 | Unlimited |
| Posts/month | 5 | Unlimited | Unlimited |
| Phone visible | ✗ | ✓ | ✓ |
| Featured in search | ✗ | ✓ | ✓ |
| Analytics | ✗ | ✓ | ✓ |
| Verified badge | ✗ | ✗ | ✓ |
| Priority support | ✗ | ✗ | ✓ |

## Future Roadmap

- [ ] iOS & Android apps (React Native)
- [ ] Stripe payment integration for subscriptions
- [ ] Admin dashboard
- [ ] Team analytics dashboard
- [ ] In-app messaging between users and teams
- [ ] Event packages / bundled quotes
- [ ] Push notifications
