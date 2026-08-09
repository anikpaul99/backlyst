# Backlyst

Backlyst is a multi-platform task marketplace application with a customer-facing web app, an admin dashboard, a Flutter mobile app, and a NestJS backend. The project is structured as a full product system rather than a single demo: it includes authentication, marketplace task workflows, messaging, notifications, credits, subscriptions, Stripe webhooks, file upload, dashboard management, and Docker-based infrastructure.

This repository is prepared as a portfolio case study so reviewers can understand the product, architecture, and engineering decisions without needing to run the application locally.

## Project Summary

Backlyst connects users around task-based marketplace workflows. The platform supports requester/provider experiences, administrative operations, payment and subscription flows, website/task management, messaging, notification delivery, rewards, and operational reporting.

The codebase contains four major application surfaces:

| Area              | Purpose                                                                            |
| ----------------- | ---------------------------------------------------------------------------------- |
| `backend`         | NestJS API, Prisma data layer, business logic, queues, integrations, documentation |
| `frontend`        | Next.js customer-facing web application                                            |
| `admin-dashboard` | React/Vite admin panel for operations and platform management                      |
| `flutter`         | Flutter mobile client                                                              |
| `infrastructure`  | Docker and deployment-related configuration                                        |

## Live Demo Access

> Demo accounts can be shared privately with reviewers when needed. Do not publish emails, passwords, production credentials, or sensitive access details in a public repository.

| Surface          | URL                                                               |
| ---------------- | ----------------------------------------------------------------- |
| User Portal      | <https://backlystweb.softvenceomegaforce.cloud/auth/login>        |
| Admin Portal     | <https://backlystadmin.softvenceomegaforce.cloud/login>           |
| Backend API Docs | <https://backlystapi.softvenceomegaforce.cloud/api/docs>          |

## My Role

> Update this section before publishing.

- Designed and implemented full-stack features across backend, frontend, admin, and mobile surfaces.
- Built backend modules for marketplace workflows, authentication, credits, notifications, messaging, uploads, subscriptions, and admin operations.
- Worked with API design, Prisma data modeling, queue-based background processing, third-party integrations, and deployment-oriented Docker configuration.
- Produced technical documentation, audit notes, implementation plans, and operational guides to support long-term maintainability.

## Core Features

### User Platform

- User authentication and account management
- Requester and provider dashboard flows
- Task creation, placement, matching, and marketplace visibility controls
- Messaging between platform participants
- Notifications for user-facing and administrative events
- Credit, referral, rewards, and badge-related workflows
- Subscription and payment-related flows
- Website, blog, contact, company, and legal document modules

### Admin Platform

- Admin login and protected dashboard experience
- User, task, subscription, credit, referral, reward, and website management
- Analytics, audit logs, reviews, messages, compliance, and settings pages
- Operational controls for platform visibility and marketplace oversight

### Backend Platform

- Modular NestJS architecture
- Prisma ORM with migration and seed support
- JWT/passport-based authentication foundations
- Stripe webhook handling
- S3/cloud upload support
- Redis/BullMQ-oriented background processing
- Swagger/OpenAPI documentation support
- Structured validation using DTOs and class-validator
- Test support through Jest, e2e tests, and Playwright workflows

## Architecture Overview

```text
                     +----------------------+
                     |    Next.js Web App   |
                     |      frontend        |
                     +----------+-----------+
                                |
                                |
+-------------------+           |           +----------------------+
| Flutter Mobile App|-----------+-----------| React Admin Dashboard |
|      flutter      |                       |   admin-dashboard     |
+-------------------+                       +----------+-----------+
                                                        |
                                                        |
                                +-----------------------v+
                                |      NestJS API        |
                                |       backend          |
                                +-----------+------------+
                                            |
                   +------------------------+------------------------+
                   |                        |                        |
             +-----v------+          +------v------+          +------v------+
             | PostgreSQL |          | Redis/BullMQ|          | Integrations |
             |  + Prisma  |          |   Queues    |          | Stripe/S3/etc |
             +------------+          +-------------+          +-------------+
```

The backend acts as the system boundary for business rules and integrations. Frontend, admin, and mobile clients consume API workflows exposed by the backend. Database access is mediated through Prisma, while background and operational workflows can be handled through Redis/BullMQ patterns.

## Tech Stack

### Backend

- NestJS
- TypeScript
- Prisma ORM
- PostgreSQL
- Redis and BullMQ
- Passport/JWT authentication
- Stripe
- AWS S3-compatible upload flow and Cloudinary support
- Swagger/OpenAPI
- Jest, Supertest, Playwright

### Frontend

- Next.js
- React
- TypeScript
- Redux Toolkit
- Tailwind CSS
- Radix UI primitives
- Framer Motion
- Lucide/Heroicons

### Admin Dashboard

- React
- Vite
- TypeScript
- Redux Toolkit
- Tailwind CSS
- React Router
- Lucide icons

### Mobile

- Flutter
- Riverpod
- GoRouter
- ScreenUtil
- Cached network images
- SVG and icon support

### Infrastructure

- Docker
- Docker Compose
- PostgreSQL service
- Multi-service application layout for backend, web frontend, and dashboard

## Repository Structure

