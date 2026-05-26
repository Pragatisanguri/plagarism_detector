import natural from 'natural';

const tokenizer = new natural.WordTokenizer();
const stopwords = natural.stopwords;
const stemmer = natural.PorterStemmer;

/**
 * Text Processing Pipeline
 * lowercase -> tokenize -> stopword removal -> stemming
 */
export const processText = (text) => {
  if (!text) return { original: '', tokens: [], processed: '' };

  // 1. Lowercase and Tokenize
  const rawTokens = tokenizer.tokenize(text.toLowerCase());

  // 2. Remove Stopwords and small noise
  const filteredTokens = rawTokens.filter(token => 
    !stopwords.includes(token) && token.length > 1
  );

  // 3. Stemming
  const stemmedTokens = filteredTokens.map(token => stemmer.stem(token));

  return {
    original: text,
    tokens: stemmedTokens,
    processed: stemmedTokens.join(' ')
  };
};

/**
 * Generate N-grams from tokens
 */
export const generateNGrams = (tokens, n = 3) => {
  return natural.NGrams.ngrams(tokens, n).map(gram => gram.join(' '));
};
