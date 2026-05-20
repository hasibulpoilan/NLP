# Architecture Documentation

## Overview

The project uses a simple full-stack architecture:

- Frontend (Next.js): Handles UI, user input, chart rendering, and API calls.
- Backend (Express MVC): Handles NLP computations and returns structured results.

## Backend MVC Layers

- `routes/`: Defines endpoint mapping (`POST /api/analyze`)
- `controllers/`: Validates input and coordinates service calls
- `services/`: Contains business logic:
  - WordNet similarity (`wordnetService.js`)
  - Cosine similarity (`vectorService.js`)
  - Combined interpretation (`analysisService.js`)
- `data/`: Static JSON for sample vectors and sample pairs
- `middleware/`: Error and not-found handlers
- `utils/`: Input normalization helper

## Frontend Layers

- `app/page.tsx`: Main dashboard composition and state management
- `components/`: Reusable UI units (form, chart, cards, theme toggle, loader, samples)
- `lib/api.ts`: Backend communication helper
- `lib/types.ts`: Shared frontend TypeScript types

## Data Flow

1. User enters two words (or selects a sample pair).
2. Frontend sends POST request to `/api/analyze`.
3. Backend computes:
   - WordNet overlap-based score
   - Cosine similarity score from vector JSON
4. Backend returns scores, interpretation, and sample pairs.
5. Frontend renders cards, chart, and textual analysis.
