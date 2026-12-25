# Reuse-first resource map
Status: initial targeted archive inspection. The owner clarified that Universal Workspace is in Google Drive, not a GitHub repository. Located Universal Workspace / 05 — Titan Vault, browsed the registry, canonical masters, reusable components, AI systems and research/documentation folders. Five archives were materialized read-only and passed ZIP CRC checks. GitHub remains the destination for Via Lucis Novae implementation. Archive integrity is not proof of currentness, license compatibility or production readiness.

## Inspected GitHub candidates
These are independently located, readable sibling repositories, complementary to the verified Vault archive inspection below. Revalidate the exact revision, license/ownership, compatibility and dependencies before porting. Prefer small pure modules; preserve the standalone static site's no-account/no-backend core.

| Source | Exact inspected path / blob | Potential reuse | Scope |
| --- | --- | --- | --- |
| Masterleeaus/Titan-Calendar-System | src/journey-coordinate.mjs / c77502fcd7c0938cb00a6ed25045e7dfdc93a456 | Independent journey start/cadence; optional goal handoff | #4 #24; requires coordinates.mjs |
| Masterleeaus/Titan-Calendar-System | src/reflection-records.mjs / 2535daa8cc82c0047d715d72b1919b70639ea231 | Separate decision, expected outcome, observed outcome and lesson | #4 #16; adapt to local narrative data, never claim real-world outcomes from fictional choices |
| Masterleeaus/Titan-Calendar-System | src/daily-review.mjs / f91ed2d411ba530525c53bec6301ef8bb7ec0a7f | Local reflection validation and storage | #4 #24; depends on core.mjs; do not mix canonical calendars |
| Masterleeaus/Titan-Calendar-System | src/reinforcement.mjs / a5f2a1d01e401f015c55220c92ec294696d16550 | Optional spaced review of explicitly saved lessons | #4 #24; explicit opt-in, no automatic prompts |
| Masterleeaus/Titan-Calendar-System | src/media-queue.mjs / 939eac2260b984b6d7df316bfc4da7eaaf365e80 | Safe HTTP(S) source links, normalization, deduplication | #3 #6; source validity is not factual verification |
| Masterleeaus/Interaction-engine | README.md; wizards/, interactions/, templates/, resources/ts/ named in README | Versioned conditional choices, resumable interaction patterns | #1 #19; architecture candidate only; inspect implementation before porting; avoid Laravel runtime dependency |
| Masterleeaus/Trust-Engine | README.md; System/Assurance/EvidenceRefFactory.php and System/Services/EvidenceReadiness.php named in README | Provenance and explicit review state | #3 #8; architecture candidate only; do not reuse job trust scores for truth or human worth |
| Masterleeaus/Titan-Nexus | docs/SOURCE-INVENTORY.md / b81cc90398be07b01e6cc3d90fb1e5f18175a54f; docs/source-inventory.json / 671e8be529628bbabc7da587ee170ffb52b2ba7a | Existing donor provenance inventory | #14 #24; discovery only, historical archives not current authority |

## Narrative continuity
Preserve the existing Cities of Light charter: Home First, Infinite Return, Sovereign Union, voluntary cooperation and assistance without conquest. Earlier Existara material is useful context, not permission to publish private conversation transcripts or treat speculative cosmology as science. Use approved public copy and review canon changes. The practical Observe → Choose → Act → Review loop can connect fictional discovery to optional real-world goals. See CITIES-OF-LIGHT.md, INFINITE-PATHS.md and CONNECTED-JOURNEY.md.

## Next execution order
1. Revalidate selected Vault archive versions and exact donor contracts before porting; the workspace location is resolved.
2. Validate pathway state/import/export and evidence source contracts before porting.
3. Extend World Lab and personal reflection using small compatible deterministic code.
4. Build versioned, explicitly approved goal transfer to Infinite Horizon; keep private journals and fictional identities out by default.
5. Record source revision, license, adaptations, tests, and remaining acceptance checks for each reuse.

## Targeted Universal Workspace archive inspection
| Archive | Inspected source | Decision |
| --- | --- | --- |
| Titan Visual Runtime Master v1.9.0 | resources/js/titan-visual-runtime.js; resources/visual/motion/reduced.json; System/Runtime/DeterministicVisualFallbackPlanner.php | Adapt semantic fallback and preference-aware visual treatments; do not import whole PHP runtime. Browser helper requires review before direct reuse. #23 #24 |
| Titan Interface Runtime Master v1.0.4-recovery.3 | resources/contracts/generative-interface-spec.v1.schema.json | Declarative component trees, bindings, accessibility metadata; use an explicit component allowlist, no arbitrary executable payload. #23 |
| Titan Interaction Engine Master v10.12.0 | System/Wizard/Validation/BranchConditionEvaluator.php; resources/ts/offline/wizard-draft-store.ts | Adapt storage adapter and resumable draft pattern; do not carry business-specific conditions or permissive unknown-condition fallback into story choices. #1 #4 #19 |
| Titan Knowledge Authority Master v0.12.0-alpha.4 | schemas/knowledge-claim.schema.json; schemas/knowledge-source-version.schema.json; schemas/knowledge-contradiction.schema.json | Adapt source versions, distinct claims, disputes and human review; do not rank traditions by authority. #3 #8 #18 |
| Titan Rewind Master v1.0.9 | schemas/rewind/rewind-event.schema.json; schemas/rewind/rewind-snapshot.schema.json | Adapt local versioned choice history and reversible snapshots; omit company, custody and business authorization fields. #16 #21 |

All five archives passed CRC inspection; 1,884 total ZIP entries (including directories). Selected source files were read; no archive executed, no private archive content published verbatim, no complete runtime port. SHA-256 recorded locally for inspection; full currentness and license review required before direct code import. Additional discovery candidates by filename only: Maps Intelligence, Decision Engine, Governance and Connect. Not yet inspected.
