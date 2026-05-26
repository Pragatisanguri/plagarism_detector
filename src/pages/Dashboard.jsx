import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  GitCompareArrows,
  FileText,
  TrendingUp,
  Clock,
  ArrowRight,
  Sparkles,
  Percent,
} from 'lucide-react';
import { compareAPI, documentsAPI } from '../api/client';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
};

const Dashboard = () => {
  const { user } = useAuth();
  const [reports, setReports] = useState([]);
  const [docCount, setDocCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [reportRes, docRes] = await Promise.all([
          compareAPI.getReports(),
          documentsAPI.list()
        ]);
        setReports(reportRes.data.reports || []);
        setDocCount(docRes.data.documents?.length || 0);
      } catch (err) {
        console.error('Failed to fetch dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };

    if (user && !user._id.startsWith('demo_')) {
      fetchData();
    } else {
      setLoading(false);
    }
  }, [user]);

  const avgSimilarity = reports.length > 0 
    ? reports.reduce((acc, curr) => acc + curr.results.overallSimilarity, 0) / reports.length 
    : 0;

  const lastAnalysis = reports.length > 0 
    ? new Date(reports[0].createdAt).toLocaleDateString() 
    : 'Never';

  const stats = [
    { icon: GitCompareArrows, label: 'Total Comparisons', value: reports.length, color: 'text-primary', bg: 'bg-primary/10' },
    { icon: FileText, label: 'Documents Saved', value: docCount, color: 'text-secondary', bg: 'bg-secondary/10' },
    { icon: TrendingUp, label: 'Avg. Similarity', value: `${avgSimilarity.toFixed(1)}%`, color: 'text-success', bg: 'bg-success/10' },
    { icon: Clock, label: 'Last Analysis', value: lastAnalysis, color: 'text-accent', bg: 'bg-accent/10' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <motion.div initial="hidden" animate="visible">
        {/* Welcome Header */}
        <motion.div variants={fadeUp} custom={0} className="mb-8">
          <h1 className="text-3xl font-extrabold text-text mb-1">
            Welcome back, <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">{user?.name || 'User'}</span>
          </h1>
          <p className="text-muted">Here's an overview of your plagiarism detection activity.</p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div variants={fadeUp} custom={1} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              custom={i + 2}
              className="bg-panel rounded-xl border border-panelHover p-5 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 group relative overflow-hidden"
            >
              <div className={`absolute -top-6 -right-6 w-20 h-20 ${stat.bg} rounded-full blur-xl opacity-50 group-hover:opacity-80 transition-opacity`}></div>
              <div className="relative z-10">
                <div className={`inline-flex p-2.5 rounded-lg ${stat.bg} mb-3`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <p className="text-sm text-muted mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-text">{stat.value}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Quick Actions */}
        <motion.div variants={fadeUp} custom={6} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* New Comparison */}
          <Link to="/compare" className="group bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl border border-primary/20 p-8 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex flex-col items-center text-center">
            <div className="bg-gradient-to-br from-primary to-secondary p-4 rounded-2xl shadow-lg shadow-primary/20 mb-4 group-hover:scale-110 transition-transform">
              <GitCompareArrows className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-text mb-2">New Comparison</h3>
            <p className="text-muted text-sm mb-4">Upload documents or paste text to detect plagiarism</p>
            <span className="inline-flex items-center gap-1 text-primary font-medium text-sm group-hover:gap-2 transition-all">
              Start Now <ArrowRight className="w-4 h-4" />
            </span>
          </Link>

          {/* View History */}
          <Link to="/history" className="group bg-panel rounded-2xl border border-panelHover p-8 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex flex-col items-center text-center">
            <div className="bg-panelHover p-4 rounded-2xl mb-4 group-hover:scale-110 transition-transform">
              <Clock className="w-8 h-8 text-muted" />
            </div>
            <h3 className="text-xl font-bold text-text mb-2">View History</h3>
            <p className="text-muted text-sm mb-4">Browse past comparisons and download reports</p>
            <span className="inline-flex items-center gap-1 text-muted font-medium text-sm group-hover:gap-2 group-hover:text-text transition-all">
              Browse <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </motion.div>

        {/* Recent Activity */}
        <motion.div variants={fadeUp} custom={7} className="bg-panel rounded-2xl border border-panelHover p-8 shadow-lg">
          <h3 className="text-lg font-bold text-text mb-6 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Recent Activity
          </h3>
          
          {loading ? (
            <div className="py-12 flex justify-center">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : reports.length > 0 ? (
            <div className="space-y-4">
              {reports.slice(0, 3).map((report, idx) => (
                <Link 
                  key={report._id} 
                  to="/history"
                  className="flex items-center justify-between p-4 bg-background/50 border border-panelHover rounded-xl hover:border-primary/50 hover:bg-background transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="bg-panelHover p-2 rounded-lg text-primary">
                      <Percent className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-text">Similarity Check</p>
                      <p className="text-xs text-muted">{new Date(report.createdAt).toLocaleDateString()} • {new Date(report.createdAt).toLocaleTimeString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`text-lg font-black ${report.results.overallSimilarity > 50 ? 'text-accent' : 'text-success'}`}>
                      {report.results.overallSimilarity.toFixed(1)}%
                    </span>
                    <ArrowRight className="w-4 h-4 text-muted group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <LayoutDashboard className="w-12 h-12 text-muted/30 mb-4" />
              <p className="text-text font-medium mb-1">No activity yet</p>
              <p className="text-muted text-sm mb-4">Run your first plagiarism comparison to see results here.</p>
              <Link to="/compare" className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-primary hover:bg-blue-600 text-white font-medium text-sm transition-all shadow-lg shadow-primary/20">
                <GitCompareArrows className="w-4 h-4" /> Start Comparing
              </Link>
            </div>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
