import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Cpu,
  ArrowRight,
  Zap,
  Shield,
  BarChart3,
  FileSearch,
  Brain,
  Layers,
  GitCompareArrows,
  Sparkles,
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

const algorithms = [
  {
    icon: Zap,
    name: 'KMP Algorithm',
    desc: 'Knuth-Morris-Pratt for O(n+m) exact pattern matching with failure function optimization.',
    color: 'from-blue-500 to-cyan-400',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
  },
  {
    icon: Shield,
    name: 'Rabin-Karp',
    desc: 'Rolling hash-based search for efficient multi-pattern matching with collision detection.',
    color: 'from-violet-500 to-purple-400',
    bg: 'bg-violet-500/10',
    border: 'border-violet-500/20',
  },
  {
    icon: Layers,
    name: 'LCS Analysis',
    desc: 'Longest Common Subsequence using dynamic programming for reordered text detection.',
    color: 'from-emerald-500 to-teal-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
  },
  {
    icon: GitCompareArrows,
    name: 'Jaccard Similarity',
    desc: 'Token-based set comparison using n-gram shingling for structural plagiarism detection.',
    color: 'from-orange-500 to-amber-400',
    bg: 'bg-orange-500/10',
    border: 'border-orange-500/20',
  },
  {
    icon: Brain,
    name: 'Cosine Similarity',
    desc: 'TF-IDF vector space model measuring angular proximity between document representations.',
    color: 'from-rose-500 to-pink-400',
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/20',
  },
  {
    icon: Sparkles,
    name: 'Weighted Scoring',
    desc: 'Combines all algorithm outputs with optimized weights for maximum detection accuracy.',
    color: 'from-primary to-secondary',
    bg: 'bg-primary/10',
    border: 'border-primary/20',
  },
];

const features = [
  {
    icon: FileSearch,
    title: 'Multi-Format Upload',
    desc: 'Drag & drop PDF, TXT, DOCX files or paste text directly.',
  },
  {
    icon: BarChart3,
    title: 'Visual Reports',
    desc: 'Interactive charts, gauges, and color-coded similarity indicators.',
  },
  {
    icon: GitCompareArrows,
    title: 'Side-by-Side Diff',
    desc: 'Highlighted matching segments with click-to-navigate functionality.',
  },
  {
    icon: Shield,
    title: 'NLP Pipeline',
    desc: 'Tokenization, stemming, stopword removal, and n-gram analysis.',
  },
];

