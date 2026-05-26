/**
 * Z-Algorithm
 * Linear time string matching O(n + m).
 * The Z-array stores the length of the longest common prefix between S and S[i..len-1].
 */

export const zSearch = (text, pattern) => {
  if (!text || !pattern || pattern.length === 0) {
    return { matches: [], time: 0 };
  }

  const start = performance.now();
  
  // Concatenate pattern and text with a unique separator
  const concat = pattern + "$" + text;
  const n = concat.length;
  const z = new Array(n).fill(0);
  const matches = [];

  let l = 0, r = 0;
  for (let i = 1; i < n; i++) {
    if (i <= r) {
      z[i] = Math.min(r - i + 1, z[i - l]);
    }
    while (i + z[i] < n && concat[z[i]] === concat[i + z[i]]) {
      z[i]++;
    }
    if (i + z[i] - 1 > r) {
      l = i;
      r = i + z[i] - 1;
    }
  }

  // Find all indices where Z-value equals pattern length
  const pLen = pattern.length;
  for (let i = 0; i < n; i++) {
    if (z[i] === pLen) {
      matches.push(i - pLen - 1); // Adjust for pattern length and separator
    }
  }

  const end = performance.now();

  return {
    matches,
    time: Number((end - start).toFixed(4))
  };
};
