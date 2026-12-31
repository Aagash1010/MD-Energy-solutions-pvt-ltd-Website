# Project Architecture — Dilakshan Solar Platform

> **Status:** Phase 01 — Planning & Architecture (Draft v1.0)  
> **Company Placeholder:** Dilakshan Solar (all branding, contact details, colours, and copy are configurable via `CompanySettings` and environment configuration)

---

## 1. High-Level System Architecture

The platform is a unified, modular **Next.js App Router** full-stack application backed by **MySQL** via **Prisma ORM**. Public marketing pages, the cinematic 2D scroll-driven storytelling experience, customer/technician/admin portals, and server-side API endpoints coexist in one strongly typed TypeScript codebase with strict server-side authorization boundaries.

```mermaid
flowchart TD
    subgraph Client["Client Layer (Browser / Mobile)"]
        PUB["Public Website & 2D Solar Journey<br/>(GSAP + ScrollTrigger + SVG)"]
        CALC["Solar Savings Calculator"]
        CUST["Customer Portal (/portal)"]
        TECH["Technician Portal (/technician)"]
        ADMIN["Admin Dashboard (/admin)"]
        AI["Optional AI Solar Assistant Widget"]
    end

    subgraph Next["Next.js App Router (Server)"]
        RSC["Server Components & Layouts"]
        MW["Middleware (Auth Session, Locale, Security Headers)"]
        API["Route Handlers (/api/v1/*) & Server Actions"]
        RBAC["Auth & RBAC Guard + Object-Level ACL"]
        SVC["Domain Services (Zod Validated)<br/>Quotations, Bookings, Calculator, PDF, Reports"]
    end

    subgraph Data["Data & Storage Layer"]
        MYSQL[("MySQL 8.x Database<br/>(Prisma ORM)")]
        S3[("S3-Compatible Storage<br/>(Bills, Job Photos, PDFs)")]
    end

    subgraph Ext["Configurable External Integrations"]
        EMAIL["Email Provider (Resend / SMTP)"]
        WA["WhatsApp Click-to-Chat"]
        MAPS["Google Maps API"]
        GA["Google Analytics 4"]
        SMS["Optional SMS Provider (LK Gateway)"]
        LLM["Optional AI Provider API"]
        PAY["Optional Payment Gateway (e.g. PayHere)"]
    end

    Client --> MW
    MW --> RSC
    MW --> API
    RSC --> SVC
    API --> RBAC --> SVC
    SVC --> MYSQL
    SVC --> S3
    SVC --> EMAIL
    SVC --> SMS
    SVC --> LLM
    SVC --> PAY
    PUB --> WA
    PUB --> MAPS
    PUB --> GA
```

---

## 2. Core Architectural Principles

1. **Zero Hardcoded Business Facts:** Company name, logo, palette tokens, telephone numbers, WhatsApp number, email, address, service areas, Sri Lankan electricity tariff slabs, solar yield assumptions, and warranty terms live in database settings (`CompanySettings`, `CalculatorSettings`) or `.env`.
2. **Server-Enforced Security:** Every protected route and API handler validates session identity, role permissions, and **object-level ownership** (customers see only their own records; technicians see only assigned jobs).
3. **Graceful Degradation:** Optional integrations (AI assistant, SMS, payment gateway, S3, email) use clean provider interfaces with safe fallbacks so the core platform functions without optional API keys.
4. **Performance-First Motion:** All 2D solar animations run exclusively on GPU-composited properties (`transform`, `opacity`), respect `prefers-reduced-motion`, clean up GSAP ScrollTrigger instances on unmount, and simplify on mobile devices.
5. **Multilingual Foundation (`en` / `ta` / optional `si`):** Localized message dictionaries (`next-intl` or lightweight typed App Router locale routing) with proper Tamil typography (`Noto Sans Tamil`) and `LKR` currency formatting.

---

## 3. Dependency Selection

All dependencies are selected for stability, React 19 / Next.js App Router compatibility, and minimal bundle overhead.

