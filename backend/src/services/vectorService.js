import cosineSimilarity from "cosine-similarity";
import vectors from "../data/vectors.json" with { type: "json" };

const getVector = (word) => vectors[word] || null;

export const computeCosineSimilarity = (word1, word2) => {
  const vector1 = getVector(word1);
  const vector2 = getVector(word2);

  if (!vector1 || !vector2) {
    return {
      score: null,
      note: "Sample vector is not available for one or both words."
    };
  }

  const similarity = cosineSimilarity(vector1, vector2);

  return {
    score: Number(similarity.toFixed(4)),
    note: "Cosine similarity calculated from sample vectors."
  };
};
