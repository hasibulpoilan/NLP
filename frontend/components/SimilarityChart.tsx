"use client";

import {
  BarChart,
  Bar,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { AnalyzeResponse } from "../lib/types";

type Props = {
  result: AnalyzeResponse;
};

export default function SimilarityChart({ result }: Props) {
  const data = [
    { metric: "WordNet", score: result.scores.wordnet.score ?? 0 },
    { metric: "Cosine", score: result.scores.cosine.score ?? 0 },
    { metric: "Overall", score: result.scores.overall ?? 0 }
  ];

  return (
    <div className="glass-card p-6 h-[320px]">
      <h2 className="text-lg font-semibold mb-4">Similarity Scores Chart</h2>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 10 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="metric" />
          <YAxis domain={[0, 1]} />
          <Tooltip />
          <Bar dataKey="score" fill="rgb(var(--accent))" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
