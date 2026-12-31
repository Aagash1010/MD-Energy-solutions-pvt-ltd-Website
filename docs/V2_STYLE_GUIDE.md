# V2.0 Visual Identity & Style Guide — MD Energy Solutions (Pvt) Ltd

## 1. Primary Colour Palette

| Token Name | Hex | CSS / Tailwind Role |
|---|---|---|
| Midnight Navy | `#07141F` | Hero dawn sky, deep technical scenes, footer background |
| Deep Forest Green | `#073D32` | Primary corporate brand surface, headings on light, dark accents |
| Emerald Green | `#16C784` | Active solar energy, success indicators, primary interactive accent |
| Solar Gold | `#FFCA48` | Sunlight, rays, primary dark-bg CTA, active highlights |
| Off White | `#F8FAF7` | Clean editorial page surface |
| Sky Blue | `#DDF3FF` | Daylight atmosphere, soft info surfaces |
| Charcoal | `#17212B` | Body text, crisp high-contrast UI |

## 2. Typography & Multilingual Support

- **Display / Headlines:** Bold editorial sans (`Plus Jakarta Sans` fallback stack), tight tracking (`-0.02em` to `-0.03em`).
- **Body:** Comfortable reading size (`16px` base, `1.6` line-height), max prose width `65ch`.
- **Numbers & KPIs:** Tabular numerals (`font-variant-numeric: tabular-nums`) for smooth live calculator updates.
- **Tamil Support:** `Noto Sans Tamil` / `Nirmala UI` / `Latha` fallback stack with extra line-height headroom so diacritics never clip.

## 3. UI & Motion Principles

- **Four Primary Conversion Actions:** (1) Request a Quotation, (2) Calculate Solar Savings, (3) Book a Site Inspection, (4) Book Solar Maintenance.
- **Restrained Surfaces:** Clean subtle borders (`1px solid #D8E4DD`), generous whitespace, selective glassmorphism *only* over dark cinematic 3D backdrops.
- **Motion Discipline:** GPU-composited transforms/opacity; subtle staggered reveals; zero hover-only critical information; automatic `prefers-reduced-motion` static mode.
