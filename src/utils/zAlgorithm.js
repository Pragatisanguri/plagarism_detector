// Utility to calculate the Z-Array for a given string
export const buildZArray = (str) => {
  const n = str.length;
  const Z = new Array(n).fill(0);
  
  let L = 0, R = 0;
  for (let i = 1; i < n; i++) {
    if (i > R) {
      // Outside the current Z-box, compute naively
      L = R = i;
      while (R < n && str[R - L] === str[R]) {
        R++;
      }
      Z[i] = R - L;
      R--;
    } else {
      // Inside Z-box, use previously computed values
      let k = i - L;
      if (Z[k] < R - i + 1) {
        Z[i] = Z[k];
      } else {
        L = i;
        while (R < n && str[R - L] === str[R]) {
          R++;
        }
        Z[i] = R - L;
        R--;
      }
    }
  }
  return Z;
};

export const zAlgorithmSearch = (text, pattern) => {
  if (!text || !pattern || pattern.length === 0 || text.length === 0 || pattern.length > text.length) {
    return { matches: [], executionTime: 0, zArray: [] };
  }

  const start = performance.now();

  // Concatenate pattern, a special character that is absent in text/pattern, and text
  const concatStr = pattern + "$" + text;
  const l = concatStr.length;
  const patternLength = pattern.length;

  const Z = buildZArray(concatStr);
  const matches = [];

  // Iterate over Z array. 
  // We only care about Z-values that correspond to the text portion.
  // The text portion begins at index patternLength + 1
  for (let i = patternLength + 1; i < l; i++) {
    if (Z[i] === patternLength) {
      // Index in the original text is (i - patternLength - 1)
      matches.push(i - patternLength - 1);
    }
  }

  const end = performance.now();

  return {
    matches,
    executionTime: Number((end - start).toFixed(4)),
    zArray: Z // Passing the full Z-Array for visualization
  };
};
