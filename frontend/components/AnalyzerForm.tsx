"use client";

type Props = {
  word1: string;
  word2: string;
  isLoading: boolean;
  onWord1Change: (value: string) => void;
  onWord2Change: (value: string) => void;
  onSubmit: () => void;
};

export default function AnalyzerForm({
  word1,
  word2,
  isLoading,
  onWord1Change,
  onWord2Change,
  onSubmit
}: Props) {
  return (
    <div className="glass-card p-6">
      <h2 className="text-lg font-semibold mb-4">Analyze Word Pair</h2>
      <div className="grid md:grid-cols-2 gap-4">
        <input
          value={word1}
          onChange={(event) => onWord1Change(event.target.value)}
          placeholder="Enter first word"
          className="rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-4 py-3 outline-none focus:ring-2 focus:ring-accent"
        />
        <input
          value={word2}
          onChange={(event) => onWord2Change(event.target.value)}
          placeholder="Enter second word"
          className="rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-4 py-3 outline-none focus:ring-2 focus:ring-accent"
        />
      </div>
      <button
        type="button"
        disabled={isLoading}
        onClick={onSubmit}
        className="mt-4 rounded-xl bg-accent px-5 py-2.5 text-white font-medium disabled:opacity-60"
      >
        {isLoading ? "Analyzing..." : "Analyze Similarity"}
      </button>
    </div>
  );
}
