# Phase 01: Core Book Processing & Narration - Planning

**Phase:** 01
**Mode:** mvp
**Wave:** 1
**Depends on:** none
**Autonomous:** false

## Phase Boundary

**As a** user, **I want to** upload a book and receive playable audio, **so that** I can listen to any uploaded book immediately.

This phase establishes the Walking Skeleton: minimal end-to-end working system that proves the full stack functions.

## Tasks

### PLAN-1: Project Scaffold and Walking Skeleton

`**read_first:**
- .planning/PROJECT.md
- .planning/REQUIREMENTS.md
- .planning/research/STACK.md
- .planning/research/ARCHITECTURE.md

**Actions:**
1. Initialize Next.js 15 project with App Router
2. Create FastAPI backend project structure
3. Set up pnpm workspace for monorepo
4. Configure Tailwind CSS 4.x with dark mode
5. Establish directory layout: `apps/web`, `apps/api`, `packages/types`

**Acceptance Criteria:**
- [ ] `pnpm dev` runs frontend at http://localhost:3000
- [ ] FastAPI runs at http://localhost:8000/docs
- [ ] TypeScript strict mode enabled
- [ ] Linting passes on scaffold

**Verify:**
- Frontend loads on port 3000
- API docs load on port 8000
- `pnpm typecheck` passes

**Requirements:** PROC-01, PROC-02

---

### PLAN-2: Book Upload Endpoint and Storage

`**read_first:**
- .planning/research/STACK.md (Azure/S3 setup)
- 01-core-book-processing/01-CONTEXT.md (if exists)

**Actions:**
1. Create Next.js API route for file upload (`/api/upload`)
2. Implement multipart file upload handling
3. Add file validation (size <500MB, type PDF/EPUB/DOCX/TXT)
4. Set up S3-compatible storage (MinIO for dev, AWS S3 for prod)
5. Create upload progress tracking with Redis

**Acceptance Criteria:**
- [ ] User can upload PDF via web form
- [ ] File stored in S3 bucket
- [ ] Upload progress tracked and reported
- [ ] Invalid files rejected with clear error

**Verify:**
- Upload 5MB PDF successfully
- File appears in storage with correct key
- Progress events fire during upload

**Requirements:** PROC-01

---

### PLAN-3: Text Extraction Pipeline

`**read_first:**
- .planning/research/STACK.md (PyMuPDF/pdfplumber)
- 01-core-book-processing/01-SKELETON.md (if exists)

**Actions:**
1. Implement FastAPI `/process/{book_id}` endpoint
2. Integrate PyMuPDF for PDF text extraction
3. Extract chapter boundaries with regex patterns
4. Store extracted text with chapter metadata in PostgreSQL
5. Create processing status webhook

**Acceptance Criteria:**
- [ ] PDF text extracted preserving chapter structure
- [ ] Chapters saved with page ranges
- [ ] Processing status updates: uploaded → processing → ready
- [ ] Failed extractions logged with error details

**Verify:**
- Upload and process sample book
- Chapters extracted match original structure
- Text stored in searchable format

**Requirements:** TEXT-01, TEXT-02

---

### PLAN-4: Text-to-Speech Integration

`**read_first:**
- .planning/research/STACK.md (Azure Speech)
- phase/02-character-analysis - CONTEXT.md (check for format)

**Actions:**
1. Integrate Azure Speech SDK for TTS
2. Implement `/api/narrate/{chapter_id}` endpoint
3. Generate audio for each chapter
4. Cache audio files in S3
5. Add SSML support for basic emotional inflection (sentence pauses)

**Acceptance Criteria:**
- [ ] Chapter text converted to playable audio
- [ ] Audio saved to S3 with correct metadata
- [ ] Same book re-processing uses cached audio
- [ ] 30-second timeout per chapter handled gracefully

**Verify:**
- First chapter produces 1+ minute of audio
- Audio plays in browser
- Cache hit returns immediately on second run

**Requirements:** NARR-01, NARR-02

---

### PLAN-5: Audio Player Component

`**read_first:**
- .planning/research/ARCHITECTURE.md (component responsibilities)
- 01-core-book-processing/01-PATTERNS.md (if exists)

**Actions:**
1. Create React audio player component
2. Add play/pause/stop controls
3. Implement skip forward/backward 15 seconds
4. Add playback speed control (0.5x-3x)
5. Create chapter list with progress indicators

**Acceptance Criteria:**
- [ ] User can play chapter audio
- [ ] Speed control works smoothly
- [ ] Progress bar shows listening position
- [ ] 15-second skip works accurately

**Verify:**
- Click play starts audio
- Change speed affects playback
- Skip buttons adjust position by 15s

**Requirements:** NARR-03, NARR-04, NARR-05

---

### PLAN-6: Progress Tracking and Library

`**read_first:**
- .planning/REQUIREMENTS.md (PROG requirements)
- PLAN.md previous tasks

**Actions:**
1. Create progress table in PostgreSQL (book_id, position, completed_at)
2. Implement auto-save of playback position
3. Build "My Books" library page showing all books
4. Add bookmark functionality (save position with note)
5. Create resume-from-last position on book open

**Acceptance Criteria:**
- [ ] Position saved automatically during playback
- [ ] Book library shows all user uploads
- [ ] Bookmark button saves current position
- [ ] Returning user resumes at last position

**Verify:**
- Refresh page maintains position
- Library loads with all books
- Bookmark creates entry in DB

**Requirements:** PROG-01, PROG-02, PROG-03

---

## Verification Criteria

### Goal Backward Analysis

**Must-haves for this phase to be considered complete:**

- **User can upload a book** — PROC-01 verified by: manual upload test (PLAN-2)
- **User can listen to the book** — NARR-01/NARR-02 verified by: audio playback test (PLAN-4/5)
- **System handles large files** — PROC-03 verified by: 100MB+ file test (PLAN-2)
- **Progress persists** — PROG-01 verified by: position restore test (PLAN-6)

### Must Not Have

- No placeholder audio that doesn't match book content
- No memory leaks during large file processing
- No unauthenticated access to books

## Artifacts This Phase Produces

- `apps/web/next.config.js` — Next.js configuration
- `apps/web/package.json` — Frontend dependencies
- `apps/web/src/app/api/upload/route.ts` — Upload endpoint
- `apps/api/main.py` — FastAPI entry point
- `apps/api/requirements.txt` — Python dependencies
- `apps/api/routers/process.py` — Processing endpoint
- `apps/api/routers/narrate.py` — TTS endpoint
- `apps/web/src/components/player/AudioPlayer.tsx` — React player
- `apps/web/src/components/library/BookLibrary.tsx` — Library page
- `.planning/intel/BOOK-SURFACE.md` — API surface documentation

---

## Walking Skeleton

This phase produces `01-core-book-processing/01-SKELETON.md` documenting:

- **Framework:** Next.js 15 with App Router, FastAPI for backend
- **Database:** PostgreSQL 17 with JSONB for book metadata
- **Storage:** S3-compatible for audio files
- **TTS:** Azure Speech with SSML
- **Deployment:** Docker compose for dev, individual services for prod

---

*Planned: 2026-06-19*
*Source: PROJECT.md, ROADMAP.md, REQUIREMENTS.md*