export const rabinKarpSearch = (text, pattern) => {
  if (!text || !pattern || pattern.length === 0 || text.length === 0 || pattern.length > text.length) {
    return { matches: [], executionTime: 0, patternHash: null, collisions: 0 };
  }

  const start = performance.now();

  const matches = [];
  const n = text.length;
  const m = pattern.length;
  
  // DAA standard parameters
  const BASE = 256; 
  const PRIME = 1000000007; // Very large prime to minimize collisions

  let patternHash = 0;
  let textWindowHash = 0;
  let h = 1; // The multiplier for the most significant digit (BASE^(m-1) % PRIME)
  let collisions = 0;

  // Calculate h = Math.pow(BASE, m-1) % PRIME
  for (let i = 0; i < m - 1; i++) {
    h = (h * BASE) % PRIME;
  }

  // Calculate initial hash values for pattern and the first window of text
  for (let i = 0; i < m; i++) {
    patternHash = (BASE * patternHash + pattern.charCodeAt(i)) % PRIME;
    textWindowHash = (BASE * textWindowHash + text.charCodeAt(i)) % PRIME;
  }

  // Slide the pattern over text one by one
  for (let i = 0; i <= n - m; i++) {
    
    // If hash values match, verify character by character to handle collisions
    if (patternHash === textWindowHash) {
      let isMatch = true;
      for (let j = 0; j < m; j++) {
        if (text[i + j] !== pattern[j]) {
          isMatch = false;
          collisions++; // Hash matched but strings didn't! A textbook collision.
          break;
        }
      }
      if (isMatch) {
        matches.push(i);
      }
    }

    // Calculate hash value for next window of text: 
    // Remove leading digit, add trailing digit
    if (i < n - m) {
      // (textWindowHash - text[i]*h) could be negative, so add PRIME to keep it positive
      textWindowHash = (BASE * (textWindowHash - text.charCodeAt(i) * h) + text.charCodeAt(i + m)) % PRIME;
      
      if (textWindowHash < 0) {
        textWindowHash = textWindowHash + PRIME;
      }
    }
  }

  const end = performance.now();

  return {
    matches,
    executionTime: Number((end - start).toFixed(4)),
    patternHash,
    collisions
  };
};
