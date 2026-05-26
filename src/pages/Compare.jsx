import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Play, Trash2, FileText, Type, AlertCircle } from 'lucide-react';
import DualInputPanel from '../components/DualInputPanel';
import FileUpload from '../components/FileUpload';
import DashboardPlaceholder from '../components/DashboardPlaceholder';
import { compareAPI, documentsAPI } from '../api/client';
import MatchList from '../components/MatchList';

const Compare = () => {
  const [inputMode, setInputMode] = useState('text'); // 'text' or 'file'
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  // Text state
  const [sourceText, setSourceText] = useState('');
  const [targetText, setTargetText] = useState('');
  
  // File state
  const [sourceFile, setSourceFile] = useState(null);
  const [targetFile, setTargetFile] = useState(null);

  // Results state
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');
  const [history, setHistory] = useState([]);

  const handleClear = () => {
    setSourceText('');
    setTargetText('');
    setSourceFile(null);
    setTargetFile(null);
    setResults(null);
    setError('');
  };

  const handleAnalyze = async () => {
    setError('');
    
    if (inputMode === 'text') {
      if (!sourceText.trim() || !targetText.trim()) {
        setError('Please provide text in both panels.');
        return;
      }
    } else {
      if (!sourceFile || !targetFile) {
        setError('Please upload both documents.');
        return;
      }
    }

    setIsAnalyzing(true);
    setResults(null);

    try {
      let finalResults;

      if (inputMode === 'text') {
        const res = await compareAPI.compareText({ sourceText, targetText });
        finalResults = res.data.results;
      } else {
        // Multi-step for files: 1. Upload docs
        const formData = new FormData();
        formData.append('files', sourceFile);
        formData.append('files', targetFile);
        
        const uploadRes = await documentsAPI.upload(formData);
        const docs = uploadRes.data.documents;

        // If not logged in, use the extracted text directly
        if (docs[0].isAnonymous) {
          setSourceText(docs[0].originalText);
          setTargetText(docs[1].originalText);
          const res = await compareAPI.compareText({ 
            sourceText: docs[0].originalText, 
            targetText: docs[1].originalText 
          });
          finalResults = res.data.results;
          setInputMode('text'); // Switch to text mode to show highlights
        } else {
          // Logged in: use document IDs
          const docIds = docs.map(d => d._id);
          const compareRes = await compareAPI.compareDocuments({ documentIds: docIds });
          finalResults = compareRes.data.results;
        }
      }

      setResults(finalResults);
      
      // Update history for the chart (mini local history)
      setHistory(prev => [...prev, {
        id: Date.now(),
        algorithm: 'Hybrid Engine',
        time: finalResults.totalExecutionTime || 0,
        matches: finalResults.algorithmScores.kmp.matchCount || 0
      }].slice(-5));

    } catch (err) {
      console.error('Analysis error:', err);
      setError(err.response?.data?.message || 'Connection failed. Ensure backend is running.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.4 }}
      >
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-primary to-secondary p-2.5 rounded-xl shadow-lg shadow-primary/20">
              <Cpu className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-text">Compare Documents</h1>
              <p className="text-muted text-sm">Detect plagiarism using multiple advanced algorithms</p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-panel p-1 rounded-xl border border-panelHover">
            <button
              onClick={() => setInputMode('text')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                inputMode === 'text' ? 'bg-primary text-white shadow-md' : 'text-muted hover:text-text'
              }`}
            >
              <Type className="w-4 h-4" />
              Text Input
            </button>
            <button
              onClick={() => setInputMode('file')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                inputMode === 'file' ? 'bg-primary text-white shadow-md' : 'text-muted hover:text-text'
              }`}
            >
              <FileText className="w-4 h-4" />
              File Upload
            </button>
          </div>
        </div>

        {/* Error Alert */}
        <AnimatePresence>
          {error && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mb-6 overflow-hidden"
            >
              <div className="bg-accent/10 border border-accent/20 text-accent rounded-xl p-4 flex items-center gap-3">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <p className="text-sm font-medium">{error}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Input Area */}
        {inputMode === 'file' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-muted ml-1">Source Document (Original)</label>
              <FileUpload 
                label="Select Source File"
                onFileSelect={setSourceFile} 
                selectedFile={sourceFile} 
                onClear={() => setSourceFile(null)} 
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-muted ml-1">Target Document (Suspicious)</label>
              <FileUpload 
                label="Select Target File"
                onFileSelect={setTargetFile} 
                selectedFile={targetFile} 
                onClear={() => setTargetFile(null)} 
              />
            </div>
          </div>
        ) : (
          <DualInputPanel
            sourceText={sourceText}
            setSourceText={setSourceText}
            targetText={targetText}
            setTargetText={setTargetText}
            sourceSegments={results?.matchingSegments?.map(s => ({ start: s.sourceStart, end: s.sourceEnd })) || []}
            targetSegments={results?.matchingSegments?.map(s => ({ start: s.targetStart, end: s.targetEnd })) || []}
          />
        )}

        {/* Action Bar */}
        <div className="flex items-center justify-center gap-4 mt-8 mb-12">
          <button
            onClick={handleClear}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl border border-panelHover text-muted hover:text-text hover:bg-panelHover transition-all"
          >
            <Trash2 className="w-4 h-4" />
            Clear
          </button>
          <button
            onClick={handleAnalyze}
            disabled={isAnalyzing}
            className={`flex items-center justify-center gap-3 px-10 py-2.5 rounded-xl font-bold text-white transition-all shadow-xl ${
              isAnalyzing 
                ? 'bg-panelHover text-muted cursor-not-allowed' 
                : 'bg-gradient-to-r from-primary to-blue-600 hover:shadow-primary/25 hover:scale-[1.02] hover:-translate-y-0.5'
            }`}
          >
            {isAnalyzing ? (
              <div className="w-5 h-5 border-2 border-muted border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <Play className="w-4 h-4 fill-current" />
            )}
            {isAnalyzing ? 'Analyzing...' : 'Run Analysis'}
          </button>
        </div>

        {/* Results Dashboard & Match List */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          <div className="xl:col-span-8 order-2 xl:order-1">
            <DashboardPlaceholder 
              metrics={results ? {
                similarity: results.overallSimilarity,
                executionTime: results.totalExecutionTime,
                matchesCount: results.algorithmScores.kmp.matchCount,
                algorithm: 'Advanced Hybrid Engine',
                details: results.algorithmScores
              } : null} 
              history={history} 
            />
          </div>
          <div className="xl:col-span-4 order-1 xl:order-2">
            <MatchList 
              segments={results?.matchingSegments || []} 
              onMatchClick={(s) => {
                // Future: implementation for scrolling to segment
                console.log('Jump to segment:', s);
              }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Compare;
