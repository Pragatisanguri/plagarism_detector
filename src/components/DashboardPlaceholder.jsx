import React from 'react';
import { motion } from 'framer-motion';
import { 
  Activity, BarChart2, Clock, Percent, 
  ShieldCheck, ShieldAlert, Shield, 
  Zap, Database, Binary, Shapes, Calculator,
  AlertCircle
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  RadialLinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Bar, Radar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  RadialLinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const DashboardPlaceholder = ({ metrics, history = [] }) => {
  const hasMetrics = metrics !== null;
  const details = metrics?.details || {};

  // Radar chart for algorithm breakdown
  const radarData = {
    labels: ['KMP', 'Rabin-Karp', 'Z-Algo', 'LCS', 'Jaccard', 'Cosine'],
    datasets: [
      {
        label: 'Similarity Score (%)',
        data: hasMetrics ? [
          details.kmp?.score || 0,
          details.rabinKarp?.score || 0,
          details.zAlgorithm?.score || 0,
          details.lcs?.score || 0,
          details.jaccard?.score || 0,
          details.cosine?.score || 0
        ] : [0, 0, 0, 0, 0, 0],
        backgroundColor: 'rgba(59, 130, 246, 0.2)',
        borderColor: '#3b82f6',
        borderWidth: 2,
        pointBackgroundColor: '#3b82f6',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: '#3b82f6',
      },
    ],
  };

  const radarOptions = {
    scales: {
      r: {
        angleLines: { color: '#334155' },
        grid: { color: '#334155' },
        pointLabels: { color: '#94a3b8', font: { size: 12 } },
        ticks: { display: false, stepSize: 20 },
        suggestedMin: 0,
        suggestedMax: 100
      }
    },
    plugins: {
      legend: { display: false }
    }
  };

  const getVerdict = (score) => {
    if (score < 15) return { text: 'Unique Content', color: 'text-success', icon: <ShieldCheck className="w-5 h-5" />, bg: 'bg-success/10' };
    if (score < 40) return { text: 'Low Plagiarism', color: 'text-yellow-500', icon: <Shield className="w-5 h-5" />, bg: 'bg-yellow-500/10' };
    if (score < 70) return { text: 'Moderate Plagiarism', color: 'text-orange-500', icon: <ShieldAlert className="w-5 h-5" />, bg: 'bg-orange-500/10' };
    return { text: 'High Plagiarism', color: 'text-accent', icon: <AlertCircle className="w-5 h-5" />, bg: 'bg-accent/10' };
  };

  const verdict = hasMetrics ? getVerdict(metrics.similarity) : null;

  return (
    <div className="w-full space-y-8 pb-20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity className="w-6 h-6 text-primary" />
          <h2 className="text-xl font-bold text-text">Analysis Dashboard</h2>
        </div>
        {hasMetrics && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-full border border-current/20 ${verdict.color} ${verdict.bg}`}
          >
            {verdict.icon}
            <span className="text-sm font-bold uppercase tracking-wider">{verdict.text}</span>
          </motion.div>
        )}
      </div>

      {!hasMetrics ? (
        <div className="bg-panel rounded-2xl border border-panelHover p-12 flex flex-col items-center justify-center text-muted border-dashed shadow-sm">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          >
            <Activity className="w-16 h-16 mb-4 opacity-20" />
          </motion.div>
          <p className="text-lg font-medium">Ready for Analysis</p>
          <p className="text-sm opacity-60 mt-2 text-center max-w-sm">
            Enter text or upload files above. Our engine will cross-reference content using 5 string matching and similarity algorithms.
          </p>
          <div className="flex gap-4 mt-8 opacity-40">
             <div className="flex flex-col items-center gap-1"><Binary className="w-5 h-5"/><span className="text-[10px]">KMP</span></div>
             <div className="flex flex-col items-center gap-1"><Database className="w-5 h-5"/><span className="text-[10px]">RK</span></div>
             <div className="flex flex-col items-center gap-1"><Shapes className="w-5 h-5"/><span className="text-[10px]">LCS</span></div>
             <div className="flex flex-col items-center gap-1"><Calculator className="w-5 h-5"/><span className="text-[10px]">Cosine</span></div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Main Score Card */}
          <div className="lg:col-span-4 space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-panel p-8 rounded-2xl border border-panelHover shadow-xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Percent className="w-24 h-24" />
              </div>
              <p className="text-muted text-sm font-semibold mb-1 uppercase tracking-widest">Weighted Similarity</p>
              <div className="flex items-baseline gap-2">
                <span className="text-6xl font-black text-text">
                  {metrics.similarity.toFixed(1)}
                </span>
                <span className="text-2xl font-bold text-muted">%</span>
              </div>
              
              <div className="mt-8 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted">Analysis Quality</span>
                  <span className="text-primary font-bold">Production Grade</span>
                </div>
                <div className="w-full bg-background h-2 rounded-full overflow-hidden border border-panelHover">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${metrics.similarity}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-full bg-gradient-to-r ${metrics.similarity > 50 ? 'from-orange-500 to-accent' : 'from-primary to-blue-400'}`}
                  />
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-panel p-6 rounded-2xl border border-panelHover shadow-lg grid grid-cols-2 gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-muted">
                  <Clock className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase">Latency</span>
                </div>
                <p className="text-xl font-bold text-text">{metrics.executionTime.toFixed(2)} ms</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-muted">
                  <BarChart2 className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase">Matches</span>
                </div>
                <p className="text-xl font-bold text-text">{metrics.matchesCount}</p>
              </div>
            </motion.div>
          </div>

          {/* Algorithm Breakdown */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-panel p-6 rounded-2xl border border-panelHover shadow-lg"
            >
              <h3 className="text-sm font-bold text-muted uppercase tracking-widest mb-6">Algorithm Distribution</h3>
              <div className="h-[250px] flex items-center justify-center">
                <Radar data={radarData} options={radarOptions} />
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-panel p-6 rounded-2xl border border-panelHover shadow-lg space-y-4"
            >
              <h3 className="text-sm font-bold text-muted uppercase tracking-widest mb-2">Algorithm Metrics</h3>
              
              <div className="space-y-3">
                {[
                  { name: 'KMP (Exact)', score: details.kmp?.score, icon: <Binary className="w-4 h-4" />, weight: '15%', desc: 'Finds exact sentence matches using Knuth-Morris-Pratt.' },
                  { name: 'Rabin-Karp (Hash)', score: details.rabinKarp?.score, icon: <Database className="w-4 h-4" />, weight: '10%', desc: 'Uses rolling hashes for efficient multi-pattern matching.' },
                  { name: 'Z-Algorithm (Linear)', score: details.zAlgorithm?.score, icon: <Shapes className="w-4 h-4" />, weight: '15%', desc: 'Linear-time pattern matching based on Z-array preprocessing.' },
                  { name: 'LCS (Structural)', score: details.lcs?.score, icon: <Shapes className="w-4 h-4" />, weight: '25%', desc: 'Longest Common Subsequence detects structural similarity.' },
                  { name: 'Jaccard (Set)', score: details.jaccard?.score, icon: <Calculator className="w-4 h-4" />, weight: '15%', desc: 'Measures word-shingle overlap between documents.' },
                  { name: 'Cosine (Vector)', score: details.cosine?.score, icon: <Zap className="w-4 h-4" />, weight: '20%', desc: 'Calculates angular similarity in vector space (best for semantics).' },
                ].map((algo, i) => (
                  <div key={i} className="group relative" title={algo.desc}>
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded-lg bg-background border border-panelHover group-hover:text-primary transition-colors">
                          {algo.icon}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-text">{algo.name}</p>
                          <p className="text-[9px] text-muted opacity-50 font-mono">Weight: {algo.weight}</p>
                        </div>
                      </div>
                      <span className="text-sm font-bold text-text">{algo.score?.toFixed(1)}%</span>
                    </div>
                    <div className="w-full bg-background h-1.5 rounded-full overflow-hidden border border-panelHover/50">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${algo.score}%` }}
                        transition={{ duration: 1, delay: 0.5 + (i * 0.1) }}
                        className="h-full bg-primary"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Detailed Stats / Matches */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-12 bg-panel p-6 rounded-2xl border border-panelHover shadow-lg overflow-hidden"
          >
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-panelHover">
              <h3 className="text-sm font-bold text-muted uppercase tracking-widest">Execution Statistics</h3>
              <div className="text-[10px] font-mono text-muted flex gap-4">
                <span>TOTAL_RUN_TIME: {metrics.executionTime.toFixed(4)}ms</span>
                <span>STATUS: SUCCESS_OK</span>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="p-4 bg-background/50 border border-panelHover rounded-xl">
                <p className="text-[10px] text-muted uppercase mb-1">KMP Matches</p>
                <p className="text-lg font-bold text-text">{details.kmp?.matchCount || 0}</p>
              </div>
              <div className="p-4 bg-background/50 border border-panelHover rounded-xl">
                <p className="text-[10px] text-muted uppercase mb-1">RK Collisions</p>
                <p className="text-lg font-bold text-text">{details.rabinKarp?.collisions || 0}</p>
              </div>
              <div className="p-4 bg-background/50 border border-panelHover rounded-xl">
                <p className="text-[10px] text-muted uppercase mb-1">LCS Length</p>
                <p className="text-lg font-bold text-text">{details.lcs?.length || 0} units</p>
              </div>
              <div className="p-4 bg-background/50 border border-panelHover rounded-xl">
                <p className="text-[10px] text-muted uppercase mb-1">Jaccard Overlap</p>
                <p className="text-lg font-bold text-text">{details.jaccard?.intersection || 0} shingles</p>
              </div>
            </div>
          </motion.div>

        </div>
      )}
    </div>
  );
};

export default DashboardPlaceholder;
