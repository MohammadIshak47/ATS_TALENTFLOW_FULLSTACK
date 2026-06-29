<div align="center">

# TalentFlow

### A Full-Stack Applicant Tracking System (ATS)

**Built end-to-end: database schema → REST API → SPA → live production deployment**

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen)](https://poetic-salamander-8d417d.netlify.app)
[![API Docs](https://img.shields.io/badge/API-Swagger-blue)](https://talentflow-backend-1w1c.onrender.com/docs)
[![Backend](https://img.shields.io/badge/backend-FastAPI-009688)](https://github.com/MohammadIshak47/talentflow-backend-)
[![Frontend](https://img.shields.io/badge/frontend-React%2BTS-61DAFB)](https://github.com/MohammadIshak47/talentflow-frontend-)

**[Live App](https://poetic-salamander-8d417d.netlify.app)** · **[Frontend Repo](https://github.com/MohammadIshak47/talentflow-frontend-)** · **[Backend Repo](https://github.com/MohammadIshak47/talentflow-backend-)** · **[API Docs](https://talentflow-backend-1w1c.onrender.com/docs)**

</div>

---

## What This Project Demonstrates

This isn't a UI mockup wired to fake data. TalentFlow is a complete, working product built the way a real engineering team builds one: a normalized relational schema, a typed REST API with authentication and authorization, a typed frontend client consuming that API over the network, and a real three-service deployment pipeline (frontend, backend, and database each on separate, independently scaling platforms).

It was built solo, covering every layer of the stack:

| Layer | What was built |
|---|---|
| **Database design** | 13-table normalized PostgreSQL schema with foreign keys, cascading deletes, and proper relational modeling (not a single flat "data" table) |
| **Backend API** | FastAPI service with 35+ REST endpoints, JWT authentication, bcrypt password hashing, role-based access control, Pydantic request/response validation |
| **Frontend** | React 18 + TypeScript SPA with a typed API client layer, role-based routing, two distinct user experiences (recruiter console + candidate portal) from one codebase |
| **DevOps / Deployment** | Three independent free-tier services (Netlify, Render, Neon) wired together via environment variables and CORS, with a documented, repeatable deployment process |
| **Debugging in production** | Diagnosed and resolved a real deployment failure (Python 3.14 vs. `pydantic-core`'s lack of a precompiled wheel, causing a Rust/Cargo build failure on a read-only filesystem) by pinning the runtime version — the kind of environment/dependency troubleshooting real jobs actually involve |

---

## Live Demo

| | |
|---|---|
| **App** | https://poetic-salamander-8d417d.netlify.app |
| **API base URL** | https://talentflow-backend-1w1c.onrender.com/api/v1 |
| **Interactive API docs (Swagger)** | https://talentflow-backend-1w1c.onrender.com/docs |
| **Alternative API docs (ReDoc)** | https://talentflow-backend-1w1c.onrender.com/redoc |

**Demo accounts** (or register your own via "Create account" on the login screen):

| Role | Email | Password |
|---|---|---|
| Company Admin | `admin@acme.com` | `password123` |
| Recruiter | `recruiter@acme.com` | `password123` |
| Candidate | `candidate@gmail.com` | `password123` |

> Hosted on a free Render instance, which sleeps after inactivity — the first request after idle time can take 30–50 seconds to wake up. This is a hosting-tier characteristic, not an application defect; documented here deliberately so it doesn't read as a bug during review.

---

## System Architecture

```
┌──────────────────────┐        REST / JSON over HTTPS       ┌───────────────────────┐        SQL (pooled)       ┌──────────────┐
│  React + TypeScript   │ ────────────────────────────────────▶│   FastAPI backend      │ ──────────────────────────▶│ PostgreSQL   │
│  SPA (Vite, Tailwind) │ ◀────────────────────────────────────│   (SQLAlchemy 2.0)     │ ◀──────────────────────────│ (Neon)       │
│  hosted on Netlify    │           JWT Bearer auth            │   hosted on Render     │                            │  serverless  │
└──────────────────────┘                                       └───────────────────────┘                            └──────────────┘
```

Two independently deployable, independently versioned repositories, connected only by a documented HTTP contract — exactly how decoupled frontend/backend teams operate in production environments.

---

## Tech Stack

**Backend**
- **FastAPI** — async-ready Python framework with automatic OpenAPI/Swagger generation
- **PostgreSQL** — relational database, hosted on **Neon** (serverless Postgres)
- **SQLAlchemy 2.0** — typed ORM with explicit declarative models and relationships
- **Pydantic v2** — request/response validation and serialization
- **python-jose + passlib/bcrypt** — JWT issuance/verification and secure password hashing
- **Alembic** — migration scaffolding for schema evolution
- **Uvicorn / Gunicorn** — ASGI server for production

**Frontend**
- **React 18 + TypeScript** — fully typed component tree
- **Vite** — build tooling
- **Tailwind CSS** — utility-first styling, custom design tokens
- **React Router v6** — client-side routing with role-based layout switching
- **Lucide React** — icon system

**Infrastructure**
- **Netlify** — frontend hosting, CI from GitHub
- **Render** — backend hosting, CI from GitHub
- **Neon** — managed PostgreSQL, pooled connections for serverless-friendly access
- **GitHub** — version control, two repos, environment-variable-driven configuration (no secrets committed)

---

## Engineering Practices Demonstrated

- **Clean separation of concerns** — backend organized into `core` (config/security), `db` (session management), `models` (ORM), `schemas` (validation), and `api/v1/endpoints` (one router per resource); frontend organized into `api` (typed client), `contexts` (global state), `pages` (routes), `components/ui` (design system primitives)
- **Type safety end-to-end** — TypeScript interfaces on the frontend are mirrored 1:1 with Pydantic schemas on the backend, so the data contract is explicit and compiler-checked on both sides
- **Security fundamentals** — passwords hashed with bcrypt (never stored in plaintext), JWT-based stateless auth, environment-variable-based secrets (`.env`, never committed — verified via `.gitignore`), CORS explicitly scoped to known frontend origins rather than left wide open
- **Consistent API contract** — every response follows a predictable envelope (`{ data, message, success }` for single resources, `{ data, total, page, per_page, total_pages }` for paginated lists), making the API predictable to consume
- **Realistic domain modeling** — pipeline stages are a per-company configurable table rather than a hardcoded enum, mirroring how real ATS platforms like Lever and Greenhouse are actually built
- **Manual end-to-end verification** — every major flow (registration, login, job creation, application submission, dashboard analytics) was tested against a real, running PostgreSQL instance before being called "done," not just assumed to work from reading the code
- **Honest, maintained documentation** — the roadmap below tracks exactly what's wired to the live backend versus what's still local-state/demo data, instead of overstating completion

---

## Feature Breakdown

**Recruiter / Company Admin**
- Live dashboard: active job count, total candidates, average time-to-hire, offer acceptance rate, applications-over-time chart, hiring funnel by stage — all computed from real database queries
- Job posting management: create, publish, pause, filter by status
- Per-company configurable pipeline stages
- Candidate pipeline tracking and interview scheduling
- Company and billing settings

**Candidate**
- Job board with search and filtering
- Apply to jobs, save jobs for later
- Profile management: work experience, education, languages, certifications, skills, resume upload
- AI-assisted job-match scoring (weighted: 70% skill overlap, 20% experience, 10% education — transparent and explainable, not a black box)

**Platform-wide**
- JWT authentication with self-service registration for both candidate and recruiter roles
- Role-based access control (`candidate`, `recruiter`, `hiring_manager`, `company_admin`)
- CORS-secured cross-origin SPA ↔ API communication

---

## Database Schema

13 tables, fully normalized:

```
companies ──┬── users ──── candidate_profiles ──┬── educations
            │                                    ├── experiences
            ├── jobs ──── applications ──── interviews          ├── languages
            │                  │                                 └── certifications
            └── stages ────────┘

users ── job_alerts
users ── saved_jobs
```

---

## API Reference

Full interactive documentation auto-generated at [`/docs`](https://talentflow-backend-1w1c.onrender.com/docs) and [`/redoc`](https://talentflow-backend-1w1c.onrender.com/redoc).

| Resource | Endpoints |
|---|---|
| **Auth** | `POST /auth/register` · `POST /auth/login` · `POST /auth/logout` · `GET /auth/me` · `PATCH /auth/me` |
| **Jobs** | `GET /jobs` · `GET /jobs/{id}` · `POST /jobs` · `PATCH /jobs/{id}` · `DELETE /jobs/{id}` · `PATCH /jobs/{id}/publish` · `PATCH /jobs/{id}/pause` |
| **Stages** | `GET /stages` · `POST /stages` · `PATCH /stages/{id}` · `PATCH /stages/reorder` · `DELETE /stages/{id}` |
| **Applications** | `GET /applications` · `GET /applications/{id}` · `PATCH /applications/{id}/stage` · `PATCH /applications/{id}/reject` · `PATCH /applications/{id}/hire` · `PATCH /applications/{id}/withdraw` |
| **Interviews** | `GET /interviews` · `POST /interviews` · `PATCH /interviews/{id}` · `PATCH /interviews/{id}/cancel` · `PATCH /interviews/{id}/complete` |
| **Analytics** | `GET /analytics/dashboard` · `GET /analytics/stats` · `GET /analytics/funnel` · `GET /analytics/applications-over-time` |
| **Candidates** | `GET /candidates/me` · `PATCH /candidates/me` · experience/education CRUD · resume upload · job alerts · saved jobs · `POST /candidates/apply` |

Every response follows one of two consistent envelopes:
```json
{ "data": { ... }, "message": null, "success": true }
```
```json
{ "data": [ ... ], "total": 12, "page": 1, "per_page": 20, "total_pages": 1 }
```

---

## Getting Started Locally

### 1. Backend

```bash
git clone https://github.com/MohammadIshak47/talentflow-backend-.git
cd talentflow-backend-
python -m venv venv && source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt

cp .env.example .env
# edit .env: set DATABASE_URL (e.g. a free Neon Postgres instance), generate a SECRET_KEY

python init_db.py   # creates tables
python seed.py       # adds demo accounts + sample data

uvicorn app.main:app --reload
```
Running at `http://localhost:8000` — interactive docs at `/docs`.

### 2. Frontend

```bash
git clone https://github.com/MohammadIshak47/talentflow-frontend-.git
cd talentflow-frontend-
npm install
echo "VITE_API_URL=http://localhost:8000/api/v1" > .env
npm run dev
```
Running at `http://localhost:5173`.

---

## Deployment Pipeline

| Layer | Platform | Configuration |
|---|---|---|
| Frontend | **Netlify** | Build: `npm run build` · Publish: `dist` · Env: `VITE_API_URL` |
| Backend | **Render** | Build: `pip install -r requirements.txt` · Start: `uvicorn app.main:app --host 0.0.0.0 --port $PORT` · Env: `DATABASE_URL`, `SECRET_KEY`, `CORS_ORIGINS`, `PYTHON_VERSION=3.11.9` |
| Database | **Neon** | Free serverless Postgres, pooled connection string for serverless-friendly access patterns |

Both services auto-deploy on every push to `main`. The two are connected explicitly: the frontend's `VITE_API_URL` points at the live backend, and the backend's `CORS_ORIGINS` whitelist includes the live frontend URL — a deliberate, documented handshake rather than an open CORS policy.

---

## Project Structure

**Backend**
```
app/
├── core/                 # settings, JWT + password hashing
├── db/                   # SQLAlchemy engine/session
├── models/               # ORM models, one file per domain
├── schemas/              # Pydantic request/response schemas
├── api/v1/endpoints/     # one router per resource
└── main.py               # FastAPI app + CORS
init_db.py                # create tables
seed.py                   # demo data
```

**Frontend**
```
src/
├── api/          # typed API client, one module per backend resource
├── components/   # layout + reusable UI primitives
├── contexts/     # AuthContext, ToastContext
├── pages/        # route-level views
└── types/        # shared TypeScript interfaces, mirrored to backend schemas
```

---

## Roadmap

Tracked honestly — what's live versus what's still local-state demo data:

- [x] JWT authentication (login + self-service registration)
- [x] Job posting CRUD, wired end-to-end to PostgreSQL
- [x] Live dashboard analytics computed from real queries
- [ ] Candidate pipeline (Kanban) wired to backend
- [ ] Interview scheduling wired to backend
- [ ] Candidate profile / resume / saved-jobs wired to backend
- [ ] Company self-onboarding (so a self-registered recruiter can create a company and post jobs immediately)
- [ ] Automated test suite (pytest for backend, Vitest/RTL for frontend)
- [ ] Alembic-managed migrations in place of `init_db.py`'s `create_all`

---

## About the Developer

**Mohammad Ishak** — Full-Stack Developer, based in Dhaka, Bangladesh, open to remote opportunities worldwide.

- B.Sc. in Computer Science & Engineering, Manarat International University
- Comfortable across the full stack: Python (FastAPI, Django, DRF), JavaScript/TypeScript (React), relational database design, REST API design, JWT authentication, and deployment/DevOps on free-tier cloud infrastructure
- Experience supporting international/remote teams in administrative, data, and software development capacities
- [GitHub](https://github.com/MohammadIshak47) · [LinkedIn](https://linkedin.com/in/mohammadishak47) · ishak199bd@gmail.com

**Open to:** full-stack development, backend/API engineering, and Python development roles — remote, full-time, worldwide.

---

## License

Available for review as part of a professional software development portfolio. All rights reserved.
