# Software Requirements Specification (SRS)

> **Project:** Dilakshan Solar — Installation & Maintenance Business Platform  
> **Version:** 1.0 (Phase 01 Baseline)  
> **Target Market:** Sri Lanka (LKR currency, CEB/LECO context, English & Tamil default, optional Sinhala)

---

## 1. Purpose & Scope

This platform serves two integrated goals:
1. **Customer Acquisition & Education:** A premium, scroll-animated web experience explaining solar energy through original 2D visuals, showcasing products/services/projects, offering a transparent solar savings calculator, and capturing qualified quotation, inspection, and maintenance requests.
2. **Operations & Business Management:** Secure role-based portals for **Customers**, **Technicians**, and **Administrators/Staff** covering the full lifecycle from enquiry through inspection, quotation, installation, warranty, and recurring maintenance.

---

## 2. User Roles & RBAC Matrix

| Capability | Public Visitor | Customer | Technician | Staff / Manager | Admin / Super Admin |
|---|:---:|:---:|:---:|:---:|:---:|
| Browse public pages, products, projects, blog | Yes | Yes | Yes | Yes | Yes |
| Use Solar Savings Calculator | Yes | Yes | Yes | Yes | Yes |
| Submit quotation / inspection / maintenance request | Yes | Yes | — | — | — |
| View own enquiries, quotations, bookings, warranties | — | Own only | — | All | All |
| Download own PDF quotations & receipts | — | Own only | — | All | All |
| View assigned jobs, checklists, upload job photos | — | — | Assigned only | All | All |
| Update job status & submit completion report | — | — | Assigned only | All | All |
| Manage customers, enquiries, quotations, PDFs | — | — | — | Yes | Yes |
| Schedule bookings & assign technicians | — | — | — | Yes | Yes |
| Manage products, packages, projects, CMS, blog, FAQ | — | — | — | Limited | Yes |
| Manage users, roles, settings, tariffs, audit logs | — | — | — | — | Yes |

---

## 3. Functional Requirements

### FR-01: Cinematic 2D Scroll-Driven Homepage
- Six scroll-synchronized scenes (`SunriseScene`, `InstallationScene`, `EnergyFlowScene`, `SavingsScene`, `MaintenanceScene`, `SustainableFutureScene`) using GSAP ScrollTrigger + SVG + CSS transforms.
- Reversible on upward scroll; never blocks native scrolling or uses forced scroll snapping.
- Provides static, accessible fallback when `prefers-reduced-motion: reduce` is active.

### FR-02: Public Website (26 Configurable Pages)
- Home, About, Residential Solar, Commercial Solar, Industrial Solar, On-Grid, Off-Grid, Hybrid, Solar Maintenance, Panel Cleaning, Products & Packages, Solar Panels, Inverters, Batteries, Completed Projects, Project Details, Solar Savings Calculator, Request a Quotation, Book a Site Inspection, Book Maintenance, Customer Testimonials, FAQ, Blog & Solar Education, Contact Us, Privacy Policy, Terms & Conditions.
- Product and service categories can be enabled/disabled via database settings.

### FR-03: Solar Savings Calculator
- Inputs: monthly kWh, monthly bill (LKR), location/district, rooftop area (sq.ft/m²), system type (on-grid / off-grid / hybrid), battery preference, tariff category.
- Outputs: recommended kWp capacity, estimated monthly & annual generation, estimated savings, indicative cost range, estimated payback period, direct handoff to quotation wizard.
- All tariff slabs, solar irradiation yield factors, shading losses, self-consumption ratios, and export rates are admin-configurable in `CalculatorSettings`.
- Explicit disclaimer: estimates are non-guaranteed and require professional site inspection.

### FR-04: Quotation Management
- Multi-step quotation request wizard with optional electricity bill upload.
- Generates unique reference ID (e.g., `DS-QT-2026-0001`).
- Tracks lifecycle: `NEW` -> `UNDER_REVIEW` -> `INSPECTION_SCHEDULED` -> `QUOTATION_PREPARED` -> `QUOTATION_SENT` -> `ACCEPTED` / `REJECTED` / `EXPIRED`.
- Admin creates itemized quotations and generates branded PDF documents.