```text
.
|-- admin-dashboard/     # React/Vite admin dashboard
|-- backend/             # NestJS API, Prisma schema, modules, scripts, docs
|-- flutter/             # Flutter mobile application
|-- frontend/            # Next.js web application
|-- infrastructure/      # Additional infrastructure configuration
|-- requiments/          # Project requirement/reference material
|-- docker-compose.yaml  # Root multi-service compose file
|-- Makefile             # Root helper commands
`-- README.md            # Portfolio and reviewer overview
```

## Notable Backend Modules

The backend is organized around domain modules, including:

- `auth`
- `user`
- `admin`
- `task`
- `messaging`
- `notification`
- `credit`
- `rewards`
- `subscription`
- `subscription-plan`
- `stripe-webhook`
- `upload-s3`
- `website`
- `blog`
- `company`
- `contact`
- `legal-doc`
- `provider-dashboard`
- `requester-dashboard`

This modular structure keeps business concerns separated and makes it easier to extend the platform without concentrating logic in a single service layer.

## Enterprise Readiness Highlights

- **Modular API design:** Backend features are grouped by domain responsibility.
- **Typed full-stack codebase:** TypeScript is used across backend, frontend, and dashboard projects.
- **Database migration support:** Prisma migrations and seed scripts support repeatable local and deployment workflows.
- **Background processing:** Redis/BullMQ-related structure supports queue-based workflows.
- **Payment integration:** Stripe webhook module supports payment/subscription lifecycle handling.
- **File upload integration:** S3/cloud upload modules support external asset storage.
- **Operational dashboard:** Admin pages cover users, tasks, credits, subscriptions, analytics, audit logs, compliance, and settings.
- **Documentation depth:** Backend docs include API guides, implementation plans, audits, operational runbooks, and marketplace algorithm notes.
- **Containerization:** Dockerfiles and compose files exist for service-level orchestration.

## Selected Documentation

The backend contains extensive documentation. Recommended starting points:

- `backend/docs/Authentication-guide.md`
- `backend/docs/frontend-user-api-guide.md`
- `backend/docs/frontend-admin-superadmin-api-guide.md`
- `backend/docs/task-placement-api.md`
- `backend/docs/messaging-system-guide.md`
- `backend/docs/rewards-badges-api-integration.md`
- `backend/docs/redis-bullmq-guide.md`
- `backend/docs/S3-presign-url.md`
- `backend/docs/architecture/backlyst-marketplace-runtime.md`
- `backend/docs/audits/backlyst-security-audit.md`
- `backend/docs/audits/backlyst-release-readiness.md`
- `backend/docs/marketplace-algorithm/TRACEABILITY_MATRIX.md`

## Running Locally

> These commands are provided for technical reviewers. Environment variables and service credentials are required for a complete run.

### Backend

```bash
cd backend
npm install
npm run dev
```

Useful backend commands:

```bash
npm run build
npm run test
npm run test:e2e
npm run test:cov
npm run swagger:gen
npm run seed
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Admin Dashboard

```bash
cd admin-dashboard
npm install
npm run dev
```

### Mobile

```bash
cd flutter
flutter pub get
flutter run
```

### Docker Compose

```bash
docker compose --profile dev up --build
```

The root `docker-compose.yaml` defines services for PostgreSQL, backend, frontend, and admin dashboard.

## Environment Configuration

The backend includes an example environment file:

```text
backend/.env.example
```

Before running the application, configure local values for database connection, authentication secrets, payment credentials, upload providers, mail settings, and any external integrations required by the selected modules.

Do not commit real secrets, private API keys, database URLs, service account credentials, or production environment files.

## Testing and Quality

The backend includes commands for:

- Unit tests with Jest
- e2e tests
- Coverage reports
- Playwright-based workflow tests
- Swagger generation
- Linting and formatting

Frontend and dashboard projects include build and lint scripts. For a production deployment, each application surface should be independently built, linted, and smoke-tested.

## Screenshots and Demo

### User Web Experience

![Backlyst full page screenshot](https://github.com/user-attachments/assets/8e3e2fa5-4356-4032-9776-fbd6d1e59f27)

### Admin Login

![Backlyst admin login page](https://github.com/user-attachments/assets/5eeca768-19fc-4ccf-b008-2298ec1ebf57)

### Admin Portal

![Backlyst admin portal screenshot](https://github.com/user-attachments/assets/4d69b538-d186-482c-abf4-4277c0bc09d6)

## Portfolio Notes for Reviewers

This repository demonstrates:

- Full-stack product architecture across web, admin, mobile, backend, and infrastructure layers
- Domain-driven backend module organization
- Real-world platform concerns such as authentication, payments, uploads, notifications, credits, subscriptions, and admin operations
- Documentation and audit practices that support maintainability beyond initial implementation
- Practical deployment awareness through Docker and service-oriented project structure

## Current Status

This project is being prepared as a portfolio-ready repository. Some environment-specific configuration, production credentials, and private deployment details are intentionally excluded.

## Future Improvements

- Add root-level architecture documentation with diagrams
- Add curated screenshots and a short demo video
- Add a sanitized sample `.env.example` at the root for Docker Compose
- Add CI workflow for linting, tests, and builds
- Add a concise API overview document for reviewers
- Add deployment notes for the intended hosting platform

## Contact

- Portfolio: https://paulanik.com/
- GitHub: https://github.com/anikpaul99
- LinkedIn: https://www.linkedin.com/in/anik-paul-dev/
- Email: hello@paulanik.com
