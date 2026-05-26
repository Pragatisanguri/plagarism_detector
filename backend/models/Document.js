import mongoose from 'mongoose';

const documentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    filename: {
      type: String,
      required: true,
      trim: true,
    },
    originalText: {
      type: String,
      required: true,
    },
    processedTokens: {
      type: [String],
      default: [],
    },
    fileType: {
      type: String,
      enum: ['pdf', 'txt', 'docx', 'text-input'],
      default: 'text-input',
    },
    fileSize: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

// Index for fast user-based queries
documentSchema.index({ userId: 1, createdAt: -1 });

const Document = mongoose.model('Document', documentSchema);
export default Document;
