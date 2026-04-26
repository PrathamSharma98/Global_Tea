
# Global_Tea

> **Real-time geopolitical intelligence. India-first perspective.**

A sci-fi HUD-style intelligence dashboard built by students, tracking global conflicts, diplomacy, and policy shifts with a focus on India's strategic interests.

## Features

- 🌍 **Interactive 3D Globe** — rotating world map with live conflict markers and threat rings
- 📡 **Live Intel Stream** — real-time event feed with category filtering
- 🧠 **Sentiment Analysis** — Hugging Face NLP scores every headline as escalating, developing, or stabilising
- 📊 **KPI Dashboard** — threat level, defense status, economic index, and stability score
- 🔒 **Secure Backend** — Express API proxy with CSP, rate limiting, and CORS

## Quick Start

```bash
git clone https://github.com/yourname/global-tea
cd Global_Tea
npm install
npm run dev
```

Open `http://localhost:5173`

## Project Structure

```
Global_Tea/
├── src/                    # React frontend
├── optimized-components/   # Performance hooks, responsive CSS, a11y utils
├── secure-backend/         # Node.js API proxy server
├── secure-components/      # Auth-gated wrappers
└── sentiment-analysis/     # Hugging Face NLP integration
```

## Stack

React · Vite · Tailwind CSS v4 · Three.js · react-globe.gl · Express · Hugging Face

---

*Student project — not affiliated with any government or intelligence agency.*
Contribution by [Your Name]
