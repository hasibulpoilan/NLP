import axios from "axios";
import { AnalyzeResponse } from "./types";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export const analyzeWords = async (word1: string, word2: string) => {
  const response = await axios.post<AnalyzeResponse>(`${BASE_URL}/analyze`, { word1, word2 });
  return response.data;
};
