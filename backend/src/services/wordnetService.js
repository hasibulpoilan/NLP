import natural from "natural";

const wordnet = new natural.WordNet();

const tokenize = (text = "") =>
  text
    .toLowerCase()
    .replace(/[^a-z\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

const jaccardSimilarity = (arr1, arr2) => {
  const set1 = new Set(arr1);
  const set2 = new Set(arr2);
  const intersection = [...set1].filter((item) => set2.has(item)).length;
  const union = new Set([...set1, ...set2]).size;
  return union === 0 ? 0 : intersection / union;
};

const lookupWord = (word) =>
  new Promise((resolve, reject) => {
    wordnet.lookup(word, (results) => {
      if (!results) {
        reject(new Error("WordNet lookup failed."));
        return;
      }
      resolve(results);
    });
  });

export const computeWordNetSimilarity = async (word1, word2) => {
  const synsets1 = await lookupWord(word1);
  const synsets2 = await lookupWord(word2);

  if (!synsets1.length || !synsets2.length) {
    return {
      score: null,
      note: "No WordNet synsets found for one or both words."
    };
  }

  let highest = 0;

  for (const set1 of synsets1) {
    for (const set2 of synsets2) {
      const tokens1 = [...(set1.synonyms || []), ...tokenize(set1.gloss || "")];
      const tokens2 = [...(set2.synonyms || []), ...tokenize(set2.gloss || "")];
      highest = Math.max(highest, jaccardSimilarity(tokens1, tokens2));
    }
  }

  return {
    score: Number(highest.toFixed(4)),
    note: "WordNet score is estimated using synset and gloss token overlap."
  };
};
