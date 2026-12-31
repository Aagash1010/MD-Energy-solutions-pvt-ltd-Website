# 2D Animation Storyboard — "From Sunlight to a Sustainable Future"

> **Technology:** GSAP + ScrollTrigger + Layered Inline SVG + GPU CSS Transforms (`transform`, `opacity`)  
> **Core Rules:** Scroll-reversible, zero forced scroll snapping, native scroll preserved, `prefers-reduced-motion` static fallback, simplified mobile animation layer count.

---

## Color Palette & Visual Tone

| Token | Hex | Role |
|---|---|---|
| Deep Forest Green | `#073B2A` | Deep ground, silhouettes, primary dark sections |
| Solar Green | `#16A34A` | Active energy, foliage, primary brand accent |
| Solar Yellow | `#FFC928` | Sunlight, rays, energy particles, highlights |
| Midnight Navy | `#0B1628` | Dawn sky, technical diagram backdrops |
| Soft White | `#F7FAF8` | Daylight surface, clean UI cards |
| Sky Blue | `#DDF3FF` | Midday sky gradient, fresh air atmosphere |

---

## Scene-by-Scene Storyboard

### Scene 01 — Sunrise and Energy (`SunriseScene.tsx`)
- **Duration / Scroll Length:** ~120vh (subtle pinned hero parallax on desktop; natural flow on mobile)
- **SVG Layers (back to front):**
  1. Sky backdrop gradient (`#0B1628` -> `#1E4D45` -> `#DDF3FF`)
  2. Solar disc + concentric radial glow rings (`#FFC928`)
  3. Distant mountain ridge (0.15x parallax)
  4. Midground hill silhouette + drifting clouds (0.3x parallax)
  5. Modern Sri Lankan residential house silhouette (0.5x parallax)
  6. Foreground tropical foliage & palm silhouettes (0.85x parallax)
- **Scroll Choreography:**
  - Sun rises smoothly along Y axis with gentle opacity glow expansion.
  - Sky opacity crossfade shifts from dawn to warm morning daylight.
  - Cloud layers drift horizontally in opposite subtle speeds.
  - Headline **"Power Your Future with Solar Energy"**, primary CTA (**"Request a Quotation"** / configurable "Free"), and secondary CTA (**"Explore Solar Solutions"**) fade and lift naturally.

### Scene 02 — Solar Panel Installation (`InstallationScene.tsx`)
- **Duration / Scroll Length:** ~150vh
- **Composition:** Smooth vector zoom/pan framing the modern pitched rooftop.
- **Scroll Choreography:**
  - Mounting rails draw onto the roof via `stroke-dashoffset`.
  - Solar panel modules slide and settle into the array in a staggered sequence.
  - Stylized 2D technician vectors appear with safety gear and subtle pose reveal.
  - Sunlight beam strokes cascade diagonally across the completed array with soft specular sheen.
  - Compact service callouts highlight **Residential**, **Commercial**, and **Industrial** installations.

### Scene 03 — Interactive Energy Flow (`EnergyFlowScene.tsx`)
- **Duration / Scroll Length:** ~130vh + interactive mode tabs (**On-Grid** / **Off-Grid** / **Hybrid**)
- **Diagram Path:**
  `Sunlight` → `Solar Panels` → `Inverter` → `Home Appliances`
  - **On-Grid:** Adds bidirectional path to `National Grid` (import/export indicator).
  - **Off-Grid:** Adds `Battery Storage` branch; hides grid export path.
  - **Hybrid:** Enables both `Battery Storage` and `National Grid` branches.
- **Scroll & Loop Choreography:**
  - SVG light particles travel along active `<path>` conduits synchronized with mode state.
  - Inverter status LED activates; battery bars animate charge level when enabled.
  - Home interior windows and appliance icons illuminate smoothly.
  - Short educational labels explain DC → AC conversion clearly even when motion is disabled.

### Scene 04 — Solar Savings (`SavingsScene.tsx`)
- **Duration / Scroll Length:** Non-pinned interactive section with scroll-in entrance
- **Visuals:**
  - Animated electricity bill gauge transitioning smoothly based on actual calculator inputs.
  - Clean bar/area generation chart (Recharts) comparing estimated monthly yield vs consumption.
  - Indicative system capacity roof indicator & optional battery toggle.
- **Integrity Rule:** Every figure derives strictly from user inputs and admin-configured `CalculatorSettings`. No fabricated savings guarantees.

### Scene 05 — Solar Maintenance (`MaintenanceScene.tsx`)
- **Duration / Scroll Length:** ~120vh + interactive Before/After slider
- **Composition:** Close-up tilted solar array showing subtle dust particles and technician with soft-brush/water-feed inspection tool.
- **Scroll Choreography:**
  - Dust overlay layer translates/fades away along a sweeping cleaning beam synced to scroll progress (and controllable via the accessible Before/After handle).
  - Maintenance checklist ticks animate into confirmed state (inspection, cleaning, inverter check, thermal/wiring check).
  - System health indicator pulses steady green (without claiming unverified efficiency percentages).
  - CTA: **"Schedule Solar Maintenance"**.

### Scene 06 — Sustainable Future (`SustainableFutureScene.tsx`)
- **Duration / Scroll Length:** ~110vh
- **Composition:** Wide-angle vector community vista: solar-roofed homes, commercial building, lush greenery, clean sky, and optional EV charging node.
- **Scroll Choreography:**
  - Horizon expands subtly via scale transform; clouds glide peacefully; community windows and trees brighten in warm daylight.
  - Closing headline: **"Start Your Solar Journey Today"**
  - Action cluster: **Request a Quotation**, **Book a Site Inspection**, **Contact Us**.

---

## Performance & Accessibility Checklist

- Wrap all GSAP animations inside `gsap.context()` via `useGSAP()` and kill all triggers cleanly on unmount.
- Guard animations with `window.matchMedia('(prefers-reduced-motion: reduce)')`; when active, render the completed, readable keyframe state immediately.
- On viewports `< 768px`, disable heavy SVG filter blurs and parallax pinning so scrolling remains effortless on mid-range mobile devices.
- Keep inline SVG paths clean and optimized; lazy-load scenes below Scene 01.
- Never hide headlines, CTAs, or educational text behind opacity-0 states without a visible fallback.
