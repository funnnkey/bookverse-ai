# Pitfalls Research

**Domain:** AI Book Narrator
**Researched:** 2026-06-19
**Confidence:** HIGH

## Critical Pitfalls

### Pitfall 1: Character Voice Inconsistency

**What goes wrong:** Characters sound different across chapters; breaks immersion.

**Why it happens:** No voice profile persistence; different prompts per chapter.

**How to avoid:** Store character voice embeddings; use consistent reference audio.

**Warning signs:**
- Users complaining characters "sound wrong"
- No character-to-voice mapping stored

**Phase to address:** Phase 1 — build voice profile system early

---

### Pitfall 2: Processing Timeout

**What goes wrong:** Large books timeout; user never gets audiobook.

**Why it happens:** Synchronous processing; no background jobs.

**How to avoid:** Celery/RQ workers; progress polling; resume capability.

**Warning signs:**
- Uploads failing at 400+ pages
- No progress indicator during processing

**Phase to address:** Phase 1 — background processing from start

---

### Pitfall 3: Translation Quality Degradation

**What goes wrong:** Translated audio loses nuance; sounds awkward.

**Why it happens:** Literal translation without context; no cultural adaptation.

**How to avoid:** LLM-based translation with style preservation; human review option.

**Warning signs:**
- Users reporting "weird phrasing" in translated versions
- No quality check on translations

**Phase to address:** Phase 2 — after basic narration works

## Anti-Patterns to Avoid

| Anti-Pattern | Why It Fails | Better Approach |
|--------------|--------------|-----------------|
| Client-side processing | Memory limits; slow | Server-side with queue |
| Single voice for all | Not engaging | Character-specific voices |
| No caching | Duplicate costs | Cache processed segments |

## Integration Gotchas

| Integration | Common Mistake | Correct Approach |
|-------------|----------------|------------------|
| ElevenLabs | Exceeding rate limits | Cache; batch requests |
| PDF parsing | Missing complex layouts | Multiple parsers; fallbacks |

---
*Pitfalls research for: AI Book Narrator*
*Researched: 2026-06-19*