const Landing = () => {
  return (
    <div className="min-h-screen">
      {/* ── Hero Section ────────────────────────────── */}
      <section className="relative overflow-hidden pt-16 pb-24 md:pt-24 md:pb-32">
        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/8 rounded-full blur-[120px] animate-pulse-slow"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-secondary/8 rounded-full blur-[100px] animate-pulse-slow animation-delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[140px]"></div>
          {/* Grid pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:60px_60px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <motion.div
            className="flex flex-col items-center text-center"
            initial="hidden"
            animate="visible"
          >
            {/* Badge */}
            <motion.div variants={fadeUp} custom={0} className="mb-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-panel border border-panelHover text-sm text-muted">
                <Sparkles className="w-4 h-4 text-primary" />
                Powered by 5 Advanced Algorithms
              </div>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={fadeUp}
              custom={1}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-6 leading-[1.05]"
            >
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                AlgoPlagX
              </span>
              <br />
              <span className="text-text text-3xl sm:text-4xl md:text-5xl font-bold">
                Plagiarism Detection System
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={fadeUp}
              custom={2}
              className="text-muted text-lg md:text-xl max-w-2xl mb-10 leading-relaxed"
            >
              An enterprise-grade plagiarism analyzer built with{' '}
              <span className="text-primary font-medium">KMP</span>,{' '}
              <span className="text-secondary font-medium">Rabin-Karp</span>,{' '}
              <span className="text-emerald-400 font-medium">LCS</span>,{' '}
              <span className="text-orange-400 font-medium">Jaccard</span>, and{' '}
              <span className="text-accent font-medium">Cosine Similarity</span>{' '}
              algorithms for maximum accuracy.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={fadeUp} custom={3} className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/compare"
                className="group flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-primary to-blue-600 text-white font-semibold text-lg shadow-xl shadow-primary/25 hover:shadow-primary/40 hover:scale-105 transition-all duration-300"
              >
                Start Analyzing
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/register"
                className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-panel border border-panelHover text-text font-semibold text-lg hover:bg-panelHover hover:border-muted/30 transition-all duration-300"
              >
                Create Account
              </Link>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              variants={fadeUp}
              custom={4}
              className="flex flex-wrap justify-center gap-8 mt-16"
            >
              {[
                { value: '5', label: 'Algorithms' },
                { value: '99%', label: 'Accuracy' },
                { value: '<1s', label: 'Analysis Time' },
                { value: 'PDF', label: 'Export Reports' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl md:text-3xl font-extrabold text-text">{stat.value}</div>
                  <div className="text-sm text-muted mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Algorithm Cards Section ────────────────── */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="text-center mb-14"
          >
            <motion.h2 variants={fadeUp} custom={0} className="text-3xl md:text-4xl font-extrabold text-text mb-4">
              String Matching Algorithms
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-muted max-w-xl mx-auto text-lg">
              Each algorithm targets a different dimension of text similarity, combined for unmatched accuracy.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {algorithms.map((algo, i) => (
              <motion.div
                key={algo.name}
                variants={fadeUp}
                custom={i}
                className={`group relative p-6 rounded-2xl bg-panel border ${algo.border} hover:border-opacity-60 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden`}
              >
                {/* Glow */}
                <div className={`absolute -top-12 -right-12 w-32 h-32 bg-gradient-to-br ${algo.color} opacity-5 rounded-full blur-2xl group-hover:opacity-15 transition-opacity duration-500`}></div>
                
                <div className={`inline-flex p-3 rounded-xl ${algo.bg} mb-4`}>
                  <algo.icon className={`w-6 h-6 bg-gradient-to-r ${algo.color} bg-clip-text`} style={{ color: 'inherit' }} />
                </div>
                <h3 className="text-lg font-bold text-text mb-2">{algo.name}</h3>
                <p className="text-muted text-sm leading-relaxed">{algo.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Features Section ───────────────────────── */}
      <section className="py-20 bg-panel/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="text-center mb-14"
          >
            <motion.h2 variants={fadeUp} custom={0} className="text-3xl md:text-4xl font-extrabold text-text mb-4">
              Powerful Features
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-muted max-w-xl mx-auto text-lg">
              Everything you need for comprehensive plagiarism analysis.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                variants={fadeUp}
                custom={i}
                className="text-center p-6 rounded-2xl bg-panel border border-panelHover hover:border-primary/20 transition-all duration-300 group"
              >
                <div className="inline-flex p-4 rounded-2xl bg-primary/10 mb-4 group-hover:bg-primary/15 transition-colors">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-text mb-2">{feature.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA Section ────────────────────────────── */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5"></div>
        </div>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.h2
              variants={fadeUp}
              custom={0}
              className="text-3xl md:text-5xl font-extrabold text-text mb-6"
            >
              Ready to detect plagiarism?
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-muted text-lg mb-8">
              Upload your documents and get instant, accurate similarity reports.
            </motion.p>
            <motion.div variants={fadeUp} custom={2}>
              <Link
                to="/compare"
                className="inline-flex items-center gap-2 px-10 py-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold text-lg shadow-xl shadow-primary/25 hover:shadow-primary/40 hover:scale-105 transition-all duration-300"
              >
                <Cpu className="w-5 h-5" />
                Launch Analyzer
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────── */}
      <footer className="py-8 border-t border-panelHover">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-primary" />
            <span className="text-sm font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              AlgoPlagX
            </span>
          </div>
          <p className="text-muted text-sm">
            Built with KMP • Rabin-Karp • LCS • Jaccard • Cosine Similarity
          </p>
          <p className="text-muted text-xs">DAA PBL Project © {new Date().getFullYear()}</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
