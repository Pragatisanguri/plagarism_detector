/**
 * Cosine Similarity
 * Angular proximity between term frequency vectors.
 */

export const cosineSimilarity = (tokens1, tokens2) => {
  const start = performance.now();
  
  if (!Array.isArray(tokens1) || !Array.isArray(tokens2)) {
    return { score: 0, time: 0 };
  }

  const tf1 = getTermFrequency(tokens1);
  const tf2 = getTermFrequency(tokens2);

  const allTerms = new Set([...Object.keys(tf1), ...Object.keys(tf2)]);
  if (allTerms.size === 0) {
    return { score: 0, time: 0 };
  }

  let dotProduct = 0;
  let mag1 = 0;
  let mag2 = 0;

  for (const term of allTerms) {
    const v1 = tf1[term] || 0;
    const v2 = tf2[term] || 0;
    dotProduct += v1 * v2;
    mag1 += v1 * v1;
    mag2 += v2 * v2;
  }

  const magnitude = Math.sqrt(mag1) * Math.sqrt(mag2);
  const score = magnitude === 0 ? 0 : (dotProduct / magnitude) * 100;
  
  const end = performance.now();

  return {
    score: Number(score.toFixed(2)),
    time: Number((end - start).toFixed(4))
  };
};

function getTermFrequency(tokens) {
  const tf = {};
  for (const word of tokens) {
    const w = word.toLowerCase();
    tf[w] = (tf[w] || 0) + 1;
  }
  return tf;
}
