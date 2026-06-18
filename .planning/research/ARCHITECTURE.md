# Architecture Research

**Domain:** AI Book Narrator
**Researched:** 2026-06-19
**Confidence:** HIGH

## Standard Architecture

### System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                         Client (Browser)                     │
├─────────────────────────────────────────────────────────────┤
│  ┌────────────┐  ┌────────────┐  ┌────────────┐             │
│  │   Player   │  │  Upload    │  │  Library   │             │
│  │ (Audio)    │  │  Manager   │  │  (Books)   │             │
│  └─────┬──────┘  └─────┬──────┘  └─────┬──────┘             │
│        │               │               │                   │
├────────┴───────────────┴───────────────┴─────────────────────┤
│                     Server (API Layer)                         │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────┐    │
│  │                  FastAPI (Python)                      │    │
│  │  /upload • /process • /narration • /characters        │    │
│  └─────────────────────────────────────────────────────┘    │
├─────────────────────────────────────────────────────────────┤
│                     Processing Layer                         │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                   │
│  │   LLM    │  │   TTS    │  │  Queue   │                   │
│  │ (OpenAI) │  │(ElevenLabs)│(Celery)  │                   │
│  └──────────┘  └──────────┘  └──────────┘                   │
├─────────────────────────────────────────────────────────────┤
│                     Data Layer                               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                   │
│  │ Postgres │  │ ChromaDB │  │   S3     │                   │
│  └──────────┘  └──────────┘  └──────────┘                   │
└─────────────────────────────────────────────────────────────┘
```

### Component Responsibilities

| Component | Responsibility | Typical Implementation |
|-----------|----------------|------------------------|
| Player | Audio playback, controls | HTML5 Audio API; Web Audio API |
| Upload Manager | File intake, validation | Next.js API routes; file type check |
| Library | Book listing, metadata | PostgreSQL; React Query cache |
| FastAPI | Processing orchestration | Async endpoints; streaming |
| LLM | Character/story extraction | OpenAI GPT-4.1; prompt templates |
| TTS | Voice generation | ElevenLabs SDK; SSML for emotion |
| Queue | Background processing | Celery with Redis |

## Architectural Patterns

### Pattern 1: Background Job Processing

**What:** Process books asynchronously; update UI on progress
**When to use:** From day one — books take time to process
**Trade-offs:** Users wait; need progress indicators

### Pattern 2: Streaming Narration

**What:** Stream audio in chunks; don't wait for full book
**When to use:** Large books; progressive listening
**Trade-offs:** More complex; better UX

### Pattern 3: RAG for Q&A

**What:** Retrieve relevant chunks; answer with context
**When to use:** AI discussion mode; search
**Trade-offs:** Requires good chunking strategy

## Scaling Considerations

| Scale | Architecture Adjustments |
|-------|--------------------------|
| 0-1k books | Single FastAPI process; local storage |
| 1k-100k books | Celery workers; S3 storage; DB indexes |
| 100k+ books | Kubernetes; dedicated TTS workers; CDN |

---
*Architecture research for: AI Book Narrator*
*Researched: 2026-06-19*