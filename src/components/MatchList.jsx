import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, ChevronRight, Hash } from 'lucide-react';

const MatchList = ({ segments = [], onMatchClick }) => {
  if (segments.length === 0) return null;

  return (
    <div className="mt-12 bg-panel rounded-2xl border border-panelHover shadow-xl overflow-hidden">
      <div className="bg-background/50 px-6 py-4 border-b border-panelHover flex items-center justify-between">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-accent" />
          <h3 className="font-bold text-text uppercase tracking-wider text-sm">Identified Matching Segments</h3>
        </div>
        <span className="px-2.5 py-1 rounded-lg bg-accent/10 text-accent text-xs font-bold font-mono">
          {segments.length} BLOCKS FOUND
        </span>
      </div>

      <div className="divide-y divide-panelHover max-h-[400px] overflow-y-auto custom-scrollbar">
        {segments.map((segment, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => onMatchClick?.(segment)}
            className="p-4 hover:bg-panelHover transition-all cursor-pointer group flex items-start gap-4"
          >
            <div className="p-2 rounded-lg bg-background border border-panelHover text-muted group-hover:text-accent transition-colors mt-1">
              <Hash className="w-4 h-4" />
            </div>
            
            <div className="flex-grow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold text-muted uppercase tracking-tighter">
                  Block {index + 1} • {segment.text.length} Characters
                </span>
                <ChevronRight className="w-4 h-4 text-muted group-hover:translate-x-1 transition-transform" />
              </div>
              <p className="text-sm text-text line-clamp-2 italic font-serif leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                "{segment.text}"
              </p>
              <div className="mt-3 flex items-center gap-4 text-[10px] font-mono text-muted">
                <span className="bg-background px-2 py-0.5 rounded border border-panelHover">
                  SOURCE: {segment.sourceStart}-{segment.sourceEnd}
                </span>
                <span className="bg-background px-2 py-0.5 rounded border border-panelHover">
                  TARGET: {segment.targetStart}-{segment.targetEnd}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default MatchList;
