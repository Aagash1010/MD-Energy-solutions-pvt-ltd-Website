# V2.0 3D Asset Requirements & Licensing Policy

## 1. Licensing Rule
All 3D models, textures, and HDRIs must be **original procedural geometry**, **client-owned**, or **permissively licensed (CC0 / MIT / commercial-use verified)**. Unlicensed downloads are strictly prohibited.

## 2. Prototype vs. Production Asset Pipeline

| Asset | Prototype (Phase 03) | Optional Production Upgrade (Blender `.glb`) | Target Budget |
|---|---|---|---|
| Modern Residential House | Original procedural R3F architectural mesh | Custom GLB with baked AO | <= 800 KB (Draco) |
| Solar Panel Module & Rail | Instanced procedural glass + metallic frame | Detailed cell grid texture / KTX2 | <= 250 KB |
| Hybrid Inverter & Battery Unit | Clean procedural wall-mount geometry | Brand-neutral GLB | <= 300 KB |
| Trees & Landscaping | Instanced low-poly stylized foliage | Optimized botanical GLB | <= 400 KB |
| Commercial & Industrial Buildings | Procedural modular rooftop blocks | Custom GLB | <= 500 KB |
| Sustainable Community Props (Roads, EV node) | Instanced low-poly scene | Custom GLB | <= 500 KB |
| Environment Lighting | Procedural `<Environment>` / lightformer rig | Compressed `.hdr` (256–512px) | <= 300 KB |

## 3. Optimization Targets
- Total initial 3D chunk lazy-loaded **after** hero text renders.
- Prefer **Draco mesh compression** and **KTX2 textures** for any future external GLB assets.
- Keep draw calls low via `THREE.InstancedMesh` for repeated panels, trees, and energy particles.
