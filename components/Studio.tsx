import React, { useState } from 'react';
import { Project, StudioSettings } from '../types';
import { generateStudioImage } from '../services/gemini';

interface StudioProps {
  project: Project;
  onUpdateProject: (p: Project) => void;
  onBack: () => void;
}

// Presets derived from OMEGA ENGINE "visual_execution_system"
const OMEGA_PRESETS = [
  { group: 'Lighting', name: 'Rembrandt (Authority)', value: 'Rembrandt lighting, dramatic shadows, high contrast, facial focus' },
  { group: 'Lighting', name: 'Golden Hour (Lifestyle)', value: 'Golden hour lighting, soft diffused, warm tones, aspirational feel' },
  { group: 'Lighting', name: 'Neon Rim (Tech)', value: 'Neon rim lighting, cool tones, screen glow, dark background' },
  { group: 'Lighting', name: 'Studio Clean (Product)', value: 'High-key bright lighting, studio clean, white background, sharp focus' },
  { group: 'Lighting', name: 'Cinematic Narrative', value: 'Motivated lighting, colored shadows, atmospheric' },
  
  { group: 'Color Grading', name: 'Teal-Orange (Cinematic)', value: 'Teal-Orange color grading, cinematic contrast, movie aesthetic' },
  { group: 'Color Grading', name: 'Gen-Z (High Energy)', value: 'High saturation, bold primaries, neon accents, trendy' },
  { group: 'Color Grading', name: 'B2B Minimalist (Pro)', value: 'Clean, professional, neutral tones, minimalist' },
  { group: 'Color Grading', name: 'Natural (Relatable)', value: 'Natural color grading, authentic, no filters' },

  { group: 'Lens & Camera', name: 'Portrait (85mm)', value: 'Shot on 85mm f/1.8, subject isolation, bokeh' },
  { group: 'Lens & Camera', name: 'Environment (35mm)', value: 'Shot on 35mm f/1.4, environmental context, natural perspective' },
  { group: 'Lens & Camera', name: 'Macro (Detail)', value: 'Shot on 100mm macro, extreme detail, texture focus' },
  { group: 'Lens & Camera', name: 'Handheld (Dynamic)', value: 'Handheld camera movement, dynamic energy, POV' },
];

