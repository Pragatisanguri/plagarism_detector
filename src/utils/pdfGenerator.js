import { jsPDF } from 'jspdf';

/**
 * Generates a detailed PDF report for a plagiarism analysis.
 */
export const generateReportPDF = (report) => {
  const doc = new jsPDF();
  const { results, sourceText, targetText, createdAt, _id } = report;
  const reportId = _id.substring(_id.length - 8).toUpperCase();
  const date = new Date(createdAt).toLocaleString();

  // Colors
  const primaryColor = [59, 130, 246]; // #3b82f6
  const accentColor = [239, 68, 68];   // #ef4444
  const darkColor = [30, 41, 59];     // #1e293b
  const mutedColor = [100, 116, 139]; // #64748b

  // --- Header ---
  doc.setFillColor(...darkColor);
  doc.rect(0, 0, 210, 40, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text('AlgoPlagX', 15, 20);
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('Advanced Plagiarism Detection System', 15, 28);
  
  doc.setFontSize(12);
  doc.text(`REPORT #${reportId}`, 195, 20, { align: 'right' });
  doc.setFontSize(8);
  doc.text(`Generated on: ${date}`, 195, 28, { align: 'right' });

  // --- Summary Section ---
  let y = 55;
  doc.setTextColor(...darkColor);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('Analysis Summary', 15, y);
  
  y += 10;
  doc.setDrawColor(200, 200, 200);
  doc.line(15, y, 195, y);
  
  y += 15;
  // Similarity Score Box
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(15, y, 60, 35, 3, 3, 'F');
  
  doc.setFontSize(10);
  doc.setTextColor(...mutedColor);
  doc.text('OVERALL SIMILARITY', 20, y + 10);
  
  doc.setFontSize(24);
  doc.setTextColor(...(results.overallSimilarity > 50 ? accentColor : primaryColor));
  doc.text(`${results.overallSimilarity.toFixed(1)}%`, 20, y + 25);

  // Verdict Box
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(80, y, 115, 35, 3, 3, 'F');
  
  doc.setFontSize(10);
  doc.setTextColor(...mutedColor);
  doc.text('ANALYSIS VERDICT', 85, y + 10);
  
  doc.setFontSize(14);
  doc.setTextColor(...darkColor);
  const verdict = results.overallSimilarity > 70 ? 'CRITICAL MATCH DETECTED' : 
                  results.overallSimilarity > 40 ? 'MODERATE PLAGIARISM' : 
                  results.overallSimilarity > 15 ? 'LOW SIMILARITY' : 'UNIQUE CONTENT';
  doc.text(verdict, 85, y + 22);
  
  doc.setFontSize(9);
  doc.setTextColor(...mutedColor);
  doc.text(`Total Execution Time: ${report.totalExecutionTime.toFixed(2)} ms`, 85, y + 30);

  // --- Algorithm Breakdown ---
  y += 55;
  doc.setTextColor(...darkColor);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Algorithm Metrics', 15, y);
  
  y += 8;
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  
  const algos = [
    { name: 'KMP (Exact Match)', score: results.algorithmScores.kmp.score, detail: `${results.algorithmScores.kmp.matchCount} matches` },
    { name: 'Rabin-Karp (Hash)', score: results.algorithmScores.rabinKarp.score, detail: `${results.algorithmScores.rabinKarp.collisions} collisions` },
    { name: 'LCS (Structural)', score: results.algorithmScores.lcs.score, detail: `Length: ${results.algorithmScores.lcs.length}` },
    { name: 'Jaccard (Overlap)', score: results.algorithmScores.jaccard.score, detail: `Overlap: ${results.algorithmScores.jaccard.intersection}` },
    { name: 'Cosine (Semantic)', score: results.algorithmScores.cosine.score, detail: '-' }
  ];

  algos.forEach((algo, index) => {
    const rowY = y + (index * 10);
    doc.setTextColor(...darkColor);
    doc.text(algo.name, 15, rowY);
    
    // Bar
    doc.setFillColor(226, 232, 240);
    doc.rect(70, rowY - 4, 100, 4, 'F');
    doc.setFillColor(...primaryColor);
    doc.rect(70, rowY - 4, Math.max(1, algo.score), 4, 'F');
    
    doc.setTextColor(...mutedColor);
    doc.text(`${algo.score.toFixed(1)}%`, 175, rowY);
    doc.setFontSize(7);
    doc.text(algo.detail, 70, rowY + 3);
    doc.setFontSize(9);
  });

  // --- Matching Segments ---
  y += 70;
  if (y > 250) {
    doc.addPage();
    y = 20;
  }
  
  doc.setTextColor(...darkColor);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Detected Matches', 15, y);
  
  y += 10;
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  
  if (results.matchingSegments.length === 0) {
    doc.text('No significant matching segments detected.', 15, y);
  } else {
    results.matchingSegments.slice(0, 15).forEach((segment, index) => {
      if (y > 270) {
        doc.addPage();
        y = 20;
      }
      
      doc.setTextColor(...mutedColor);
      doc.text(`Match #${index + 1}:`, 15, y);
      
      doc.setTextColor(...darkColor);
      const text = segment.text.replace(/\n/g, ' ').substring(0, 180) + (segment.text.length > 180 ? '...' : '');
      const lines = doc.splitTextToSize(text, 170);
      doc.text(lines, 20, y + 5);
      
      y += 10 + (lines.length * 4);
    });
    
    if (results.matchingSegments.length > 15) {
      doc.setFontSize(8);
      doc.setTextColor(...mutedColor);
      doc.text(`... and ${results.matchingSegments.length - 15} more matches. View the full report online for details.`, 15, y);
    }
  }

  // --- Footer ---
  const pageCount = doc.internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(...mutedColor);
    doc.text(`AlgoPlagX Analysis Report - Confidential`, 105, 285, { align: 'center' });
    doc.text(`Page ${i} of ${pageCount}`, 195, 285, { align: 'right' });
  }

  doc.save(`AlgoPlagX_Report_${reportId}.pdf`);
};
