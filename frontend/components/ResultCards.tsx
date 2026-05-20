"use client";

import { motion } from "framer-motion";
import { AnalyzeResponse } from "../lib/types";

type Props = {
  result: AnalyzeResponse;
};

const ScoreCard = ({ title, value, note }: { title: string; value: number | null; note: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="glass-card p-5"
  >
    <p className="text-sm text-muted">{title}</p>
    <p className="text-2xl font-bold mt-1">{value === null ? "N/A" : value.toFixed(4)}</p>
    <p className="text-xs text-muted mt-2">{note}</p>
  </motion.div>
);

export default function ResultCards({ result }: Props) {
  return (
    <div className="grid md:grid-cols-3 gap-4">
      <ScoreCard title="WordNet Similarity" value={result.scores.wordnet.score} note={result.scores.wordnet.note} />
      <ScoreCard title="Cosine Similarity" value={result.scores.cosine.score} note={result.scores.cosine.note} />
      <ScoreCard title="Overall Score" value={result.scores.overall} note={result.analysis} />
    </div>
  );
}
