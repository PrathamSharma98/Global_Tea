# Global_Tea — Implementation Guide

## Architecture Overview

```
Global_Tea/
├── src/                          # React frontend (Vite)
│   ├── components/               # UI component library
│   ├── pages/                    # Route-level views
│   └── data/                     # Mock data
├── optimized-components/         # Performance layer
│   ├── hooks/                    # React custom hooks
│   ├── styles/                   # Breakpoint CSS
│   └── utils/                    # A11y & utilities
├── secure-backend/               # Node.js API proxy
├── secure-components/            # Auth-gated wrappers
└── sentiment-analysis/           # NLP enrichment
```

## Tech Stack

| Layer              | Technology                        |
|--------------------|-----------------------------------|
| Frontend framework | React 19 + Vite 8                 |
| Styling            | Vanilla CSS + Tailwind CSS v4     |
| 3D Globe           | react-globe.gl + Three.js         |
| Routing            | React Router v7                   |
| Icons              | Lucide React                      |
| Backend API        | Node.js + Express                 |
| Sentiment NLP      | Hugging Face Inference API        |
| Data sources       | GDELT, NewsAPI, ACLED, MEA RSS    |

## Running the Project

### Frontend
```bash
npm run dev        # Start Vite dev server on :5173
npm run build      # Production build
npm run preview    # Preview production build on :4173
```

### Backend (optional)
```bash
cd secure-backend
npm install
cp .env.example .env   # Fill in your keys
npm run dev            # Start API server on :3001
```

## Environment Variables

See `secure-backend/.env.example` for all required env vars.
