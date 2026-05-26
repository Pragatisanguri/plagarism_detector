import React, { useRef, useEffect } from 'react';

/**
 * TextHighlightEditor
 * A specialized textarea that supports multi-color highlighting by overlaying a transparent textarea
 * over a div containing formatted spans.
 */
const TextHighlightEditor = ({ 
  value, 
  onChange, 
  placeholder, 
  segments = [], 
  highlightColor = 'bg-primary/40',
  readOnly = false
}) => {
  const highlightRef = useRef(null);
  const textAreaRef = useRef(null);

  const handleScroll = (e) => {
    if (highlightRef.current) {
      highlightRef.current.scrollTop = e.target.scrollTop;
      highlightRef.current.scrollLeft = e.target.scrollLeft;
    }
  };

  // Sync scroll on initial render or value change
  useEffect(() => {
    if (highlightRef.current && textAreaRef.current) {
      highlightRef.current.scrollTop = textAreaRef.current.scrollTop;
    }
  }, [value]);

  const renderHighlightedText = () => {
    if (!value) return null;
    if (segments.length === 0) return value;

    const elements = [];
    let lastIndex = 0;

    // Sort segments by start index
    const sortedSegments = [...segments].sort((a, b) => a.start - b.start);

    sortedSegments.forEach((segment, i) => {
      // Skip if segment overlaps with previous one
      if (segment.start < lastIndex) return;

      // Add text before the segment
      if (segment.start > lastIndex) {
        elements.push(<span key={`text-${i}`}>{value.substring(lastIndex, segment.start)}</span>);
      }

      // Add the matched segment
      elements.push(
        <mark 
          key={`segment-${i}`} 
          className={`${highlightColor} text-text rounded-sm px-0.5 border-b-2 border-current/20 shadow-sm transition-colors hover:brightness-110 cursor-default`}
          title={`Match length: ${segment.end - segment.start}`}
        >
          {value.substring(segment.start, segment.end)}
        </mark>
      );

      lastIndex = segment.end;
    });

    // Add any remaining text
    if (lastIndex < value.length) {
      elements.push(<span key={`last`}>{value.substring(lastIndex)}</span>);
    }

    return elements;
  };

  return (
    <div className="relative w-full flex-grow flex flex-col font-sans text-base leading-relaxed h-[350px] bg-background border border-panelHover rounded-xl overflow-hidden focus-within:border-primary focus-within:ring-1 focus-within:ring-primary/30 transition-all shadow-inner">
      {/* Background Highlight Layer */}
      <div 
        ref={highlightRef}
        className="absolute inset-0 p-4 whitespace-pre-wrap break-words overflow-auto pointer-events-none text-text antialiased scrollbar-hide"
        style={{ color: value ? 'inherit' : '#94a3b880' }}
      >
        {value ? renderHighlightedText() : <span className="text-muted/40">{placeholder}</span>}
      </div>

      {/* Foreground Text Area */}
      <textarea
        ref={textAreaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onScroll={handleScroll}
        spellCheck={false}
        readOnly={readOnly}
        placeholder={placeholder}
        className="absolute inset-0 w-full h-full p-4 bg-transparent resize-none outline-none text-transparent caret-text scrollbar-thin scrollbar-thumb-panelHover scrollbar-track-transparent"
        style={{ 
          WebkitTextFillColor: 'transparent',
          color: 'transparent'
        }}
      ></textarea>
    </div>
  );
};

export default TextHighlightEditor;
