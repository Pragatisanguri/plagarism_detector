/**
 * Rabin-Karp Algorithm
 * Hash-based pattern matching using rolling hash.
 */

export const rabinKarpSearch = (text, pattern) => {
  if (!text || !pattern || pattern.length === 0 || pattern.length > text.length) {
    return { matches: [], collisions: 0, time: 0 };
  }

  const start = performance.now();
  const n = text.length;
  const m = pattern.length;
  const BASE = 256;
  const PRIME = 1000000007;

  let patternHash = 0;
  let windowHash = 0;
  let h = 1;
  let collisions = 0;
  const matches = [];

  // h = BASE^(m-1) % PRIME
  for (let i = 0; i < m - 1; i++) {
    h = (h * BASE) % PRIME;
  }

  // Calculate initial hashes
  for (let i = 0; i < m; i++) {
    patternHash = (BASE * patternHash + pattern.charCodeAt(i)) % PRIME;
    windowHash = (BASE * windowHash + text.charCodeAt(i)) % PRIME;
  }

  for (let i = 0; i <= n - m; i++) {
    if (patternHash === windowHash) {
      // Potential match, verify characters
      let match = true;
      for (let j = 0; j < m; j++) {
        if (text[i + j] !== pattern[j]) {
          match = false;
          collisions++;
          break;
        }
      }
      if (match) matches.push(i);
    }

    if (i < n - m) {
      // Rolling hash: remove leading char, add trailing char
      windowHash = (BASE * (windowHash - text.charCodeAt(i) * h) + text.charCodeAt(i + m)) % PRIME;
      if (windowHash < 0) windowHash += PRIME;
    }
  }

  const end = performance.now();

  return {
    matches,
    collisions,
    time: Number((end - start).toFixed(4))
  };
};
