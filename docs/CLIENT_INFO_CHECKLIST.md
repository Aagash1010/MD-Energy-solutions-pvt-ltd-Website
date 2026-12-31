# Missing Client Information Checklist

Please confirm or supply the following items before production launch. Until supplied, the platform uses **clearly labeled, editable placeholders** stored in `CompanySettings`, `CalculatorSettings`, and seed data.

## 1. Branding & Legal Identity
- [ ] Official registered company name & tagline
- [ ] Final vector logo (light & dark variants) and favicon
- [ ] Confirmed brand color palette (default uses `#073B2A`, `#16A34A`, `#FFC928`, `#0B1628`, `#F7FAF8`, `#DDF3FF`)
- [ ] Company registration number, tax/VAT number (if applicable)
- [ ] Approved Privacy Policy & Terms and Conditions legal copy
- [ ] Confirmation of whether the quotation CTA may say **"Free"** (e.g., "Get a Free Quotation")

## 2. Contact & Service Area
- [ ] Primary telephone number(s) (`+94 ...`)
- [ ] Official WhatsApp Business number
- [ ] Business email(s) (sales, support, admin notifications)
- [ ] Office address & Google Maps coordinates
- [ ] Business operating hours
- [ ] Districts / provinces served across Sri Lanka
- [ ] Social media profile URLs

## 3. Services, Products & Pricing
- [ ] Enabled service categories (Residential, Commercial, Industrial, On-Grid, Off-Grid, Hybrid, Maintenance, Panel Cleaning)
- [ ] Product brands carried (panels, inverters, batteries) with SKUs, specs, and warranty years
- [ ] Indicative package pricing (LKR) or confirmation to display "Request Quote" instead of prices
- [ ] Standard quotation validity period, payment milestones, and warranty terms for PDF templates

## 4. Solar Calculator Assumptions (Sri Lanka)
- [ ] Current CEB / LECO electricity tariff slabs (or preferred simplified calculation model)
- [ ] Regional peak sun hours / yield factor per kWp
- [ ] Default shading/system loss percentage & self-consumption vs export assumptions
- [ ] Net metering / Net accounting / Net Plus export rate (LKR/kWh)
- [ ] Indicative per-kW installation costs (On-Grid, Hybrid, Off-Grid) and battery cost per kWh

## 5. Content, Trust & Media
- [ ] Authentic high-resolution photos of completed installations and team (no stock photos for real project claims)
- [ ] Verified project details (location, capacity, system type, completion date)
- [ ] Verified certifications, memberships, and partner logos (only real, approved badges)
- [ ] Approved customer testimonials (with customer consent)
- [ ] Approved FAQ answers (also used as the sole knowledge base for the optional AI assistant)

## 6. Localization
- [ ] Confirmation of required launch languages (English, Tamil, optional Sinhala)
- [ ] Client review/approval of translated copy before production launch

## 7. Third-Party Integrations & Hosting
- [ ] MySQL 8.x hosting provider & backup bucket credentials (S3-compatible)
- [ ] Email provider (SMTP / Resend) sender domain & SPF/DKIM setup
- [ ] Optional: SMS gateway credentials (Sri Lankan provider)
- [ ] Optional: Google Maps API key & Google Analytics 4 Measurement ID
- [ ] Optional: AI API key for Solar Assistant
- [ ] Optional: Payment gateway merchant account (e.g., PayHere)
- [ ] Production domain name & DNS access
