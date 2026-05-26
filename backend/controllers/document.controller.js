import Document from '../models/Document.js';
import { parseFile, getFileType } from '../utils/fileParser.js';
import fs from 'fs/promises';

/**
 * POST /api/documents/upload
 * Upload one or more files and extract text
 */
export const uploadDocuments = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'No files uploaded.' });
    }

    const documents = [];

    for (const file of req.files) {
      try {
        const text = await parseFile(file.path, file.mimetype);
        const fileType = getFileType(file.originalname);

        let doc = null;
        // Only save to DB if user is authenticated
        if (req.user) {
          doc = await Document.create({
            userId: req.user._id,
            filename: file.originalname,
            originalText: text,
            fileType,
            fileSize: file.size,
          });
        } else {
          // Anonymous mode: return extracted data without saving
          doc = {
            _id: `temp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            filename: file.originalname,
            originalText: text,
            fileType,
            fileSize: file.size,
            isAnonymous: true
          };
        }

        documents.push(doc);
      } catch (parseError) {
        console.error(`Failed to parse ${file.originalname}:`, parseError.message);
      } finally {
        // Clean up uploaded file from disk
        try {
          await fs.unlink(file.path);
        } catch {}
      }
    }

    if (documents.length === 0) {
      return res.status(400).json({ message: 'Failed to parse any uploaded files.' });
    }

    res.status(201).json({
      message: req.user 
        ? `${documents.length} document(s) uploaded successfully.`
        : `${documents.length} document(s) processed (Anonymous mode).`,
      documents,
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ message: 'Server error during upload.' });
  }
};

/**
 * GET /api/documents
 * List all documents for the authenticated user
 */
export const listDocuments = async (req, res) => {
  try {
    const documents = await Document.find({ userId: req.user._id })
      .select('-originalText -processedTokens') // Don't send full text in list
      .sort({ createdAt: -1 });

    res.json({ documents });
  } catch (error) {
    console.error('List documents error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

/**
 * GET /api/documents/:id
 * Get a single document with full text
 */
export const getDocument = async (req, res) => {
  try {
    const doc = await Document.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!doc) {
      return res.status(404).json({ message: 'Document not found.' });
    }

    res.json({ document: doc });
  } catch (error) {
    console.error('Get document error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

/**
 * DELETE /api/documents/:id
 * Delete a document
 */
export const deleteDocument = async (req, res) => {
  try {
    const doc = await Document.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!doc) {
      return res.status(404).json({ message: 'Document not found.' });
    }

    res.json({ message: 'Document deleted.' });
  } catch (error) {
    console.error('Delete document error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};
