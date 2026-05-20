import samplePairs from "../data/samplePairs.json" with { type: "json" };
import { computeWordNetSimilarity } from "./wordnetService.js";
import { computeCosineSimilarity } from "./vectorService.js";

const buildInterpretation = (overallScore) => {
  if (overallScore === null) return "Not enough data to generate a final interpretation.";
  if (overallScore >= 0.75) return "Strong semantic relationship detected.";
  if (overallScore >= 0.45) return "Moderate semantic relationship detected.";
  return "Weak semantic relationship detected.";
};

export const buildAnalysis = async (word1, word2) => {
  const wordnet = await computeWordNetSimilarity(word1, word2);
  const cosine = computeCosineSimilarity(word1, word2);
  const validScores = [wordnet.score, cosine.score].filter((score) => typeof score === "number");
  const overall = validScores.length
    ? Number((validScores.reduce((sum, score) => sum + score, 0) / validScores.length).toFixed(4))
    : null;

  return {
    input: { word1, word2 },
    scores: { wordnet, cosine, overall },
    analysis: buildInterpretation(overall),
    samplePairs
  };
};
