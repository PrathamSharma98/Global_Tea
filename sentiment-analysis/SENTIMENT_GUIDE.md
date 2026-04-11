# Sentiment Analysis Guide — Global_Tea

## Overview
The sentiment analysis module enriches intelligence events with emotional tone scores using a state-of-the-art NLP model hosted on Hugging Face.

**Model:** `cardiffnlp/twitter-roberta-base-sentiment-latest`  
**Task:** 3-class classification — `negative`, `neutral`, `positive`

---

## Setup

1. Get a free Hugging Face API key at https://huggingface.co/settings/tokens
2. Copy `.env.example` → `.env` in `secure-backend/`
3. Set `HF_API_KEY=your_key`

---

## Dashboard UI Mapping

| Sentiment | UI Label       | Color        |
|-----------|----------------|--------------|
| Positive  | `STABILISING`  | `#00ff41` ✅ |
| Neutral   | `DEVELOPING`   | `#ffb800` ⚠️  |
| Negative  | `ESCALATING`   | `#ff0040` ❌ |

---

## Running Locally

```bash
# From project root
node sentiment-analysis/sentiment-integration.js
```

This will score all mock events and print a table to console. Use it to pre-label your data before a real API is wired up.

---

## Rate Limits

The free Hugging Face tier allows ~30k tokens/day. Each headline uses ~15-30 tokens, so you can score ~1000-2000 headlines/day for free.