### FR-05: Installation & Site Inspection Booking
- Date/time slot picker respecting availability and preventing conflicting confirmed bookings via DB transactions.
- Full workflow: Enquiry -> Site Inspection -> Quotation -> Approval -> Installation Scheduled -> Installation Completed -> After-Sales Support.
- Supports rescheduling, cancellation, technician assignment, and notification history.

### FR-06: Solar Maintenance Booking
- Supports panel cleaning, system inspection, inverter troubleshooting, battery inspection, preventive maintenance, repair requests, and annual maintenance contracts (AMC).
- Captures installed system details, reported issues, and optional photos.
- Produces service history, completion reports, and reminder scheduling.

### FR-07: Customer Portal (`/portal`)
- Registration, login, profile & saved property management.
- View installation progress, quotations, bookings, maintenance history, service documents, warranties, notifications, and submit support tickets.

### FR-08: Technician Portal (`/technician`)
- Mobile-first workspace: today's assignments, upcoming appointments, required customer/property info, inspection/installation/maintenance checklists, job notes, before/after photo uploads, completion reports, customer acknowledgement, and map navigation link.

### FR-09: Admin Dashboard (`/admin`)
- Overview metrics computed strictly from real DB records (no fabricated numbers): new enquiries, pending quotations, upcoming installations/maintenance, conversion rate, completed projects, technician workload, recorded revenue.
- CRUD modules for all core entities plus audit log viewer and company/calculator settings.

### FR-10: Optional AI Solar Assistant
- Grounded strictly in approved company FAQs and knowledge base.
- Never invents prices, warranties, or guarantees; never accesses customer records or admin data.
- Falls back cleanly to FAQ / contact form when `AI_PROVIDER_API_KEY` is not configured.

---

## 4. Non-Functional Requirements

| Category | Requirement |
|---|---|
| **Responsive Viewports** | Tested across 320px, 375px, 390px, 430px, 768px, 1024px, 1280px, 1440px, 1920px; zero horizontal overflow |
| **Accessibility** | WCAG 2.1 AA contrast, semantic landmarks, keyboard navigation, `prefers-reduced-motion`, readable text during scroll transitions |
| **Performance** | GPU-composited animations (`transform`/`opacity`), lazy-loaded below-the-fold SVG/images, minimal JS payload, simplified mobile animations |
| **Security** | Server-side RBAC + object-level ACL, hashed passwords, Zod validation, safe uploads, rate limiting, CSRF protection, audit logging, HTTPS |
| **SEO** | Dynamic metadata, Open Graph, XML sitemap, `robots.txt`, canonical URLs, JSON-LD `LocalBusiness` & `Service` schema |
| **Localization** | English & Tamil default (with `Noto Sans Tamil`), optional Sinhala; `LKR` currency and Sri Lankan phone formats (`+94`) |
| **Reliability** | Transactional bookings, documented DB backup/restore procedures, graceful handling of optional external APIs |

---

## 5. Key API Endpoints (Planned `/api/v1`)

- **Auth:** `POST /auth/register`, `POST /auth/login`, `POST /auth/logout`, `GET /auth/me`
- **Public:** `POST /calculator/estimate`, `GET /products`, `GET /projects`, `GET /faqs`, `GET /blog`, `POST /enquiries`
- **Bookings:** `GET /bookings/slots`, `POST /bookings/inspections`, `POST /bookings/maintenance`, `PATCH /bookings/[id]`
- **Customer:** `GET /portal/summary`, `GET /portal/quotations`, `GET /portal/quotations/[id]/pdf`, `GET /portal/warranties`, `POST /portal/tickets`
- **Technician:** `GET /technician/assignments`, `PATCH /technician/assignments/[id]`, `POST /technician/reports`
- **Uploads:** `POST /uploads/presign`, `GET /uploads/[id]` (auth + ownership checked)
- **Admin:** `GET /admin/metrics`, `CRUD /admin/quotations`, `CRUD /admin/products`, `CRUD /admin/projects`, `CRUD /admin/users`, `GET /admin/audit-logs`, `PATCH /admin/settings`
- **AI Assistant:** `POST /ai-assistant/chat` (rate-limited, falls back gracefully)
