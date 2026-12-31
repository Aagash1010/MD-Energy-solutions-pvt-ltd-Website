# Implementation Plan & Development Milestones

> Follow phases sequentially. Do not mark any phase complete until lint, typecheck, automated tests, and build verification pass.

---

## Phase Roadmap

| Phase | Milestone | Key Deliverables | Verification Gate |
|---|---|---|---|
| **01** | Planning & Architecture | Architecture, SRS, DB ER design, 2D storyboard, plan, client checklist, `.env.example` | Docs reviewed & approved |
| **02** | Design System & Project Setup | Next.js App Router + TS + Tailwind + shadcn/ui, design tokens, Header/Footer, LanguageSwitcher (`en`/`ta`/`si`), reusable button/card primitives | `npm run lint`, `typecheck`, `build` pass |
| **03** | Cinematic 2D Homepage | All 6 `solar-journey/` scenes with GSAP ScrollTrigger, interactive Energy Flow tabs, Maintenance Before/After slider, reduced-motion fallback | Playwright scroll, reduced-motion & mobile checks |
| **04** | Public Website (26 Pages) | All public service, system, product, project, FAQ, blog, contact, legal pages, dynamic SEO metadata, `sitemap.ts`, `robots.ts` | Link check, responsive sweep (320–1920px), build |
| **05** | Database & Backend API | Prisma MySQL schema (31 models), migrations, dev seed script, Auth/RBAC/ACL, rate limiting, audit logging, core REST APIs | Unit + API integration + auth/ACL tests |
| **06** | Customer Features | Solar Savings Calculator engine & UI, multi-step Quotation Wizard, Inspection & Maintenance booking with conflict prevention, Customer Portal | Calculator math, booking conflict & E2E flow tests |
| **07** | Business Management | Admin Dashboard (real DB metrics, CRUD, PDF quotation generator, settings, audit logs) & mobile-first Technician Portal | RBAC boundary tests, PDF gen & workflow E2E tests |
| **08** | Advanced Integrations | Optional AI Solar Assistant (grounded in approved FAQ + fallback), Email/SMS adapters, S3 signed uploads, WhatsApp, GA4, Maps, Payment adapter | Graceful fallback tests + mocked integration tests |
| **09** | QA, Security & Optimization | Full Vitest + Playwright + axe-core accessibility suite, upload security checks, Lighthouse/performance tuning, cross-browser check | Green test suite & zero critical security findings |
| **10** | Production Deployment | Production `.env`, MySQL migrations, SSL/domain, verified backups, Admin Guide, Developer README, handover checklist | Smoke tests on production URL |

---

## Immediate Next Step After Phase 01 Approval
Begin **Phase 02 — Design System & Project Setup**:
1. Initialize Next.js App Router with TypeScript strict mode, Tailwind CSS, ESLint, and Prettier.
2. Configure brand color tokens, typography (`Plus Jakarta Sans` / `Inter` + `Noto Sans Tamil`), and `next-intl` locale routing.
3. Build accessible base UI components, responsive navigation header, mobile menu, WhatsApp quick-action, and footer.
4. Proceed systematically to **Phase 03 — Cinematic 2D Homepage**.
