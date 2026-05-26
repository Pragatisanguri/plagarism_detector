import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, FileText, Calendar, Clock, Percent, AlertCircle, Download, ExternalLink } from 'lucide-react';
import { compareAPI } from '../api/client';
import { generateReportPDF } from '../utils/pdfGenerator';
import DashboardPlaceholder from '../components/DashboardPlaceholder';
import MatchList from '../components/MatchList';
import DualInputPanel from '../components/DualInputPanel';

const ReportDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const res = await compareAPI.getReport(id);
        setReport(res.data.report);
      } catch (err) {
        console.error('Failed to fetch report:', err);
        setError('Failed to load report. It may have been deleted or you don\'t have permission to view it.');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchReport();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="text-muted mt-4 font-medium">Loading detailed analysis...</p>
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="max-w-2xl mx-auto mt-20 p-8 bg-panel rounded-2xl border border-panelHover text-center shadow-xl">
        <AlertCircle className="w-16 h-16 text-accent mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-text mb-2">Error Loading Report</h2>
        <p className="text-muted mb-8">{error || 'Report not found.'}</p>
        <button 
          onClick={() => navigate('/history')}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary text-white font-semibold transition-all hover:bg-blue-600"
        >
          <ChevronLeft className="w-4 h-4" /> Back to History
        </button>
      </div>
    );
  }

  const { results, sourceText, targetText, createdAt, totalExecutionTime } = report;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {/* Navigation & Actions */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate('/history')}
              className="p-2.5 rounded-xl bg-panel border border-panelHover text-muted hover:text-text transition-all"
              title="Back to History"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-widest mb-1">
                <FileText className="w-3 h-3" /> Detailed Analysis Report
              </div>
              <h1 className="text-2xl font-black text-text">
                Report #{id.substring(id.length - 6).toUpperCase()}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex flex-col items-end mr-4">
              <div className="flex items-center gap-1.5 text-xs text-muted">
                <Calendar className="w-3 h-3" /> {new Date(createdAt).toLocaleDateString()}
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-muted/60">
                <Clock className="w-3 h-3" /> {new Date(createdAt).toLocaleTimeString()}
              </div>
            </div>
            {/* Download button could be implemented later */}
            <button 
              onClick={() => generateReportPDF(report)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white hover:bg-blue-600 transition-all text-sm font-semibold shadow-lg shadow-primary/20"
            >
              <Download className="w-4 h-4" /> Download PDF
            </button>
          </div>
        </div>

        {/* Top Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-panel p-5 rounded-2xl border border-panelHover shadow-sm">
            <p className="text-[10px] font-bold text-muted uppercase tracking-wider mb-2">Overall Similarity</p>
            <div className="flex items-end justify-between">
              <div className="flex items-center gap-2">
                <Percent className={`w-5 h-5 ${results.overallSimilarity > 50 ? 'text-accent' : 'text-success'}`} />
                <span className={`text-3xl font-black ${results.overallSimilarity > 50 ? 'text-accent' : 'text-text'}`}>
                  {results.overallSimilarity.toFixed(1)}%
                </span>
              </div>
              <div className="text-[10px] font-medium text-muted mb-1">
                {results.overallSimilarity > 50 ? 'HIGH MATCH' : 'LOW MATCH'}
              </div>
            </div>
            <div className="mt-3 w-full bg-background h-1.5 rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-1000 ${results.overallSimilarity > 50 ? 'bg-accent' : 'bg-success'}`}
                style={{ width: `${results.overallSimilarity}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-panel p-5 rounded-2xl border border-panelHover shadow-sm">
            <p className="text-[10px] font-bold text-muted uppercase tracking-wider mb-2">Algorithm Used</p>
            <div className="flex items-center gap-3 mt-1">
              <div className="p-2 bg-primary/10 rounded-lg text-primary">
                <ExternalLink className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-text">Hybrid Engine</p>
                <p className="text-[10px] text-muted">KMP, Rabin-Karp, LCS, Jaccard</p>
              </div>
            </div>
          </div>

          <div className="bg-panel p-5 rounded-2xl border border-panelHover shadow-sm">
            <p className="text-[10px] font-bold text-muted uppercase tracking-wider mb-2">Execution Performance</p>
            <div className="flex items-center gap-3 mt-1">
              <div className="p-2 bg-success/10 rounded-lg text-success">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-text">{totalExecutionTime.toFixed(2)} ms</p>
                <p className="text-[10px] text-muted">Total analysis time</p>
              </div>
            </div>
          </div>
        </div>

        {/* Text View Area */}
        <div className="mb-8">
          <DualInputPanel
            sourceText={sourceText}
            targetText={targetText}
            readOnly={true}
            sourceSegments={results.matchingSegments.map(s => ({ start: s.sourceStart, end: s.sourceEnd }))}
            targetSegments={results.matchingSegments.map(s => ({ start: s.targetStart, end: s.targetEnd }))}
          />
        </div>

        {/* Dashboard & Matches */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          <div className="xl:col-span-8">
            <DashboardPlaceholder 
              metrics={{
                similarity: results.overallSimilarity,
                executionTime: totalExecutionTime,
                matchesCount: results.algorithmScores.kmp.matchCount,
                algorithm: 'Advanced Hybrid Engine',
                details: results.algorithmScores
              }}
              readOnly={true}
            />
          </div>
          <div className="xl:col-span-4">
            <MatchList segments={results.matchingSegments} />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ReportDetail;