export const Studio: React.FC<StudioProps> = ({ project, onUpdateProject, onBack }) => {
  const [settings, setSettings] = useState<StudioSettings>({
    aspectRatio: '16:9',
    resolution: '1K',
    style: ''
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [image, setImage] = useState<string | undefined>(project.generatedImage);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);
    try {
      const base64Data = await generateStudioImage(project.finalPrompt, settings);
      const imageUrl = `data:image/png;base64,${base64Data}`;
      setImage(imageUrl);
      onUpdateProject({
        ...project,
        generatedImage: imageUrl,
        generatedImageMeta: { ratio: settings.aspectRatio, resolution: settings.resolution }
      });
    } catch (e: any) {
      console.error(e);
      setError(e.message || "Failed to generate image. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadImage = () => {
    if (!image) return;
    const a = document.createElement('a');
    a.href = image;
    a.download = `${project.title.replace(/\s+/g, '_')}_studio.png`;
    a.click();
  };

  const applyPreset = (presetValue: string) => {
    setSettings(prev => ({
      ...prev,
      style: prev.style ? `${prev.style}, ${presetValue}` : presetValue
    }));
  };

  return (
    <div className="h-full flex flex-col md:flex-row bg-gray-950 animate-fade-in">
      {/* Controls Sidebar */}
      <div className="w-full md:w-96 bg-gray-900 border-r border-gray-800 p-6 flex flex-col gap-6 overflow-y-auto custom-scrollbar">
        <div className="flex items-center gap-2 mb-2">
          <button onClick={onBack} className="text-gray-400 hover:text-white">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          </button>
          <h2 className="text-xl font-bold text-white">Omega Studio</h2>
        </div>

        <div className="space-y-4">
          <label className="block text-sm font-medium text-gray-400">Aspect Ratio</label>
          <div className="grid grid-cols-3 gap-2">
            {(['16:9', '9:16', '1:1', '4:3', '3:4'] as const).map(ratio => (
              <button
                key={ratio}
                onClick={() => setSettings(s => ({ ...s, aspectRatio: ratio }))}
                className={`px-2 py-2 rounded border text-xs font-medium transition-colors ${
                  settings.aspectRatio === ratio 
                    ? 'bg-indigo-600 border-indigo-500 text-white' 
                    : 'bg-gray-800 border-gray-700 text-gray-400 hover:bg-gray-750'
                }`}
              >
                {ratio}
              </button>
            ))}
          </div>
          <div className="flex justify-between text-xs text-gray-500 px-1">
             <span>YouTube</span>
             <span>TikTok</span>
             <span>Feed</span>
          </div>
        </div>

        <div className="space-y-4">
          <label className="block text-sm font-medium text-gray-400">Resolution</label>
          <div className="flex gap-2">
            {(['1K', '2K'] as const).map(res => (
              <button
                key={res}
                onClick={() => setSettings(s => ({ ...s, resolution: res }))}
                className={`flex-1 px-3 py-2 rounded border text-sm transition-colors ${
                  settings.resolution === res
                    ? 'bg-indigo-600 border-indigo-500 text-white' 
                    : 'bg-gray-800 border-gray-700 text-gray-400 hover:bg-gray-750'
                }`}
              >
                {res}
              </button>
            ))}
          </div>
        </div>
        
        <div className="space-y-4">
           <div className="flex justify-between items-center">
             <label className="block text-sm font-medium text-gray-400">Omega Visual DNA</label>
             <button 
               onClick={() => setSettings(s => ({...s, style: ''}))}
               className="text-xs text-indigo-400 hover:text-indigo-300"
             >
               Reset
             </button>
           </div>
           
           <div className="relative">
             <select
               onChange={(e) => {
                 if (e.target.value) {
                   applyPreset(e.target.value);
                   e.target.value = ""; // Reset after selection
                 }
               }}
               className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 appearance-none cursor-pointer hover:bg-gray-750 transition-colors"
             >
               <option value="">Select a Preset Style...</option>
               {['Lighting', 'Color Grading', 'Lens & Camera'].map(group => (
                 <optgroup key={group} label={group}>
                   {OMEGA_PRESETS.filter(p => p.group === group).map(preset => (
                     <option key={preset.name} value={preset.value}>{preset.name}</option>
                   ))}
                 </optgroup>
               ))}
             </select>
             <div className="absolute right-3 top-2.5 pointer-events-none text-gray-400">
               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
             </div>
           </div>

           <div className="pt-2">
             <label className="block text-xs font-medium text-gray-500 mb-2">Custom Style / Refinement</label>
             <textarea 
               placeholder="Add specific details (e.g., 'Cyberpunk vibes')..."
               value={settings.style}
               onChange={(e) => setSettings(s => ({ ...s, style: e.target.value }))}
               className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 h-24 resize-none placeholder-gray-600"
             />
           </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="mt-auto w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-3 rounded-lg shadow-lg transform transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isGenerating ? 'Rendering...' : 'Generate Visual'}
        </button>
      </div>

      {/* Main Preview Area */}
      <div className="flex-1 p-8 flex items-center justify-center bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-gray-950 relative overflow-hidden">
        {image ? (
          <div className="relative group max-w-full max-h-full flex flex-col items-center animate-fade-in-up">
            <img 
              src={image} 
              alt="Generated Result" 
              className="rounded-lg shadow-2xl max-h-[80vh] object-contain border border-gray-800"
            />
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
               <button 
                 onClick={downloadImage}
                 className="bg-gray-900/80 text-white p-2 rounded-full hover:bg-indigo-600 backdrop-blur-sm border border-gray-700"
                 title="Download"
               >
                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
               </button>
            </div>
            {project.generatedImageMeta && (
              <div className="mt-4 flex gap-4 text-xs text-gray-400 font-mono bg-gray-900/50 px-4 py-2 rounded-full border border-gray-800 backdrop-blur-sm">
                 <span>RATIO: {project.generatedImageMeta.ratio}</span>
                 <span>RES: {project.generatedImageMeta.resolution}</span>
                 {settings.style && <span className="max-w-[200px] truncate" title={settings.style}>STYLE: {settings.style}</span>}
              </div>
            )}
          </div>
        ) : (
           <div className="text-center text-gray-500">
             <div className="w-24 h-24 border-2 border-dashed border-gray-700 rounded-xl mx-auto mb-4 flex items-center justify-center bg-gray-900/30">
                <svg className="w-10 h-10 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
             </div>
             <p className="text-lg font-medium text-gray-400">Visual DNA Studio</p>
             <p className="text-sm mt-2 opacity-60">Select Omega presets to configure your generated asset</p>
           </div>
        )}
        
        {error && (
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-red-900/90 text-red-100 px-6 py-3 rounded-lg border border-red-500/50 backdrop-blur shadow-xl flex items-center gap-3 max-w-lg z-50">
                <svg className="w-5 h-5 text-red-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <span className="text-sm">{error}</span>
            </div>
        )}
      </div>
    </div>
  );
};