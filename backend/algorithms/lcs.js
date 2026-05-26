/**
 * Longest Common Subsequence (LCS)
 * Dynamic programming approach for sentence-level similarity.
 */

export const lcsCompare = (text1, text2) => {
  const start = performance.now();
  
  // Split into sentences for structural comparison
  const s1 = text1.split(/[.!?]+/).map(s => s.trim()).filter(Boolean);
  const s2 = text2.split(/[.!?]+/).map(s => s.trim()).filter(Boolean);
  
  const m = s1.length;
  const n = s2.length;

  if (m === 0 || n === 0) {
    return { score: 0, length: 0, time: 0 };
  }

  // Space-optimized DP (O(min(n,m)) space)
  let prev = new Array(n + 1).fill(0);
  let curr = new Array(n + 1).fill(0);

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (s1[i - 1].toLowerCase() === s2[j - 1].toLowerCase()) {
        curr[j] = prev[j - 1] + 1;
      } else {
        curr[j] = Math.max(prev[j], curr[j - 1]);
      }
    }
    [prev, curr] = [curr, new Array(n + 1).fill(0)];
  }

  const lcsLen = prev[n];
  const score = (lcsLen / Math.max(m, n)) * 100;
  
  const end = performance.now();

  return {
    score: Number(score.toFixed(2)),
    length: lcsLen,
    time: Number((end - start).toFixed(4))
  };
};