### Runtime Dependencies
| Category | Package | Purpose |
|---|---|---|
| Framework | `next` (15.x LTS / current stable), `react`, `react-dom` | App Router, RSC, Server Actions, Route Handlers |
| Language | `typescript` (`strict: true`) | End-to-end type safety |
| Styling | `tailwindcss`, `clsx`, `tailwind-merge`, `class-variance-authority` | Utility-first design system & theme tokens |
| UI Components | `@radix-ui/*` (via `shadcn/ui`), `lucide-react` | Accessible primitives & consistent iconography |
| Animation | `gsap`, `@gsap/react` | ScrollTrigger timelines, SVG path drawing, parallax |
| Forms & Validation | `react-hook-form`, `@hookform/resolvers`, `zod` | Shared client/server validation schemas |
| Database | `@prisma/client` | Type-safe MySQL ORM & transactions |
| Auth & Security | `bcryptjs` (or `argon2`), `jose`, `otplib` (optional Admin MFA) | Password hashing, signed HTTP-only sessions, TOTP |
| Charts | `recharts` | Calculator savings charts & admin analytics |
| PDF Generation | `@react-pdf/renderer` (or server HTML-to-PDF) | Branded quotation & service report PDFs |
| Dates & Formatting | `date-fns` | Scheduling, conflict checks, localized dates |
| Storage | `@aws-sdk/client-s3`, `@aws-sdk/s3-request-presigner` | S3-compatible uploads & signed URLs |
| Email | `nodemailer` / `resend` | Configurable transactional email adapter |
| i18n | `next-intl` | English, Tamil, and optional Sinhala routing |

### Development & Testing Dependencies
| Category | Package | Purpose |
|---|---|---|
| ORM CLI | `prisma` | Migrations, schema formatting, client generation |
| Unit / Integration | `vitest`, `@testing-library/react`, `@testing-library/jest-dom` | Calculator math, RBAC, booking conflict, API tests |
| E2E & A11y | `@playwright/test`, `@axe-core/playwright` | Cross-browser E2E, responsive viewports, reduced motion, WCAG |
| Linting / Formatting | `eslint`, `eslint-config-next`, `prettier` | Code quality & consistency |
| Seed Execution | `tsx` | TypeScript Prisma seed script runner |

---

## 4. Folder Structure

