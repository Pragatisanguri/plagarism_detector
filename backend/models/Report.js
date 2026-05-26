import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    documents: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Document',
      },
    ],
    // Store raw text for reports created via text-input (no saved documents)
    sourceText: { type: String, default: '' },
    targetText: { type: String, default: '' },
    results: {
      overallSimilarity: { type: Number, default: 0 },
      algorithmScores: {
        kmp: {
          score: { type: Number, default: 0 },
          matchCount: { type: Number, default: 0 },
          matches: { type: [Number], default: [] },
          executionTime: { type: Number, default: 0 },
        },
        rabinKarp: {
          score: { type: Number, default: 0 },
          matchCount: { type: Number, default: 0 },
          matches: { type: [Number], default: [] },
          collisions: { type: Number, default: 0 },
          executionTime: { type: Number, default: 0 },
        },
        lcs: {
          score: { type: Number, default: 0 },
          length: { type: Number, default: 0 },
          executionTime: { type: Number, default: 0 },
        },
        jaccard: {
          score: { type: Number, default: 0 },
          intersection: { type: Number, default: 0 },
          union: { type: Number, default: 0 },
          executionTime: { type: Number, default: 0 },
        },
        cosine: {
          score: { type: Number, default: 0 },
          executionTime: { type: Number, default: 0 },
        },
      },
      matchingSegments: [
        {
          sourceStart: Number,
          sourceEnd: Number,
          targetStart: Number,
          targetEnd: Number,
          text: String,
        },
      ],
      weightedScore: { type: Number, default: 0 },
    },
    totalExecutionTime: { type: Number, default: 0 },
  },
  { timestamps: true }
);

reportSchema.index({ userId: 1, createdAt: -1 });

const Report = mongoose.model('Report', reportSchema);
export default Report;
