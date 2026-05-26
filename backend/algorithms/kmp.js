/**
 * Knuth-Morris-Pratt (KMP) Algorithm
 * Exact pattern matching with O(n + m) time complexity.
 */

export const kmpSearch = (text, pattern) => {
  if (!text || !pattern || pattern.length === 0) {
    return { matches: [], time: 0 };
  }

  const start = performance.now();
  const n = text.length;
  const m = pattern.length;
  const lps = buildLPS(pattern);
  const matches = [];

  let i = 0; // index for text
  let j = 0; // index for pattern

  while (i < n) {
    if (pattern[j] === text[i]) {
      j++;
      i++;
    }

    if (j === m) {
      matches.push(i - j);
      j = lps[j - 1];
    } else if (i < n && pattern[j] !== text[i]) {
      if (j !== 0) {
        j = lps[j - 1];
      } else {
        i++;
      }
    }
  }

  const end = performance.now();

  return {
    matches,
    time: Number((end - start).toFixed(4))
  };
};

function buildLPS(pattern) {
  const m = pattern.length;
  const lps = new Array(m).fill(0);
  let len = 0;
  let i = 1;

  while (i < m) {
    if (pattern[i] === pattern[len]) {
      len++;
      lps[i] = len;
      i++;
    } else {
      if (len !== 0) {
        len = lps[len - 1];
      } else {
        lps[i] = 0;
        i++;
      }
    }
  }
  return lps;
}
