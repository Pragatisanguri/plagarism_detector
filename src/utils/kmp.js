// Utility function to build the Longest Prefix Suffix (LPS) array
export const buildLPS = (pattern) => {
  const m = pattern.length;
  const lps = new Array(m).fill(0);
  let len = 0; // length of the previous longest prefix suffix
  let i = 1;

  while (i < m) {
    if (pattern[i] === pattern[len]) {
      len++;
      lps[i] = len;
      i++;
    } else {
      if (len !== 0) {
        len = lps[len - 1]; // Fall back in the pattern
      } else {
        lps[i] = 0;
        i++;
      }
    }
  }
  return lps;
};

// KMP Search Algorithm
// Returns an object: { matches: [indices], executionTime: ms, lps: [...] }
export const kmpSearch = (text, pattern) => {
  if (!text || !pattern || pattern.length === 0 || text.length === 0) {
    return { matches: [], executionTime: 0, lps: [] };
  }

  // Use performance.now for high-resolution timing
  const start = performance.now();

  const lps = buildLPS(pattern);
  const matches = [];
  let i = 0; // index for text
  let j = 0; // index for pattern

  const n = text.length;
  const m = pattern.length;

  while (i < n) {
    if (pattern[j] === text[i]) {
      j++;
      i++;
    }

    if (j === m) {
      // Found a match
      matches.push(i - j);
      j = lps[j - 1]; // Reset j based on LPS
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
    executionTime: Number((end - start).toFixed(4)), // in ms
    lps
  };
};
