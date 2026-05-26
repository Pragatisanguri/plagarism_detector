import { kmpSearch } from '../algorithms/kmp.js';
import { rabinKarpSearch } from '../algorithms/rabinKarp.js';
import { zSearch } from '../algorithms/zAlgorithm.js';
import { lcsCompare } from '../algorithms/lcs.js';
import { jaccardSimilarity } from '../algorithms/jaccard.js';
import { cosineSimilarity } from '../algorithms/cosine.js';
import { processText } from './textProcessor.js';

/**
 * Algorithm Engine
 * Coordinates all matching algorithms and computes weighted score.
 */
export const runAnalysis = (sourceText, targetText) => {
  const start = performance.now();

  const source = sourceText.trim();
  const target = targetText.trim();

  if (!source || !target) {
    return {
      overallSimilarity: 0,
      algorithmScores: {},
      matchingSegments: [],
      totalExecutionTime: 0
    };
  }

  // 1. Pre-process text for NLP algorithms
  const processedSource = processText(source);
  const processedTarget = processText(target);

  // 2. Exact Match Algorithms (on chunks of target)
  const targetChunks = target.split(/[.!?\n]+/)
    .map(s => s.trim())
    .filter(s => s.length > 15); 

  let kmpMatches = 0;
  let rkMatches = 0;
  let zMatches = 0;
  let kmpTotalTime = 0;
  let rkTotalTime = 0;
  let zTotalTime = 0;

  const rawSegments = [];

  for (const chunk of targetChunks) {
    const chunkLower = chunk.toLowerCase();
    const sourceLower = source.toLowerCase();

    const kmp = kmpSearch(sourceLower, chunkLower);
    const rk = rabinKarpSearch(sourceLower, chunkLower);
    const zAlgo = zSearch(sourceLower, chunkLower);
    
    kmpTotalTime += kmp.time;
    rkTotalTime += rk.time;
    zTotalTime += zAlgo.time;

    if (kmp.matches.length > 0) kmpMatches++;
    if (rk.matches.length > 0) rkMatches++;
    if (zAlgo.matches.length > 0) {
      zMatches++;
      // Track segments for highlighting
      const firstMatch = zAlgo.matches[0];
      rawSegments.push({
        sourceStart: firstMatch,
        sourceEnd: firstMatch + chunk.length,
        targetStart: target.toLowerCase().indexOf(chunkLower),
        targetEnd: target.toLowerCase().indexOf(chunkLower) + chunk.length,
        text: chunk
      });
    }
  }

  const kmpScore = targetChunks.length > 0 ? (kmpMatches / targetChunks.length) * 100 : 0;
  const rkScore = targetChunks.length > 0 ? (rkMatches / targetChunks.length) * 100 : 0;
  const zScore = targetChunks.length > 0 ? (zMatches / targetChunks.length) * 100 : 0;

  // 3. Structural & Vector Algorithms
  const lcs = lcsCompare(source, target);
  const jaccard = jaccardSimilarity(processedSource.tokens, processedTarget.tokens);
  const cosine = cosineSimilarity(processedSource.tokens, processedTarget.tokens);

  // 4. Normalize and Weight Scores
  // Accuracy-driven weights
  const weightedScore = (
    0.15 * kmpScore +
    0.10 * rkScore +
    0.15 * zScore +
    0.25 * lcs.score +
    0.15 * jaccard.score +
    0.20 * cosine.score
  );

  // 5. Merge overlapping segments for cleaner highlighting
  const matchingSegments = mergeSegments(rawSegments);

  const end = performance.now();

  return {
    overallSimilarity: Number(weightedScore.toFixed(2)),
    algorithmScores: {
      kmp: { score: Number(kmpScore.toFixed(2)), matchCount: kmpMatches, executionTime: Number(kmpTotalTime.toFixed(4)) },
      rabinKarp: { score: Number(rkScore.toFixed(2)), matchCount: rkMatches, executionTime: Number(rkTotalTime.toFixed(4)) },
      zAlgorithm: { score: Number(zScore.toFixed(2)), matchCount: zMatches, executionTime: Number(zTotalTime.toFixed(4)) },
      lcs: { score: lcs.score, length: lcs.length, executionTime: lcs.time },
      jaccard: { score: jaccard.score, executionTime: jaccard.time },
      cosine: { score: cosine.score, executionTime: cosine.time }
    },
    matchingSegments,
    weightedScore: Number(weightedScore.toFixed(2)),
    totalExecutionTime: Number((end - start).toFixed(4))
  };
};

function mergeSegments(segments) {
  if (segments.length <= 1) return segments;

  // Sort by target start index
  segments.sort((a, b) => a.targetStart - b.targetStart);

  const merged = [];
  let current = segments[0];

  for (let i = 1; i < segments.length; i++) {
    const next = segments[i];
    // If overlapping or very close
    if (next.targetStart <= current.targetEnd + 5) {
      current.targetEnd = Math.max(current.targetEnd, next.targetEnd);
      current.sourceEnd = Math.max(current.sourceEnd, next.sourceEnd);
      // text might be disjoint, but for highlighting it's okay to merge
    } else {
      merged.push(current);
      current = next;
    }
  }
  merged.push(current);
  return merged;
}
