import React from 'react';
import { Project } from '../types';

interface DashboardProps {
  project: Project;
  onOpenStudio: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ project, onOpenStudio }) => {
  
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(project.jsonModel, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${project.title.replace(/\s+/g, '_')}_model.json`;
    a.click();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6 animate-fade-in">
      {/* JSON Engine Column */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-white flex items-center gap-2">
            <span className="text-indigo-400">01.</span> JSON Engine
          </h2>
          <button 
            onClick={exportJSON}
            className="text-xs bg-gray-800 hover:bg-gray-700 px-3 py-1 rounded text-gray-300 transition-colors"
          >
            Export JSON
          </button>
        </div>
        
        <div className="bg-gray-900 rounded-lg p-4 border border-gray-800 font-mono text-sm overflow-x-auto h-[500px] overflow-y-auto custom-scrollbar relative group">
          <button 
            onClick={() => copyToClipboard(JSON.stringify(project.jsonModel, null, 2))}
            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 bg-gray-800 p-1 rounded text-xs transition-opacity"
          >
            Copy
          </button>
          <pre className="text-emerald-400">
            {JSON.stringify(project.jsonModel, null, 2)}
          </pre>
        </div>
        
        <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
            <h3 className="text-sm font-medium text-gray-400 mb-2">Subject Logic</h3>
            <p className="text-gray-200">{project.jsonModel.explanation}</p>
        </div>
      </div>

      {/* Upgraded Prompt Column */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-white flex items-center gap-2">
            <span className="text-indigo-400">02.</span> Upgraded Prompt
          </h2>
          <div className="flex gap-2">
            <button 
               onClick={() => copyToClipboard(project.finalPrompt)}
               className="text-xs bg-gray-800 hover:bg-gray-700 px-3 py-1 rounded text-gray-300 transition-colors"
            >
              Copy MD
            </button>
            <button 
               onClick={onOpenStudio}
               className="text-xs bg-indigo-600 hover:bg-indigo-500 px-3 py-1 rounded text-white font-medium transition-colors flex items-center gap-1"
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              To Studio
            </button>
          </div>
        </div>

        <div className="bg-gray-900 rounded-lg p-6 border border-gray-800 h-[600px] overflow-y-auto custom-scrollbar relative">
           <div className="prose prose-invert max-w-none whitespace-pre-wrap font-sans text-gray-300 leading-relaxed">
             {project.finalPrompt}
           </div>
        </div>
      </div>
    </div>
  );
};
