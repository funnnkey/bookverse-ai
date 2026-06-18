# Walking Skeleton — BookVerse AI

**Phase:** 1
**Generated:** 2026-06-19

## Capability Proven End-to-End

A user can upload a PDF book, see it processed into chapters, and listen to chapter audio with playback controls in a deployed web application.

## Architectural Decisions

| Decision | Choice | Rationale |
|---|---|---|
| Framework | Next.js 15 App Router + FastAPI | Next.js for frontend with server actions; FastAPI for async processing |
| Data layer | PostgreSQL 17 + JSONB | Flexible book metadata; proven reliability |
| Auth | S3 pre-signed URLs (no auth in MVP) | Multi-step; MVP focuses on core narration |
| Storage | S3-compatible (MinIO for dev) | Scales; supports large files; CDN ready |
| TTS | Azure Speech | Multilingual support; SSML for expression |
| Directory layout | Monorepo: `apps/web`, `apps/api`, `packages` | Clear separation; shared types |

## Stack Touched in Phase 1

- [x] Project scaffold (pnpm workspace, Next.js, FastAPI)
- [x] Routing — `/upload`, `/library/[book_id]`, `/api/process`
- [x] Database — book uploads and progress tracking
- [x] UI — file upload + audio player + library view
- [x] Deployment — Docker compose for dev environment

## Out of Scope (Deferred to Later Slices)

- Character extraction and voices
- Interactive dialogue mode
- Educational features (summaries, MCQs, flashcards)
- User authentication accounts
- Mobile app or PWA
- Real-time collaboration

## Subsequent Slice Plan

Each later phase adds one vertical slice on top of this skeleton:

- Phase 2: Character extraction and unique voice generation
- Phase 3: Interactive dialogue and AI Q&A with characters
- Phase 4: EPUB, DOCX, TXT format support
- Phase 5: Production optimization and caching

---
*Walking Skeleton for: BookVerse AI Phase 1*