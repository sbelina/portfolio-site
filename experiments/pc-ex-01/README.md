# PC-EX-01 — domain-neutral system language / research branch

Status: isolated research candidate, not an adopted production directive or a publication release. No changes to current routes, deployment, content, dependencies or build scripts in this branch.

## Governing concept

A common computational language for systems, including but not limited to investigation and knowledge representation. Express a subject through persistent identity, typed relationships, signals, environments, state, operations, time and provenance. Landing exploration, the Observatory introduction, game simulations and published explanatory figures are consumers of the same contract. No renderer owns semantics.

The existing construction contract (subject → frame → analysis → encoding → material → renderer → editorial composition → interaction) remains authoritative. Extend it by adding independent state/temporal and operation contracts; reconcile with existing stable IDs, public projection and evidence approval before integration. Semantic, spatial and simulated relationships are distinct. Do not convert visual proximity into a factual claim.

## First kernel

kernel.ts is a dependency-free TypeScript experiment: a typed snapshot, signals with units and evidence/source references, directed edges with rationale, read-only inspection, and explicit hypothetical forks. This is a first executable vocabulary, not a complete DSL/compiler or simulation engine. It deliberately omits graph indexing, deep immutability, schema validation of arbitrary JSON, global revision uniqueness, real projection/analysis operators, migration and persistent history. Reconcile with src/construction/model.ts and canonical content contracts; do not duplicate evidence registries in production.

## Validation record — 11 December 2026

An independent local laboratory compiled with Node 22.16.0 / TypeScript 5.8.3. Its suite passed 18 tests, including four kernel tests. The standalone lab also exercised native anchors, reduced motion, lens state, archived weather normalization, no-JS reading and mobile reflow in headless Chromium 144. Local HTTP navigation was blocked by browser policy; tests used a self-contained in-memory HTML fixture. This does not establish live-site accessibility.

Canvas 2D draw-call medians / p95 in ms, 960×540, 28 timed calls per case after 8 warmup calls, identical precomputed frames:
- 2,616 segments / 432 points: 1.9 / 3.8
- 4,632 segments / 864 points: 3.5 / 6.9
- 8,664 segments / 1,728 points: 6.5 / 10.6

The raw WebGL 2 candidate could not create a context. npm installation of Three.js failed because the isolated execution environment could not resolve registry.npmjs.org. These are not GPU comparisons or end-to-end frame rates; geometry generation, layout, compositor work, sustained thermal behavior and actual devices need separate evaluation. The full local laboratory is supplied separately; only the kernel and this record are committed here.

Independent public endpoint checks successfully retrieved:
- https://api.weather.gov/points/43.0731,-89.4012 (MKX grid 38,64, America/Chicago, astronomical data and station discovery link).
- https://api.weather.gov/stations/KMSN/observations/latest (station timestamp 2026-12-12T03:50:00Z, verified units; missing fields explicitly null).
- https://api.open-meteo.com/v1/forecast?latitude=43.07&longitude=-89.40&current=temperature_2m,relative_humidity_2m,wind_speed_10m,wind_direction_10m,surface_pressure,precipitation,is_day (modeled current values at 04:00 UTC).

NWS is the initial provider candidate: https://www.weather.gov/documentation/services-web-api. Hosted Open-Meteo free service is restricted to noncommercial use: https://open-meteo.com/en/pricing. No production weather endpoint, visitor permission flow or provider subscription has been deployed.

## Next gate

Design visual specimens and precise interaction contracts from the owner references; preserve current production. Benchmark a real GPU candidate on supported browsers and actual devices, with full frame costs and identical geometry. Reuse existing content/relationship registries, project registered points into native HTML links, and design an equivalent complete reading experience. Add weather adapter on a scoped Worker preview, source freshness, null semantics, privacy, caching and failure recovery. Formalize operator registration, branch/replay and the separation of observed vs hypothetical before integrating across surfaces. All content and release decisions remain governed by AGENTS.md.
