# VideoScribe AI

AI-based video playback, audio extraction, and complete transcript generator.

## Tech Stack
- **Frontend:** React.js (Vite)
- **Backend:** Python, FastAPI
- **Database:** MySQL
- **Media Processing:** FFmpeg
- **Primary AI:** Faster-Whisper (complete speech-to-text with timestamps)
- **Secondary AI:** Gemini API (summaries, key points, keywords, translation, Q&A)

## Project Structure
```text
VideoScribe-AI/
├── .github/                  # PR template & optional CI workflows
├── frontend/                 # React.js (Vite) web app
├── backend/                  # Python + FastAPI + FFmpeg + Faster-Whisper + Gemini API
├── database/                 # MySQL schema.sql & seed.sql
├── docs/                     # Setup, API & architecture docs
├── .gitignore                # Ignores .env, venv, node_modules, media & AI models
├── docker-compose.yml        # Optional local stack (MySQL, backend, frontend)
└── README.md                 # Project overview, team roles & quick start
```

## Collaboration Workflow
1. Never push directly to `main`.
2. Create feature branches (e.g., `feat/auth-jwt`, `feat/ffmpeg-extractor`, `feat/video-player-sync`).
3. Open a Pull Request and get review from your partner before merging.