```text
dilakshan-solar/
├── docs/                          # SRS, Architecture, DB Design, Storyboard, Guides
├── prisma/
│   ├── schema.prisma              # Normalized MySQL schema
│   ├── migrations/                # Versioned SQL migrations
│   └── seed.ts                    # Clearly labeled development sample data
├── public/
│   ├── images/                    # Optimized authentic photography (webp/avif)
│   ├── icons/                     # Brand icons & favicons
│   └── manifest.webmanifest
├── messages/                      # i18n translation bundles
│   ├── en.json
│   ├── ta.json
│   └── si.json                    # Optional Sinhala bundle
├── src/
│   ├── app/
│   │   ├── [locale]/              # Localized routes (en, ta, si)
│   │   │   ├── (public)/          # All 26 public pages
│   │   │   │   ├── page.tsx       # Cinematic 6-scene Homepage
│   │   │   │   ├── about/
│   │   │   │   ├── services/
│   │   │   │   │   ├── residential/
│   │   │   │   │   ├── commercial/
│   │   │   │   │   ├── industrial/
│   │   │   │   │   ├── on-grid/
│   │   │   │   │   ├── off-grid/
│   │   │   │   │   ├── hybrid/
│   │   │   │   │   ├── maintenance/
│   │   │   │   │   └── panel-cleaning/
│   │   │   │   ├── products/
│   │   │   │   │   ├── page.tsx   # Products & Packages
│   │   │   │   │   ├── panels/
│   │   │   │   │   ├── inverters/
│   │   │   │   │   └── batteries/
│   │   │   │   ├── projects/
│   │   │   │   │   ├── page.tsx
│   │   │   │   │   └── [slug]/
│   │   │   │   ├── calculator/
│   │   │   │   ├── quote/
│   │   │   │   ├── book-inspection/
│   │   │   │   ├── book-maintenance/
│   │   │   │   ├── testimonials/
│   │   │   │   ├── faq/
│   │   │   │   ├── blog/
│   │   │   │   │   ├── page.tsx
│   │   │   │   │   └── [slug]/
│   │   │   │   ├── contact/
│   │   │   │   ├── privacy-policy/
│   │   │   │   └── terms/
│   │   │   ├── (auth)/
│   │   │   │   ├── login/
│   │   │   │   ├── register/
│   │   │   │   └── forgot-password/
│   │   │   ├── portal/            # Customer Portal (RBAC: CUSTOMER)
│   │   │   ├── technician/        # Mobile-First Technician Portal (RBAC: TECHNICIAN)
│   │   │   └── admin/             # Admin Dashboard (RBAC: ADMIN / STAFF)
│   │   ├── api/v1/                # REST Route Handlers
│   │   │   ├── auth/
│   │   │   ├── calculator/
│   │   │   ├── enquiries/
│   │   │   ├── quotations/
│   │   │   ├── bookings/
│   │   │   │   ├── inspections/
│   │   │   │   └── maintenance/
│   │   │   ├── installations/
│   │   │   ├── products/
│   │   │   ├── projects/
│   │   │   ├── uploads/
│   │   │   ├── warranties/
│   │   │   ├── payments/
│   │   │   ├── ai-assistant/
│   │   │   └── admin/
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   └── globals.css            # Design tokens & base typography
│   ├── components/
│   │   ├── ui/                    # shadcn/ui accessible components
│   │   ├── layout/                # Header, MobileNav, Footer, LanguageSwitcher
│   │   ├── solar-journey/         # Flagship 2D animation system
│   │   │   ├── SolarJourney.tsx
│   │   │   ├── SunriseScene.tsx
│   │   │   ├── InstallationScene.tsx
│   │   │   ├── EnergyFlowScene.tsx
│   │   │   ├── SavingsScene.tsx
│   │   │   ├── MaintenanceScene.tsx
│   │   │   ├── SustainableFutureScene.tsx
│   │   │   └── illustrations/     # Optimized modular SVG artwork
│   │   ├── calculator/            # Interactive calculator UI & charts
│   │   ├── forms/                 # Quotation wizard & booking forms
│   │   ├── ai-assistant/          # Optional chat widget + FAQ fallback
│   │   └── portals/               # Shared Customer/Technician/Admin UI
│   ├── lib/
│   │   ├── prisma.ts              # Prisma singleton client
│   │   ├── auth.ts                # Session signing, verification, password hashing
│   │   ├── rbac.ts                # Role/permission matrix & ownership guards
│   │   ├── rate-limit.ts          # API rate limiting
│   │   ├── audit.ts               # Audit log writer (redacts secrets)
│   │   ├── config.ts              # Typed env & site configuration
│   │   ├── calculator.ts          # Pure solar calculation engine
│   │   ├── storage.ts             # S3-compatible upload adapter
│   │   ├── mail.ts                # Email notification adapter
│   │   ├── sms.ts                 # Optional SMS adapter
│   │   ├── pdf.ts                 # Quotation & report PDF generator
│   │   └── validators/            # Shared Zod schemas
│   └── types/                     # Shared TypeScript definitions
├── tests/
│   ├── unit/                      # Calculator, RBAC, validators
│   ├── integration/               # API, bookings, uploads, DB integrity
│   └── e2e/                       # Playwright responsive, motion, flows
├── .env.example
├── next.config.ts
├── tsconfig.json
├── tailwind.config.ts
└── package.json
```

---

## 5. Security & Data Protection Architecture

- **Authentication:** HTTP-only, `Secure` (production), `SameSite=Lax` signed session cookies backed by server-side validation. Password hashing via `bcryptjs` (cost >= 12). Optional TOTP MFA for Admin accounts.
- **Authorization (RBAC + ACL):** Server-side middleware and per-handler permission checks verify both role permissions and record ownership (e.g., `booking.customerId === session.customerId` or `assignment.technicianId === session.technicianId`).
- **Input & Upload Security:** All API payloads parsed with strict Zod schemas. Uploaded electricity bills and inspection photos validate MIME type, file extension, size limits, and are stored outside the public webroot using randomized object keys in S3-compatible storage (with short-lived signed download URLs).
- **Database Safety:** Prisma parameterized queries prevent SQL injection. Booking slot conflicts are prevented inside `$transaction` blocks.
- **Rate Limiting & Headers:** In-memory/Redis-ready sliding-window rate limits on auth, enquiry, AI, and upload endpoints. Security headers (`Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy`, `Strict-Transport-Security`) configured in `next.config.ts`.
- **No Sensitive Leakage:** Pino/structured logging redacts passwords, tokens, session cookies, and payment payloads. No credit/debit card details are ever stored.
