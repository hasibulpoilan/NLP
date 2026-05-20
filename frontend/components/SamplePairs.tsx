"use client";

import { SamplePair } from "../lib/types";

type Props = {
  pairs: SamplePair[];
  onSelect: (word1: string, word2: string) => void;
};

export default function SamplePairs({ pairs, onSelect }: Props) {
  return (
    <div className="glass-card p-6">
      <h2 className="text-lg font-semibold mb-4">Sample Word Pairs</h2>
      <div className="grid sm:grid-cols-2 gap-3">
        {pairs.map((pair) => (
          <button
            key={`${pair.word1}-${pair.word2}`}
            type="button"
            onClick={() => onSelect(pair.word1, pair.word2)}
            className="text-left rounded-xl border border-slate-200 dark:border-slate-700 p-3 hover:border-accent transition-colors"
          >
            <p className="font-medium">
              {pair.word1} - {pair.word2}
            </p>
            <p className="text-xs text-muted">{pair.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
