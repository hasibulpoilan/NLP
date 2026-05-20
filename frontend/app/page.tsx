"use client";

import { useState } from "react";
import AnalyzerForm from "../components/AnalyzerForm";
import Loader from "../components/Loader";
import ResultCards from "../components/ResultCards";
import SamplePairs from "../components/SamplePairs";
import SimilarityChart from "../components/SimilarityChart";
import ThemeToggle from "../components/ThemeToggle";
import { analyzeWords } from "../lib/api";
import { AnalyzeResponse, SamplePair } from "../lib/types";

const defaultPairs: SamplePair[] = [
  { word1: "king", word2: "queen", description: "Royal relation" },
  { word1: "car", word2: "vehicle", description: "Category relation" },
  { word1: "apple", word2: "orange", description: "Fruit relation" },
  { word1: "dog", word2: "cat", description: "Animal relation" }
];

export default function HomePage() {
  const [word1, setWord1] = useState("king");
  const [word2, setWord2] = useState("queen");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<AnalyzeResponse | null>(null);
  const [pairs, setPairs] = useState<SamplePair[]>(defaultPairs);

  const handleAnalyze = async (customWord1?: string, customWord2?: string) => {
    const inputWord1 = (customWord1 ?? word1).trim();
    const inputWord2 = (customWord2 ?? word2).trim();

    if (!inputWord1 || !inputWord2) {
      setError("Please enter both words.");
      return;
    }

    try {
      setError("");
      setIsLoading(true);
      setWord1(inputWord1);
      setWord2(inputWord2);
      const response = await analyzeWords(inputWord1, inputWord2);
      setResult(response);
      if (response.samplePairs?.length) {
        setPairs(response.samplePairs);
      }
    } catch (_requestError: unknown) {
      setError("Unable to analyze words right now. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen p-4 md:p-8 bg-gradient-to-br from-blue-100/60 to-indigo-100/40 dark:from-slate-950 dark:to-slate-900">
      <div className="max-w-6xl mx-auto space-y-6">
        <header className="glass-card p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Semantic Similarity Analyzer</h1>
            <p className="text-muted text-sm mt-1">
              Compare two words with WordNet and cosine similarity.
            </p>
          </div>
          <ThemeToggle />
        </header>

        <AnalyzerForm
          word1={word1}
          word2={word2}
          isLoading={isLoading}
          onWord1Change={setWord1}
          onWord2Change={setWord2}
          onSubmit={() => handleAnalyze()}
        />

        <SamplePairs pairs={pairs} onSelect={(left, right) => handleAnalyze(left, right)} />

        {error ? <p className="text-red-500 text-sm">{error}</p> : null}
        {isLoading ? <Loader /> : null}

        {result ? (
          <section className="space-y-6">
            <ResultCards result={result} />
            <SimilarityChart result={result} />
            <div className="glass-card p-6">
              <h2 className="text-lg font-semibold mb-2">Analysis</h2>
              <p className="text-sm text-muted">
                For <span className="font-semibold text-text">{result.input.word1}</span> and{" "}
                <span className="font-semibold text-text">{result.input.word2}</span>, the analyzer reports:{" "}
                <span className="font-semibold text-text">{result.analysis}</span>
              </p>
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}
