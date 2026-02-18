import React from 'react';

const messages = [
  "ANALYZING INPUT", "CONSTRUCTING JSON MODEL", "OPTIMIZING VECTORS", "GENERATING PROMPT", 
  "CALIBRATING VARIABLES", "SYNTHESIZING OUTPUT", "LOADING ASSETS", "RENDERING PREVIEW"
];

export const ProcessingMarquee: React.FC = () => {
  return (
    <div className="w-full h-8 bg-indigo-900/50 border-t border-indigo-500/30 overflow-hidden relative flex items-center">
      <div className="absolute whitespace-nowrap animate-marquee flex gap-8">
        {[...messages, ...messages, ...messages].map((msg, i) => (
          <span key={i} className="text-xs font-mono text-indigo-300 tracking-widest opacity-80">
            /// {msg} ///
          </span>
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-transparent to-gray-950 pointer-events-none" />
    </div>
  );
};
