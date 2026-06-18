# Stack Research

**Domain:** AI Book Narrator / Audiobook Generation
**Researched:** 2026-06-19
**Confidence:** HIGH

## Recommended Stack

### Core Technologies

| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| Next.js | 15.x | Full-stack React framework | App Router; API routes for TTS; Server Actions |
| React | 19.x | Component library | Suspense for async narration; streaming |
| Tailwind CSS | 4.x | Styling | Rapid UI; dark mode for listening |
| FastAPI | 0.115.x | Python backend | Async; file processing; LLM integration |
| PostgreSQL | 17.x | User data, preferences, bookmarks | JSONB for book metadata |
| ChromaDB | 0.6.x | Vector embeddings for RAG | Local-first; no API costs |
| Redis | 7.x | Caching, background jobs | Queue for processing; cache TTS results |

### Supporting Libraries

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| PyMuPDF | 1.24.x | PDF text extraction | Primary PDF processing |
| pdfplumber | 0.11.x | Table/form extraction | Complex layouts |
| EasyOCR | 1.7.x | OCR for scanned PDFs | Phase 2 enhancement |
| epublib | 0.2.x | EPUB parsing | EPUB format support |
| python-docx | 1.1.x | DOCX processing | DOCX format support |
| OpenAI SDK | 4.x | LLM analysis | Character extraction; story graph |
| ElevenLabs | latest | Premium TTS voices | Character voices |
| Azure Speech | latest | Multilingual TTS | 10+ language support |
| PyDub | 0.18.x | Audio processing | Combine chapters; add effects |

### Development Tools

| Tool | Purpose | Notes |
|------|---------|-------|
| TypeScript | Type safety | Strict mode |
| Docker | Deployment | Containerize for scaling |
| Celery | Background jobs | Book processing queue |

## Alternatives Considered

| Recommended | Alternative | When to Use Alternative |
|-------------|-------------|-------------------------|
| Next.js | Vite + Express | When more backend control needed |
| ElevenLabs | XTTS | When self-hosted voices preferred |
| ChromaDB | Pinecone | When managed service preferred over local |

## What NOT to Use

| Avoid | Why | Use Instead |
|-------|-----|-------------|
| Basic TTS APIs (gTTS) | Too robotic; no emotional expression | ElevenLabs/Azure with SSML |
| Client-side PDF parsing | Memory limits; slow | Server-side PyMuPDF |
| No caching | Duplicate processing costs | Redis cache for embeddings |

## Stack Patterns by Variant

**If English-only MVP:**
- Use Azure Speech primarily
- Skip multilingual translation layer

**If Character-voice emphasis:**
- ElevenLabs for character voices
- Azure for narrator voices

## Sources

- Context7: Next.js 15, FastAPI, ElevenLabs
- Official docs verified 2026-06-19
- Competitive analysis: Audible, Speechify, Descript

---
*Stack research for: AI Book Narrator*
*Researched: 2026-06-19*