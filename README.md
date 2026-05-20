# Semantic Similarity Analyzer

Semantic Similarity Analyzer is a full-stack web application that compares two words using:

- WordNet-based semantic similarity (via `natural`)
- Cosine similarity using sample word vectors (via `cosine-similarity`)

The project includes:

- A modern Next.js 14 dashboard (Tailwind CSS, Recharts, light/dark mode)
- An Express.js backend with MVC structure
- Sample word pairs and vector data for quick testing

## Tech Stack

- Frontend: Next.js 14, TypeScript, Tailwind CSS, Recharts, Framer Motion
- Backend: Node.js, Express.js
- NLP: natural, cosine-similarity

## Project Structure

```text
semantic-similarity-analyzer/
├─ frontend/
├─ backend/
├─ docs/
└─ ppt/
```

## Installation Guide

### 1) Clone and open project

```bash
git clone <your-repo-url>
cd semantic-similarity-analyzer
```

### 2) Start backend

```bash
cd backend
npm install
npm run dev
```

Backend runs at `http://localhost:5000`.

### 3) Start frontend

In another terminal:

```bash
cd frontend
npm install
```

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Run:

```bash
npm run dev
```

Frontend runs at `http://localhost:3000`.

## API

### POST `/api/analyze`

Request:

```json
{
  "word1": "king",
  "word2": "queen"
}
```

Response:

```json
{
  "input": { "word1": "king", "word2": "queen" },
  "scores": {
    "wordnet": {
      "score": 0.1234,
      "note": "WordNet score is estimated using synset and gloss token overlap."
    },
    "cosine": {
      "score": 0.9912,
      "note": "Cosine similarity calculated from sample vectors."
    },
    "overall": 0.5573
  },
  "analysis": "Moderate semantic relationship detected.",
  "samplePairs": [
    { "word1": "king", "word2": "queen", "description": "Royal relation" }
  ]
}
```

## Features

- Analyze any two input words
- WordNet and cosine similarity scores
- Overall similarity interpretation
- Interactive Recharts score chart
- Animated UI cards and loading indicator
- Responsive modern UI with dark/light theme
- Sample word pairs for quick demo
- Error handling for invalid input and API failures

## Documentation

- Architecture: `docs/ARCHITECTURE.md`
- API details: `docs/API.md`
- User guide: `docs/USER_GUIDE.md`

## PPT Outline

See `ppt/presentation-outline.md`.

## Viva Preparation

See `docs/VIVA_QUESTIONS.md`.
