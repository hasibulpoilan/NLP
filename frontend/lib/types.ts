export type ScoreInfo = {
  score: number | null;
  note: string;
};

export type SamplePair = {
  word1: string;
  word2: string;
  description: string;
};

export type AnalyzeResponse = {
  input: {
    word1: string;
    word2: string;
  };
  scores: {
    wordnet: ScoreInfo;
    cosine: ScoreInfo;
    overall: number | null;
  };
  analysis: string;
  samplePairs: SamplePair[];
};
