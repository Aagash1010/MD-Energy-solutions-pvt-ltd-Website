# Asset Sources, Licenses & Media Upgrade Guide

> **Company:** MD Energy Solutions (Pvt) Ltd — *Clean Energy, Trusted Solutions.*

## 1. Visual Architecture Decision
Low-poly procedural Three.js house models have been **retired from active customer-facing routes** and replaced with a **photorealistic editorial & documentary storytelling experience** powered by GSAP ScrollTrigger, high-resolution local imagery, and optional HTML5 `<video>` scroll-scrub chapters.

## 2. Active Local Prototype Assets (`public/media/images/`)
The following original, high-resolution architectural and documentary visuals are generated locally for development prototype preview so the site contains **zero broken hotlinks, zero watermarks, zero licensing risk, and consistent visual quality**:

| File | Stage | Source & License |
|---|---|---|
| `stage-01-hero-house.jpg` | Stage 01 — Real House Introduction (Before Solar) | Original AI-generated architectural visual (prototype — replace with real client photography before claiming as completed MD Energy project) |
| `stage-02-inspection.jpg` | Stage 02 — Professional Site Inspection | Original AI-generated documentary visual (prototype) |
| `stage-04-mounting.jpg` | Stage 04 — Rooftop Preparation & Mounting | Original AI-generated documentary visual (prototype) |
| `stage-05-panel-install.jpg` | Stage 05 — Solar Panel Installation | Original AI-generated documentary visual (prototype) |
| `stage-06-integration.jpg` | Stage 06 — Inverter & Battery Integration | Original AI-generated architectural visual (prototype) |
| `stage-07-commissioning.jpg` | Stage 07 — Testing & Commissioning | Original AI-generated documentary visual (prototype) |
| `stage-08-completed-home.jpg` | Stage 08 — Completed Solar-Powered Home (Golden Hour) | Original AI-generated architectural aerial visual (prototype) |
| `stage-09-maintenance.jpg` | Stage 09 — Professional Solar Maintenance | Original AI-generated documentary visual (prototype) |

> **Important Disclosure:** None of these prototype visuals are represented as completed MD Energy Solutions customer projects. Replace them with verified MD Energy before/during/after photography or video of real installations prior to production claims.

## 3. Client-Supplied Pexels Reference Links (Pexels Free Commercial License)
Under the [Pexels License](https://www.pexels.com/license/), photos and videos may be used free for commercial websites without attribution (no standalone resale, no implied endorsement by identifiable people, no trademark use).

| Reference Stage | Pexels URL | Status |
|---|---|---|
| Modern house photo | https://www.pexels.com/photo/modern-luxury-tropical-house-exterior-41748422/ | Reference logged (local download/encoding ready) |
| Aerial home video | https://www.pexels.com/video/luxurious-modern-home-with-tropical-garden-aerial-view-39105127/ | Reference logged (drop into `public/media/videos/hero-aerial.mp4`) |
| Rooftop preparation video | https://www.pexels.com/video/two-men-safely-installing-cables-and-steel-railings-8853466/ | Reference logged |
| Carrying solar panels video | https://www.pexels.com/video/two-men-carrying-a-solar-panel-for-installation-8853491/ | Reference logged |
| Panel mounting video | https://www.pexels.com/video/two-men-mounting-solar-panels-with-clamps-8853485/ | Downloaded locally as `public/media/videos/hero-solar.mp4` (1920x1080 24fps) |
| Hardhat mounting video | https://www.pexels.com/video/man-with-hardhat-mounting-solar-panels-using-a-wrench-8853490/ | Reference logged |
| Completed solar drone video | https://www.pexels.com/video/drone-footage-of-a-house-with-solar-panels-15046674/ | Reference logged |

## 4. FFmpeg Video Processing Command (When Adding Real MP4 Footage)
`ffmpeg` was not found on the local system `PATH` during this build. When ready to preprocess real 4K MP4 clips for smooth scroll-seeking and mobile delivery:

```bash
# Desktop scroll-friendly H.264 (dense keyframes, muted, faststart)
ffmpeg -i input.mp4 -an -vf "scale=1920:-2" -c:v libx264 -preset slow -crf 23 -g 6 -keyint_min 6 -movflags +faststart public/media/videos/stage-desktop.mp4

# Mobile lightweight variant
ffmpeg -i input.mp4 -an -vf "scale=960:-2" -c:v libx264 -preset slow -crf 26 -g 8 -movflags +faststart public/media/videos/stage-mobile.mp4

# Poster frame extraction
ffmpeg -i input.mp4 -frames:v 1 -q:v 2 public/media/images/stage-poster.jpg
```
