# Phase 01: Core Book Processing & Narration - Context

**Gathered:** 2026-06-19
**Status:** Ready for planning
**Source:** Project Initialization PRD

## Phase Boundary

Phase 1 delivers end-to-end book upload to audiobook listening experience. Users upload a book, see it processed into chapters, and can listen to chapter audio with standard controls.

## Implementation Decisions

### File Processing
- **PDF parsing:** PyMuPDF primary, pdfplumber fallback
- **Storage:** S3-compatible (MinIO in dev, AWS S3 in prod)
- **Size limit:** 500MB maximum per file
- **Formats:** PDF in Phase 1, EPUB/DOCX in Phase 4

### Text-to-Speech
- **Provider:** Azure Speech SDK (chosen for multilingual support)
- **Emotion:** Basic SSML sentence pauses (advanced emotion in Phase 3)
- **Caching:** Audio cached in S3; re-use for same book
- **Voice:** Single narrator voice in Phase 1 (character voices Phase 2)

### Architecture
- **Pattern:** Background job processing with status polling
- **Queue:** Redis + Celery (simplifies to polling in MVP)
- **Frontend:** Next.js 15 App Router with API routes
- **Backend:** FastAPI for processing pipeline

### Progress Tracking
- **Position:** Auto-save every 30 seconds to PostgreSQL
- **Bookmarks:** User-initiated position saves with notes
- **Resume:** Last position loaded on book open

## Canonical References

**Downstream agents MUST read these before planning or implementing:**

### Research
- `.planning/research/STACK.md` — Technology choices
- `.planning/research/ARCHITECTURE.md` — System design patterns
- `.planning/research/FEATURES.md` — Feature landscape
- `.planning/research/PITFALLS.md` — Common mistakes to avoid

### Requirements
- `.planning/REQUIREMENTS.md` — All requirements with REQ-IDs

### Project
- `.planning/PROJECT.md` — Vision and core value

---
*Phase: 01-core-book-processing*