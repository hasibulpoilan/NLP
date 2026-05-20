# API Documentation

## Base URL

`http://localhost:5000/api`

## Endpoint

### POST `/analyze`

Analyzes semantic similarity between two words.

### Request Body

```json
{
  "word1": "string",
  "word2": "string"
}
```

### Success Response (200)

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

### Error Responses

- 400: Missing `word1` or `word2`
- 404: Route not found
- 500: Internal server error
