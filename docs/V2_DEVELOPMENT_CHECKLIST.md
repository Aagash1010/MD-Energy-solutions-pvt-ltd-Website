# V2.0 Phased Development Checklist

| Phase | Scope | Status | Verification Gate |
|---|---|---|---|
| **01** | Requirements, SRS, V2.0 Architecture, Style Guide, 7-Scene 3D Storyboard, Assets, DB Design | **Completed** | All V1 + V2 planning docs created & workspace audited |
| **02** | Creative Direction & UI/UX Token Upgrade (V2.0 palette, logo, slogan *"Clean Energy, Trusted Solutions."*, header/footer polish) | **Completed** | `typecheck` & `lint` green |
| **03** | Isolated 3D Prototype (R3F + Three.js + Drei: Sunrise, House, Energy Flow, Scroll Camera, Mobile/WebGL Fallback) | **Completed** | Built at `/prototype-3d`; `typecheck`, `lint`, webpack compile green |
| **04** | Full 7-Scene Homepage Integration (*The Journey of Sunlight* + accessible overlays + hotspots) | **Ready / Next** | Desktop/mobile scroll & reverse-scroll verified |
| **05** | Public Website Audit & Enhancement (All 27 routes aligned with V2.0 design system + `/packages` route) | Pending | All routes prerendered & responsive (320–1920px) |
| **06** | Backend & Database (Prisma MySQL 31-model schema, migrations, dev seed, Auth/RBAC/ACL, REST APIs) | Pending | API integration, auth & booking conflict tests |
| **07** | Customer Workflows (Full calculator, DB-backed quote wizard, inspection/maintenance bookings, Customer Portal `/portal`) | Pending | E2E quote & booking flows |
| **08** | Business Management (Admin Dashboard `/admin` + PDF quotations + mobile-first Technician Portal `/technician`) | Pending | RBAC boundary & real DB metric tests |
| **09** | Integrations (Optional AI assistant w/ FAQ fallback, Email/SMS adapters, S3 uploads, GA4, Maps, Payment adapter) | Pending | Graceful fallback tests |
| **10** | QA & Production Launch (Playwright E2E, axe-core a11y, reduced-motion, security review, deploy & handover guides) | Pending | Green suite + production build |
