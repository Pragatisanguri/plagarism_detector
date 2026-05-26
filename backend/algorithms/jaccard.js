/**
 * Jaccard Similarity
 * Measure overlap between sets of n-gram shingles.
 */

export const jaccardSimilarity = (tokens1, tokens2, n = 3) => {
  const start = performance.now();
  
  if (!Array.isArray(tokens1) || !Array.isArray(tokens2)) {
    return { score: 0, intersection: 0, union: 0, time: 0 };
  }

  const shingles1 = getNGramsFromTokens(tokens1, n);
  const shingles2 = getNGramsFromTokens(tokens2, n);

  if (shingles1.size === 0 && shingles2.size === 0) {
    return { score: 0, intersection: 0, union: 0, time: 0 };
  }

  const intersection = new Set([...shingles1].filter(x => shingles2.has(x)));
  const union = new Set([...shingles1, ...shingles2]);

  const score = (intersection.size / union.size) * 100;
  
  const end = performance.now();

  return {
    score: Number(score.toFixed(2)),
    intersection: intersection.size,
    union: union.size,
    time: Number((end - start).toFixed(4))
  };
};

function getNGramsFromTokens(tokens, n) {
  const grams = new Set();
  if (tokens.length < n) {
    // Fallback to smaller n if not enough tokens
    if (tokens.length > 0) {
      grams.add(tokens.join(' '));
    }
    return grams;
  }
  
  for (let i = 0; i <= tokens.length - n; i++) {
    grams.add(tokens.slice(i, i + n).join(' '));
  }
  return grams;
}
