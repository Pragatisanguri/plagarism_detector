import React from 'react';
import { Play, Settings2 } from 'lucide-react';

const Controls = ({ selectedAlgo, setSelectedAlgo, onAnalyze, isAnalyzing, caseSensitive, setCaseSensitive }) => {
  return (
    <div className="bg-panel p-4 rounded-xl border border-panelHover flex flex-col md:flex-row items-center justify-between gap-4 w-full shadow-lg">
      
      <div className="flex items-center gap-3">
        <div className="bg-background p-2 rounded-lg border border-panelHover">
          <Settings2 className="w-5 h-5 text-muted" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-text">Algorithm Implementation</h3>
          <p className="text-xs text-muted">Select the string matching method</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
        <label className="flex items-center gap-2 cursor-pointer group">
          <input 
            type="checkbox" 
            checked={caseSensitive}
            onChange={(e) => setCaseSensitive(e.target.checked)}
            className="w-4 h-4 rounded border-panelHover text-primary focus:ring-primary focus:ring-offset-background bg-background cursor-pointer"
          />
          <span className="text-sm text-muted group-hover:text-text transition-colors select-none">Case Sensitive</span>
        </label>
        <select
          value={selectedAlgo}
          onChange={(e) => setSelectedAlgo(e.target.value)}
          className="bg-background text-text border border-panelHover rounded-lg px-4 py-2 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all flex-grow md:flex-grow-0"
        >
          <option value="kmp">Knuth-Morris-Pratt (KMP)</option>
          <option value="rabinkarp">Rabin-Karp</option>
          <option value="zalgo">Z-Algorithm</option>
        </select>
        
        <button
          onClick={onAnalyze}
          disabled={isAnalyzing}
          className={`flex items-center justify-center gap-2 px-6 py-2 rounded-lg font-semibold transition-all shadow-lg ${
            isAnalyzing 
              ? 'bg-panelHover text-muted cursor-not-allowed' 
              : 'bg-primary hover:bg-blue-600 text-white hover:shadow-primary/25'
          }`}
        >
          {isAnalyzing ? (
            <div className="w-5 h-5 border-2 border-muted border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <Play className="w-4 h-4 fill-current" />
          )}
          Analyze Text
        </button>
      </div>

    </div>
  );
};

export default Controls;
