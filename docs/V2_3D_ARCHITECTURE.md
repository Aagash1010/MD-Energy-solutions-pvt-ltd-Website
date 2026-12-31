# V2.0 3D Architecture — "The Journey of Sunlight"

> **Company:** MD Energy Solutions (Pvt) Ltd  
> **Slogan:** Clean Energy, Trusted Solutions.  
> **Status:** V2.0 Phase 01 — Architecture & Planning (Preserves all existing V1 working routes and brand assets)

---

## 1. Existing Workspace Preservation Audit

| Existing Asset | Status | Action in V2.0 |
|---|---|---|
| Brand & Logo (`public/images/md-energy-logo.jpg`, `src/lib/config.ts`) | Verified & Approved | **Preserve** as primary identity |
| Design Tokens & Layout (`SiteHeader`, `SiteFooter`, `WhatsappFab`, `PageShell`) | Verified & Approved | **Upgrade** tokens to V2.0 palette (`#07141F`, `#073D32`, `#16C784`, `#FFCA48`, `#F8FAF7`, `#DDF3FF`, `#17212B`) |
| 26 Public Pages (`src/app/*`, `35/35` SSG green) | Verified & Approved | **Preserve** and enhance with V2.0 styling + 3D embeds where appropriate |
| Pure Solar Calculator (`src/lib/calculator.ts`) | Verified & Approved | **Preserve** and extend for V2.0 tariff/location/roof inputs |
| Current 2D `SolarJourney` (`src/components/solar-journey/*`) | Verified & Approved | **Retain as `StaticSceneFallback` / lightweight fallback** for non-WebGL & reduced-motion devices |
| Git Repo (`MD-Energy-solutions-pvt-ltd-Website`) | Connected | Continue incremental commits per phase |

---

## 2. 3D Rendering & Scroll Synchronization Architecture

```mermaid
flowchart TD
    PAGE["Homepage (/)<br/>Native Browser Scrolling"] --> DETECT["Capability Detector<br/>(WebGL + reduced-motion + viewport)"]
    DETECT -->|WebGL OK & Motion Allowed| EXP["SolarExperience.tsx<br/>(Dynamic import, ssr: false)"]
    DETECT -->|No WebGL / Reduced Motion / Low-Power| FALLBACK["StaticSceneFallback.tsx<br/>(Existing accessible 2D SVG SolarJourney)"]

    subgraph CanvasLayer["Persistent R3F Canvas (Fixed / Sticky Stage)"]
        SC["SolarCanvas.tsx<br/>(dpr: [1, 1.75], antialias, ACESFilmic)"]
        SM["SceneManager.tsx<br/>(Visibility pause + scene progress state)"]
        CC["CameraController.tsx<br/>(GSAP-driven position & lookAt rig)"]
        ST["ScrollTimeline.tsx<br/>(GSAP ScrollTrigger scrub: 0.6, reversible)"]
    end

    subgraph Scenes["Modular 3D Scene Components"]
        S1["SunriseScene (Dawn -> Daylight)"]
        S2["SolarHouseModel & SolarInstallationScene"]
        S3["EnergyFlowScene (Cutaway + Particles)"]
        S4["MaintenanceScene (Dust -> Clean)"]
        S5["SustainableCityScene (Community Pullback)"]
    end

    EXP --> SC --> SM
    SM --> CC
    SM --> ST
    SM --> Scenes
    EXP --> OVERLAY["Accessible HTML Storytelling Overlays<br/>(Headlines, Hotspots, CTAs, Calculator UI)"]
```

---

## 3. Core Technical Rules

1. **Single Persistent WebGL Canvas:** Mount one `<Canvas>` inside `SolarExperience.tsx` to avoid WebGL context exhaustion across scenes.
2. **No Scroll Hijacking:** Native browser scrolling drives a single `progress` ref (0 -> 1) via `GSAP ScrollTrigger`. All headlines, CTAs, and navigation remain clickable HTML DOM elements above the canvas.
3. **Zero Blocking Initial Load:** HTML hero copy, navigation, and a lightweight CSS/poster backdrop render immediately before R3F initializes.
4. **Procedural-First + Replaceable GLB Pipeline:** Start Phase 03 with lightweight, original **procedural Three.js geometry** (modern architectural house, tilted solar panels with metallic frames, sun/sky dome, stylized trees, energy conduit tubes, miniature city) so there are zero unlicensed downloads and instant bundle performance. Every model exposes a clean wrapper so client-approved Blender `.glb` assets can drop in later without changing camera or scroll code.
5. **Strict Accessibility & Fallback:** Automatically switch to the existing 2D SVG `SolarJourney` when `prefers-reduced-motion: reduce`, WebGL is unavailable, or a user toggles "Reduced Effects".
6. **Device Pixel Ratio & Mobile Budgets:** Clamp `dpr` to `[1, 1.5]` on desktop and `[1, 1.25]` on mobile; pause `frameloop` when the tab is hidden or scrolled past the 3D stage.

---

## 4. V2.0 Frontend Dependency Additions (Phase 03 Prototype)

| Package | Version Strategy | Responsibility |
|---|---|---|
| `three` | Stable LTS compatible with R3F | Core WebGL 3D engine |
| `@react-three/fiber` | v9.x (React 19 compatible) | Declarative Three.js renderer |
| `@react-three/drei` | v10.x (React 19 compatible) | Helpers (`Environment`, `Html`, `ContactShadows`, `OrbitControls`, `useGLTF`) |
| `@types/three` | Matching `three` major | Strict TypeScript definitions |

*Note: We intentionally keep `gsap` + `ScrollTrigger` as our sole scroll-timeline engine (no competing scroll libraries).*
