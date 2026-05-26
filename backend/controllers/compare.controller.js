import Report from '../models/Report.js';
import Document from '../models/Document.js';
import { runAnalysis } from '../services/algorithmEngine.js';

/**
 * POST /api/compare/text
 * Compare two raw text inputs
 */
export const compareText = async (req, res) => {
  try {
    const { sourceText, targetText } = req.body;

    if (!sourceText || !targetText) {
      return res.status(400).json({ message: 'Both sourceText and targetText are required.' });
    }

    // Run the analysis engine
    const results = runAnalysis(sourceText, targetText);

    // Save report if user is authenticated
    let report = null;
    if (req.user) {
      report = await Report.create({
        userId: req.user._id,
        sourceText: sourceText.substring(0, 5000), // Safety limit
        targetText: targetText.substring(0, 5000),
        results,
        totalExecutionTime: results.totalExecutionTime,
      });
    }

    res.json({
      message: 'Comparison complete.',
      results,
      totalExecutionTime: results.totalExecutionTime,
      reportId: report?._id || null,
    });
  } catch (error) {
    console.error('Compare text error:', error);
    res.status(500).json({ message: 'Server error during comparison.' });
  }
};

/**
 * POST /api/compare
 * Compare two uploaded documents by their IDs
 */
export const compareDocuments = async (req, res) => {
  try {
    const { documentIds } = req.body;

    if (!documentIds || documentIds.length < 2) {
      return res.status(400).json({ message: 'At least 2 document IDs are required.' });
    }

    const docs = await Document.find({
      _id: { $in: documentIds },
      userId: req.user._id,
    });

    if (docs.length < 2) {
      return res.status(404).json({ message: 'Could not find the specified documents.' });
    }

    const source = docs[0].originalText;
    const target = docs[1].originalText;

    // Run the analysis engine
    const results = runAnalysis(source, target);

    const report = await Report.create({
      userId: req.user._id,
      documents: documentIds.slice(0, 2),
      sourceText: source.substring(0, 5000),
      targetText: target.substring(0, 5000),
      results,
      totalExecutionTime: results.totalExecutionTime,
    });

    res.json({
      message: 'Comparison complete.',
      results,
      totalExecutionTime: results.totalExecutionTime,
      reportId: report._id,
    });
  } catch (error) {
    console.error('Compare documents error:', error);
    res.status(500).json({ message: 'Server error during comparison.' });
  }
};

/**
 * GET /api/compare/reports
 * List all reports for the authenticated user
 */
export const getReports = async (req, res) => {
  try {
    const reports = await Report.find({ userId: req.user._id })
      .select('-sourceText -targetText -results.matchingSegments')
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({ reports });
  } catch (error) {
    console.error('Get reports error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

/**
 * GET /api/compare/reports/:id
 * Get a single detailed report
 */
export const getReport = async (req, res) => {
  try {
    const report = await Report.findOne({
      _id: req.params.id,
      userId: req.user._id,
    }).populate('documents', 'filename fileType fileSize');

    if (!report) {
      return res.status(404).json({ message: 'Report not found.' });
    }

    res.json({ report });
  } catch (error) {
    console.error('Get report error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};
