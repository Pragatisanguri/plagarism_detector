import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { History as HistoryIcon, GitCompareArrows, Search, Filter, ExternalLink, Calendar, Percent, Clock, Download } from 'lucide-react';
import { compareAPI } from '../api/client';
import { generateReportPDF } from '../utils/pdfGenerator';
import { useAuth } from '../context/AuthContext';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
};

const History = () => {
  const { user } = useAuth();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await compareAPI.getReports();
        setReports(res.data.reports || []);
      } catch (err) {
        console.error('Failed to fetch history:', err);
      } finally {
        setLoading(false);
      }
    };

    if (user && !user._id.startsWith('demo_')) {
      fetchReports();
    } else {
      setLoading(false);
    }
  }, [user]);

  const filteredReports = reports.filter(report => {
    const query = searchTerm.toLowerCase();
    return (
      report.results.overallSimilarity.toString().includes(query) ||
      new Date(report.createdAt).toLocaleDateString().includes(query)
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <motion.div initial="hidden" animate="visible">
        {/* Header */}
        <motion.div variants={fadeUp} custom={0} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-text flex items-center gap-3">
              <HistoryIcon className="w-8 h-8 text-primary" />
              Comparison History
            </h1>
            <p className="text-muted mt-1">Browse and revisit your past plagiarism analyses.</p>
          </div>
          <Link to="/compare" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary hover:bg-blue-600 text-white font-medium text-sm transition-all shadow-lg shadow-primary/20 self-start">
            <GitCompareArrows className="w-4 h-4" /> New Comparison
          </Link>
        </motion.div>

        {/* Search / Filter Bar */}
        <motion.div variants={fadeUp} custom={1} className="bg-panel rounded-xl border border-panelHover p-4 flex flex-col sm:flex-row gap-4 mb-6 shadow-lg">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            <input
              type="text"
              placeholder="Search by date or score..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-background border border-panelHover rounded-lg pl-10 pr-4 py-2 text-text placeholder-muted/50 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm"
            />
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-background border border-panelHover text-muted text-xs font-mono">
            {filteredReports.length} REPORTS FOUND
          </div>
        </motion.div>

        {/* Report Table / Empty State */}
        <motion.div variants={fadeUp} custom={2}>
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              <p className="text-muted mt-4 font-medium animate-pulse">Retrieving your analysis history...</p>
            </div>
          ) : filteredReports.length > 0 ? (
            <div className="bg-panel rounded-xl border border-panelHover shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-background/50 border-b border-panelHover">
                      <th className="text-left px-6 py-4 text-muted font-bold uppercase tracking-wider text-[10px]">Date & Time</th>
                      <th className="text-left px-6 py-4 text-muted font-bold uppercase tracking-wider text-[10px]">Overall Similarity</th>
                      <th className="text-left px-6 py-4 text-muted font-bold uppercase tracking-wider text-[10px]">Execution Time</th>
                      <th className="text-right px-6 py-4 text-muted font-bold uppercase tracking-wider text-[10px]">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-panelHover">
                    <AnimatePresence>
                      {filteredReports.map((report, i) => (
                        <motion.tr 
                          key={report._id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05 }}
                          className="hover:bg-background/50 transition-colors group"
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-panelHover rounded-lg text-primary group-hover:bg-primary/20 transition-colors">
                                <Calendar className="w-4 h-4" />
                              </div>
                              <div>
                                <p className="font-bold text-text">{new Date(report.createdAt).toLocaleDateString()}</p>
                                <p className="text-[10px] text-muted">{new Date(report.createdAt).toLocaleTimeString()}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <Percent className={`w-4 h-4 ${report.results.overallSimilarity > 50 ? 'text-accent' : 'text-success'}`} />
                              <span className={`text-lg font-black ${report.results.overallSimilarity > 50 ? 'text-accent' : 'text-text'}`}>
                                {report.results.overallSimilarity.toFixed(1)}%
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-muted font-mono text-xs">
                            <div className="flex items-center gap-1.5">
                              <Clock className="w-3 h-3" />
                              {report.totalExecutionTime.toFixed(2)} ms
                            </div>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button 
                                onClick={async () => {
                                  try {
                                    const res = await compareAPI.getReport(report._id);
                                    generateReportPDF(res.data.report);
                                  } catch (err) {
                                    alert('Failed to generate PDF. Please try again.');
                                  }
                                }}
                                className="p-1.5 rounded-lg bg-background border border-panelHover text-muted hover:text-primary hover:border-primary/50 transition-all"
                                title="Download PDF"
                              >
                                <Download className="w-4 h-4" />
                              </button>
                              <Link 
                                to={`/report/${report._id}`}
                                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-background border border-panelHover text-primary hover:bg-primary/10 hover:border-primary/50 transition-all font-semibold text-xs"
                              >
                                View <ExternalLink className="w-3 h-3" />
                              </Link>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="bg-panel rounded-2xl border border-panelHover border-dashed p-12 flex flex-col items-center justify-center text-center shadow-lg">
              <HistoryIcon className="w-14 h-14 text-muted/20 mb-4" />
              <p className="text-lg font-semibold text-text mb-2">
                {searchTerm ? 'No matching reports found' : 'No comparisons yet'}
              </p>
              <p className="text-muted text-sm max-w-sm mb-6">
                {searchTerm 
                  ? 'Try adjusting your search criteria.' 
                  : user?._id.startsWith('demo_') 
                    ? 'Persistence is disabled in demo mode. Create a real account to save history.'
                    : 'Your plagiarism analysis history will appear here after you run your first comparison.'}
              </p>
              {!searchTerm && (
                <Link to="/compare" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-gradient-to-r from-primary to-blue-600 text-white font-medium text-sm transition-all shadow-lg shadow-primary/20 hover:scale-[1.02]">
                  <GitCompareArrows className="w-4 h-4" /> Run First Comparison
                </Link>
              )}
            </div>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default History;
