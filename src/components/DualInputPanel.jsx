import React from 'react';
import { FileText, Search } from 'lucide-react';
import TextHighlightEditor from './TextHighlightEditor';

const DualInputPanel = ({ 
  sourceText, setSourceText, 
  targetText, setTargetText, 
  sourceSegments = [], targetSegments = [],
  readOnly = false
}) => {
  return (
    <div className="flex flex-col lg:flex-row gap-6 w-full mt-6">
      
      {/* Source Document Panel */}
      <div className="flex-1 flex flex-col bg-panel rounded-xl border border-panelHover shadow-lg overflow-hidden group">
        <div className="bg-background/50 px-5 py-3 border-b border-panelHover flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-secondary/10 text-secondary">
              <FileText className="w-4 h-4" />
            </div>
            <span className="font-bold text-sm text-text">Source Document</span>
          </div>
          <div className="flex items-center gap-3">
            {sourceSegments.length > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-secondary/10 text-secondary text-[10px] font-bold">
                {sourceSegments.length} MATCHES
              </span>
            )}
            <span className="text-[10px] text-muted font-mono uppercase tracking-tighter">{sourceText.length} CHARS</span>
          </div>
        </div>
        <div className="p-4 flex-grow flex flex-col bg-background/30">
          <TextHighlightEditor
            value={sourceText}
            onChange={setSourceText}
            placeholder="Paste original text or upload a file..."
            segments={sourceSegments}
            highlightColor="bg-secondary/30"
            readOnly={readOnly}
          />
        </div>
      </div>

      {/* Target Document Panel */}
      <div className="flex-1 flex flex-col bg-panel rounded-xl border border-panelHover shadow-lg overflow-hidden group">
        <div className="bg-background/50 px-5 py-3 border-b border-panelHover flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-accent/10 text-accent">
              <Search className="w-4 h-4" />
            </div>
            <span className="font-bold text-sm text-text">Suspicious Document</span>
          </div>
          <div className="flex items-center gap-3">
            {targetSegments.length > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-accent/10 text-accent text-[10px] font-bold">
                {targetSegments.length} MATCHES
              </span>
            )}
            <span className="text-[10px] text-muted font-mono uppercase tracking-tighter">{targetText.length} CHARS</span>
          </div>
        </div>
        <div className="p-4 flex-grow flex flex-col bg-background/30">
          <TextHighlightEditor
            value={targetText}
            onChange={setTargetText}
            placeholder="Paste text to analyze or upload a file..."
            segments={targetSegments}
            highlightColor="bg-accent/30"
            readOnly={readOnly}
          />
        </div>
      </div>

    </div>
  );
};

export default DualInputPanel;
