# V3.0 Photorealistic Architectural Plan & Asset Roadmap

> **Company:** MD Energy Solutions (Pvt) Ltd — *Clean Energy, Trusted Solutions.*  
> **Status:** V3.0 Architecture Audit & Upgrade Plan

---

## 1. Honest Audit of Existing Project (V2.0 → V3.0)

| Area | Current State | Limitation / Bottleneck | V3.0 Upgrade |
|---|---|---|---|
| **3D House Model** | Basic procedural box geometry (`SolarHouseModel.tsx`) | Flat materials, simple shapes; lacks architectural depth, mullions, balcony, driveway, and realistic PBR textures | Full-scale **two-storey contemporary Sri Lankan residence** with procedural `CanvasTexture` PBR maps (plaster, teakwood, roof seam, pavers, PV cell grid) + drop-in `public/models/house.glb` support |
| **Solar Panels** | Solid dark rectangles | No visible silicon cell grid, silver busbars, clearcoat glass reflection, or realistic frame thickness | High-res procedural **monocrystalline PV texture** + `meshPhysicalMaterial` clearcoat reflection + anodized aluminum frame + progressive placement |
| **Continuity & Stages** | Panels appeared early; miniature city popped in at end | Felt like a concept diorama rather than a real installation on one property | **One continuous, full-scale property** across all stages: Before → Inspection → Design Grid → Mounting → Panel Install → Integration → Commissioning → Golden-Hour Completed → Maintenance |
| **Lighting** | Basic ambient + directional light | No HDRI/environment reflections for glass & PV panels | `<Environment>` + `<Lightformer>` sky dome + ACESFilmic tone mapping + daylight → golden-hour transition |
| **Asset Limitation (Honest Disclosure)** | No commissioned `.glb` architectural file present in workspace | Browser-generated procedural geometry **cannot match a cinema-grade Blender/V-Ray architectural scan** | Documented GLB acquisition & modeling plan below; V3.0 prototype is engineered for instant GLB drop-in |

---

## 2. Eight-Stage Installation Storyboard & Camera Direction

| Stage | Progress | Camera Framing | Scene State | Overlay Copy |
|---|---|---|---|---|
| **0 · Before Installation** | `0.00–0.12` | Wide architectural establishing shot (`[-11, 3.2, 14]`) | Completed modern house, **no solar panels**, natural daylight | *Transform Your Home with Solar Energy* |
| **1 · Site Assessment** | `0.12–0.24` | Smooth dolly closer toward roof edge (`[-5.5, 4.6, 10]`) | Subtle architectural roof outline highlighting assessment zone | *Professional Site Assessment* |
| **2 · System Design** | `0.24–0.36` | Elevated rooftop 3/4 view (`[2.2, 8.2, 9.2]`) | Transparent blueprint grid & proposed panel outlines | *System Design & Layout* |
| **3 · Mounting Structure** | `0.36–0.49` | Mid-range side roof angle (`[5.2, 5.4, 6.2]`) | Blueprint fades; anodized aluminum rails & brackets animate into alignment | *Professional Solar Mounting* |
| **4 · Panel Installation** | `0.49–0.65` | Detailed rooftop sweep (`[-3.8, 5.0, 5.8]` → `[3.6, 5.2, 5.5]`) | PBR monocrystalline PV panels glide smoothly onto rails in sequence | *Precision Solar Panel Installation* |
| **5 · System Integration** | `0.65–0.77` | Equipment wall close-up (`[6.8, 2.3, 4.2]`) | Realistic inverter, isolator enclosure, optional battery + subtle energy flow | *Solar System Integration* |
| **6 · Commissioning** | `0.77–0.86` | Balanced side-front angle (`[6.0, 2.9, 8.2]`) | Inverter LED active + illustrative monitoring status overlay | *Monitoring & Commissioning* |
| **7 · Completed Home** | `0.86–0.94` | Hero golden-hour pullback (`[-11.5, 3.6, 14.2]`) | Same exact house in warm **golden-hour light**, interior lights glowing | *Your Home. Powered by the Sun.* |
| **8 · Maintenance** | `0.94–1.00` | Close panel inspection angle (`[2.4, 5.3, 5.0]`) | Subtle dust film gently clears, restoring crisp glass reflections | *Keep Your Solar System Performing at Its Best* |

---

## 3. True Photorealistic Asset Acquisition / Modeling Plan

To progress from the V3.0 procedural PBR prototype to **true architectural-visualization photorealism**, supply or commission:

| Asset File | Target Location | Spec / Compression |
|---|---|---|
| Contemporary Sri Lankan House | `public/models/house.glb` | Real-world meters, separated `Roof_Base` mesh, Draco compressed (`< 6 MB`), 2K KTX2 textures |
| Monocrystalline PV Panel | `public/models/solar-panel.glb` | Detailed cell array, junction box, anodized frame (`< 400 KB`) |
| Solar Inverter & Battery | `public/models/inverter.glb`, `battery.glb` | Brand-neutral manufactured enclosures with screen decal (`< 800 KB`) |
| Sky HDRI (Day + Golden Hour) | `public/hdri/sky-day.hdr`, `sky-golden.hdr` | 1K–2K equirectangular CC0 HDRI (e.g., Poly Haven) |
| Architectural Fallback Renders | `public/images/stages/stage-0..8.webp` | 1920px WebP renders of the exact same camera angles for non-WebGL devices |

---

## 4. Performance Optimization Plan
- Dynamic `ssr: false` loading of the 3D bundle; initial hero HTML renders immediately.
- Adaptive `dpr` (`[1, 1.5]` desktop, `[1, 1.25]` mobile) and `PCFSoftShadowMap` at `2048px`.
- Memoized procedural `CanvasTexture`s generated once on mount and properly disposed on unmount.
- Single persistent WebGL `<Canvas>` — zero model swapping between stages.
- Graceful 2D fallback (`StaticSceneFallback`) for `prefers-reduced-motion` or missing WebGL.
