import { buildAnalysis } from "../services/analysisService.js";
import { normalizeWord } from "../utils/normalize.js";

export const analyzeWords = async (req, res, next) => {
  try {
    const word1 = normalizeWord(req.body?.word1);
    const word2 = normalizeWord(req.body?.word2);

    if (!word1 || !word2) {
      return res.status(400).json({
        error: "Both word1 and word2 are required."
      });
    }

    const result = await buildAnalysis(word1, word2);
    return res.status(200).json(result);
  } catch (error) {
    return next(error);
  }
};
