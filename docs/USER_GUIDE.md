# User Guide

## Start the App

1. Run backend:
   - `cd backend`
   - `npm install`
   - `npm run dev`

2. Run frontend:
   - `cd frontend`
   - `npm install`
   - create `.env.local` with `NEXT_PUBLIC_API_URL=http://localhost:5000/api`
   - `npm run dev`

3. Open `http://localhost:3000`.

## How to Use

1. Enter two words in the form.
2. Click **Analyze Similarity**.
3. Review:
   - WordNet score
   - Cosine score
   - Overall score
   - Chart and interpretation
4. Optionally click a sample word pair to auto-fill and analyze.

## Common Issues

- Backend not running:
  - Check backend terminal output and port `5000`.
- Frontend cannot connect:
  - Verify `.env.local` API URL.
- Missing vectors:
  - If a word is not in `vectors.json`, cosine score appears as `N/A`.
