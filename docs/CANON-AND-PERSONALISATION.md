# Canon and personalisation contract

Owner directive, 2026-12-27. Governs original IO manuscript, personalised main-story editions, interactive companions and optional other-world stories. This is an authoring specification, not a claim of implemented runtime validation.

## Authority
Treat every story-related lesson, concept, plot direction, constraint and meaningful detail supplied by the founder to any project agent as protected by default. The list of named themes is not exhaustive. No agent may silently decide a founder contribution is incidental or discard it because it seems inconvenient. Preserve its meaning, context, implications and intended narrative function; do not invent additional author commitments. Literal prose is fixed in the original edition; in a personal edition its expression may vary unless the founder specifies exact wording. Explicit founder authorisation is required to reclassify or materially alter protected content. Later explicit founder corrections supersede conflicting earlier instructions; log revisions. Ambiguous inputs remain protected/pending clarification, not freely adaptable. Administrative instructions, private information and real-world claims are handled separately: do not publish private conversations, treat fiction as fact, or conflate a factual correction with permission to erase the author's intended lesson.

## Three classes
| Class | Meaning | Examples |
| --- | --- | --- |
| CORE | Must preserve content and narrative function; no AI override | Founder-supplied lessons, central events and discoveries, sequence/dependencies, metaphors, fictional cosmology, limits of gifts, moral tensions, character development and approved outcomes |
| FLEX | May adapt within declared bounds if helpful; default to original when uncertain | Setting presentation, pacing, dialogue phrasing, illustrative examples, optional scene details, local choices and consequences that do not change protected meaning |
| PERSONAL | Must resolve from reader's approved profile/preferences or an explicit neutral fallback for personalised mode | Protagonist display name/pronouns, opted-in fictional cast aliases, selected appearance, approved interests and familiar contextual details when a slot is designated for them |

The original manuscript is never rewritten by the personalisation renderer. A reader may always select the original edition. A PERSONAL slot must never fabricate missing data or force a reader to disclose information. Some names, settings and relationships are CORE in historical or scientifically anchored passages; personalisation only applies at approved slots. All three classes can occur in one paragraph or scene. Unclassified founder content is CORE pending review; unclassified agent-added content cannot be published as founder canon without review.

## Machine-readable authoring contract
Maintain a versioned canonical registry and scene manifest alongside prose (proposed JSON format). Each founder contribution receives a stable id, source reference to authorised project material, concise meaning, scope, mandatory concepts/semantic invariants, classification, dependencies, exact-wording requirement if any, status, author approval and supersession metadata. Record source references without exposing private source content. Maintain an intake ledger for all agents; unresolved or unplaced founder lessons stay visible until mapped to approved scenes. Track coverage by chapter and edition; no checklist is considered exhaustive merely because existing entries are complete.

Each scene declares stable id, canon revision, prerequisites, required core IDs, protected narrative function and outcome, approved FLEX fields with bounds, PERSONAL slots with source/consent/fallback, and allowed outgoing edges. Example (illustrative, not a complete canon record):

```json
{
  "sceneId": "b01-c01-table",
  "canonRevision": 1,
  "core": ["lesson-mutual-care", "lesson-compassion-with-accountability"],
  "flex": {"dialogueStyle": ["original", "conversational"], "sensoryDetail": "consistent with setting"},
  "personal": {"protagonistAlias": {"source": "profile.displayName", "fallback": "the traveller"}},
  "requiredOutcome": "Reader encounters the same ethical distinction as the original scene."
}
```

IDs in this example are placeholders until traced to approved source records. Canon source and evidence registry remain independent: distinguish established science, cultural tradition, philosophical interpretation and fictional mechanisms.

## Rendering and gates
1. Load the approved canon version and scene contract; compile CORE context before generating any personal edition.
2. Resolve PERSONAL fields deterministically using explicit consent and neutral fallbacks; retain ordinary context if the reader declines. Apply FLEX only within declared limits.
3. Compose scene using curated templates or optional bounded AI; include required concepts through narrative, not forced exposition. Never infer spiritual identity, supernatural real-life causation or private traits from personal data.
4. Validate core IDs, milestones, prerequisites, outcome, allowed changes, continuity, safe interpolation and consent. Structural checks alone cannot establish semantic fidelity: use editorial review for new templates or uncertain meaning. On failure use approved fallback scene, not an invented replacement; flag for review.
5. Keep personal editions, reader data and fictional cast private by default. Optional social import follows actual provider permission and third-party consent; no automatic publishing. Other-world adventures may have independent plots but cannot rewrite the core main journey or retrospectively invalidate protected lessons.

## Agent responsibilities and acceptance
- A1: own canon intake, registry, versioning, conflict resolution, scene mapping, approval gates and coverage reports; reconstruct existing founder directions from authorised issue/manuscript/workspace sources and flag gaps, not guesses.
- A2: classify scene-level content as CORE/FLEX/PERSONAL, preserve all protected lessons, author approved alternate expressions and neutral fallbacks, flag material uncertainty; retain canonical prose.
- A3: implement profile/cast slots, reader mode selection, preview, local storage and validation UI; no raw private data in public repo or telemetry.
- Tests: identical protected milestone IDs across distinct profiles; missing profile fallback; protected lesson removal/reordering rejected; invalid unclassified change rejected; no consent/no import; original manuscript unaffected; independent optional world branches; semantic editorial review checklist. Track unmapped founder contributions and review status, rather than claim automatic preservation from structural tests alone.
- Coordinate #11, #19, #21, #30 and #31. Preserve story-first delivery priority; this governs authoring now and runtime implementation in subsequent passes.

## Recovered founder registry — first intake
The executable seed is `story-runtime/founder-canon.mjs` (29 narrative records and six delivery/workflow records), with `story-runtime/founder-canon.test.mjs`. Source summaries are paraphrases, not verbatim transcripts. Registry protection is active as data and a reusable classifier; structural milestone validation is available but not yet wired into the reader renderer. All scene coverage remains unverified, and historical recovery is incomplete. A1 must add missing source-linked contributions and map them to scenes, not silently treat this inventory as exhaustive. A2/A3 use the registry as their shared contract; no raw private conversations in the public repository. Do not weaken the underlying main story when adding personalised editions or separate other-world adventures.

## Canon v2: reciprocity and fantasy-first storytelling
C030–C037 protect the founder's new series-wide directives: intrinsic care across scales and species, voluntary sacrifices, unseen reciprocal protection, knowledge and freely given gifts, connection to Source, the Echo Engine, non-transactional Gift Engine, and fantasy-first prose. There is no morality score or power farming. The narrative can portray extraordinary collective protection without guaranteeing invulnerability; retain meaningful risk, agency and unknown outcomes. Optional factual notes remain separate. `story-runtime/gifts-and-echoes.mjs` implements reusable authored gift prerequisites/combinations and fictional echo reveal gates; tests in the companion test file. These primitives are not yet connected to the reader UI or mapped throughout the manuscript. Registry now has 43 records; recovery remains incomplete. See issue #30.
