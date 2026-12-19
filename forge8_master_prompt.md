# FORGE-8 RC — Master Rebuild & Operations Prompt

Build and maintain the **FORGE-8 RC** project as a lean, solo-maker 1/8-scale 2WD rear-wheel-drive (RWD) RC platform hosted on GitHub Pages (`alexgaming9324yt/forge8-rc`, future domain `forge8rc.com` or `forge8.gr`).

## 1. Product Lineup & Pricing
- **STL + BOM Pack (€29):** Watertight PETG parts, hardware list, print orientation/tolerance notes, manual digital delivery.
- **Base Chassis Kit (€119):** PETG chassis, arms, and core mounts; Skroutz Last Mile locker drop-off eligible with ELTA/DHL fallback.
- **Custom / Creator-Tuned Edition (€169):** Batch-tuned geometry, spare sacrificial arms, manual bench queue, Athens drop-off slip.

## 2. Storefront Requirements (`index.html`)
- Single-file dark workshop UI with photo slot placeholders (`assets/stl-bom.jpg`, `assets/base-kit.jpg`, `assets/tuned-kit.jpg`).
- Explicit solo-operator delay notice in both the catalog/hero area and the order modal: receipts, confirmations, and shipping labels are manual and can be delayed.
- Batch 01 waitlist form wired to a free external endpoint (placeholder until connected) plus a local-only manual order request modal.

## 3. Drop-Off Queue Script (`skroutz_dropoff.js`)
- Single-file Node.js HTTP server listening on `127.0.0.1:8787/webhook/order`.
- Normalizes carrier tags to `SKROUTZ_LAST_MILE`, `ELTA_FALLBACK`, or `DHL_FALLBACK`.
- Appends printable/JSONL drop-off slips to `dropoff_queue.jsonl` with `PENDING_MANUAL_ACCEPTANCE` status. Treat as a local queue until merchant API credentials exist.

## 4. Launch Comms & Constraints
- Include `launch_email.md` announcing Batch 01, tiers, manual delay warning, and Skroutz/ELTA/DHL fallback rules.
- Zero paid accounting software budget; handle Greek compliance manually via free AADE tools outside the static site.
- Avoid Framer publish-lock dependencies; keep hosting on GitHub Pages (`main` / `/ (root)`).
