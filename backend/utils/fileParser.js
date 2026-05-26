import fs from 'fs/promises';
import path from 'path';

/**
 * Parse uploaded file and extract plain text content.
 * Supports: .txt, .pdf, .docx
 */
export const parseFile = async (filePath, mimetype) => {
  const ext = path.extname(filePath).toLowerCase();

  try {
    if (ext === '.txt' || mimetype === 'text/plain') {
      return await parseTxt(filePath);
    }

    if (ext === '.pdf' || mimetype === 'application/pdf') {
      return await parsePdf(filePath);
    }

    if (
      ext === '.docx' ||
      mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ) {
      return await parseDocx(filePath);
    }

    throw new Error(`Unsupported file type: ${ext}`);
  } catch (error) {
    throw new Error(`File parsing failed: ${error.message}`);
  }
};

/** Parse plain text file */
const parseTxt = async (filePath) => {
  const content = await fs.readFile(filePath, 'utf-8');
  return content.trim();
};

/** Parse PDF file using pdf-parse */
const parsePdf = async (filePath) => {
  // Dynamic import to avoid issues if pdf-parse has native deps
  const pdfParse = (await import('pdf-parse')).default;
  const dataBuffer = await fs.readFile(filePath);
  const data = await pdfParse(dataBuffer);
  return data.text.trim();
};

/** Parse DOCX file using mammoth */
const parseDocx = async (filePath) => {
  const mammoth = await import('mammoth');
  const result = await mammoth.extractRawText({ path: filePath });
  return result.value.trim();
};

/**
 * Determine file type from extension
 */
export const getFileType = (filename) => {
  const ext = path.extname(filename).toLowerCase();
  const typeMap = { '.pdf': 'pdf', '.txt': 'txt', '.docx': 'docx' };
  return typeMap[ext] || 'txt';
};
