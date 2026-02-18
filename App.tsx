import React, { useState, useEffect, useRef } from 'react';
import { Project, AiResponse } from './types';
import { saveProject, getProjects } from './services/storage';
import { analyzeImageAndRequest } from './services/gemini';
import { ProcessingMarquee } from './components/ProcessingMarquee';
import { Dashboard } from './components/Dashboard';
import { Studio } from './components/Studio';

function App() {
  const [hasKey, setHasKey] = useState(false);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [view, setView] = useState<'home' | 'dashboard' | 'studio'>('home');
  
  // Image Input State
  const [pastedImage, setPastedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setProjects(getProjects());
    checkApiKey();
  }, []);

  const checkApiKey = async () => {
    const win = window as any;
    if (win.aistudio && win.aistudio.hasSelectedApiKey) {
      const has = await win.aistudio.hasSelectedApiKey();
      setHasKey(has);
    } else {
      // Dev fallback or environment without wrapper
      setHasKey(true);
    }
  };

  const handleSelectKey = async () => {
    const win = window as any;
    if (win.aistudio && win.aistudio.openSelectKey) {
      await win.aistudio.openSelectKey();
      // Assume success immediately to avoid race conditions
      setHasKey(true);
    }
  };

  const handleError = (error: any) => {
    const msg = error?.toString() || '';
    if (msg.includes("Requested entity was not found")) {
      setHasKey(false);
      alert("Please select a valid API Key to continue.");
    } else {
      alert("An error occurred. Please try again.");
    }
  };

  // Handle Paste (Ctrl+V)
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
          const blob = items[i].getAsFile();
          if (blob) {
            const reader = new FileReader();
            reader.onload = (event) => {
               setPastedImage(event.target?.result as string);
            };
            reader.readAsDataURL(blob);
            e.preventDefault(); // Prevent double paste in text area if aimed there
          }
        }
      }
    };
    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, []);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (event) => setPastedImage(event.target?.result as string);
        reader.readAsDataURL(file);
      }
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        const reader = new FileReader();
        reader.onload = (event) => setPastedImage(event.target?.result as string);
        reader.readAsDataURL(file);
    }
  };

  const processRequest = async () => {
    if (!input.trim() && !pastedImage) return;
    
    setIsProcessing(true);
    try {
      // Extract base64 clean string if image exists
      const base64Data = pastedImage ? pastedImage.split(',')[1] : undefined;

      const response: AiResponse = await analyzeImageAndRequest(input, base64Data);
      
      const newProject: Project = {
        id: Date.now().toString(),
        title: response.subject,
        createdAt: Date.now(),
        originalRequest: input,
        jsonModel: response,
        finalPrompt: response.prompt,
      };

      saveProject(newProject);
      setProjects(getProjects());
      setCurrentProject(newProject);
      setView('dashboard');
      setInput('');
      setPastedImage(null);
    } catch (error) {
      console.error(error);
      handleError(error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleVoiceInput = () => {
    if ('webkitSpeechRecognition' in window) {
      const recognition = new (window as any).webkitSpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';
      recognition.start();
      recognition.onresult = (e: any) => {
        setInput(prev => prev + ' ' + e.results[0][0].transcript);
      };
      recognition.onerror = (e: any) => console.error(e);
    } else {
      alert("Voice input not supported in this browser.");
    }
  };

  const loadProject = (project: Project) => {
    setCurrentProject(project);
    setView('dashboard');
  };

  // API Key Blocking View
  if (!hasKey) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 font-sans text-white p-6">
        <div className="max-w-md w-full bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center shadow-2xl">
          <div className="w-16 h-16 bg-indigo-900/50 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold mb-3">Authentication Required</h1>
          <p className="text-gray-400 mb-8">
            To use the advanced Gemini 3 Pro models for prompt engineering and image generation, please select a paid API Key.
          </p>
          <button 
            onClick={handleSelectKey}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 rounded-lg transition-colors mb-4"
          >
            Select API Key
          </button>
          <a 
            href="https://ai.google.dev/gemini-api/docs/billing" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-xs text-gray-500 hover:text-gray-300 underline"
          >
            Billing Information
          </a>
        </div>
      </div>
    );
  }

  // Main UI Render
  if (view === 'studio' && currentProject) {
    return (
      <Studio 
        project={currentProject} 
        onUpdateProject={(p) => {
          saveProject(p);
          setCurrentProject(p);
          setProjects(getProjects());
        }}
        onBack={() => setView('dashboard')} 
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row font-sans bg-gray-950 text-white">
      {/* Sidebar History */}
      <aside className="w-full md:w-64 bg-gray-900 border-r border-gray-800 flex flex-col h-screen md:h-auto overflow-hidden">
        <div className="p-6 border-b border-gray-800">
          <h1 
            className="text-2xl font-bold tracking-tight text-white cursor-pointer"
            onClick={() => { setView('home'); setCurrentProject(null); }}
          >
            PROMPT<span className="text-indigo-500">.AI</span>
          </h1>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">History</h3>
          {projects.map(p => (
            <div 
              key={p.id}
              onClick={() => loadProject(p)}
              className={`p-3 rounded-lg cursor-pointer transition-all ${
                currentProject?.id === p.id ? 'bg-indigo-900/30 border border-indigo-500/30 text-indigo-100' : 'hover:bg-gray-800 text-gray-400'
              }`}
            >
              <div className="font-medium truncate">{p.title}</div>
              <div className="text-xs opacity-60 mt-1">{new Date(p.createdAt).toLocaleDateString()}</div>
            </div>
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Header/Nav for Mobile could go here */}

        {/* Dynamic View Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col">
          
          {view === 'home' ? (
             <div className="flex-1 flex flex-col items-center justify-center p-6 animate-fade-in">
               <div className="max-w-3xl w-full text-center space-y-8">
                 <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">
                   What shall we engineer today?
                 </h2>
                 <p className="text-gray-400 text-lg max-w-xl mx-auto">
                   Describe your idea, or drop an image to let the neural engine analyze and construct the perfect prompt system.
                 </p>
                 
                 {/* Input Area */}
                 <div className="relative group">
                   <div 
                     className="bg-gray-900 border border-gray-700 rounded-2xl p-4 shadow-2xl transition-all focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500"
                     onDragOver={handleDragOver}
                     onDrop={handleDrop}
                   >
                     {/* Image Preview Area */}
                     {pastedImage && (
                       <div className="mb-4 relative w-full h-48 bg-gray-950 rounded-lg overflow-hidden flex items-center justify-center border border-gray-800 group-image">
                         <img src={pastedImage} className="max-h-full object-contain" alt="Input" />
                         <button 
                           onClick={() => setPastedImage(null)}
                           className="absolute top-2 right-2 bg-black/50 p-1 rounded-full hover:bg-red-500/80 transition-colors"
                         >
                           <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                         </button>
                         <div className="absolute bottom-2 left-2 bg-indigo-600 text-xs px-2 py-1 rounded text-white shadow-sm">
                           Analyzable Asset
                         </div>
                       </div>
                     )}

                     <textarea
                       value={input}
                       onChange={(e) => setInput(e.target.value)}
                       placeholder="Type your request here, or drag & drop an image..."
                       className="w-full bg-transparent text-lg text-white placeholder-gray-600 focus:outline-none resize-none min-h-[80px]"
                       onKeyDown={(e) => { if(e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); processRequest(); } }}
                     />
                     
                     <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-800">
                       <div className="flex gap-3">
                         <button 
                           onClick={handleVoiceInput}
                           className="text-gray-400 hover:text-indigo-400 transition-colors p-2 rounded-full hover:bg-gray-800"
                           title="Voice Input"
                         >
                           <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
                         </button>
                         <div className="relative">
                            <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileSelect} />
                            <button 
                              onClick={() => fileInputRef.current?.click()}
                              className="text-gray-400 hover:text-indigo-400 transition-colors p-2 rounded-full hover:bg-gray-800"
                              title="Upload Image"
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                            </button>
                         </div>
                       </div>
                       
                       <button
                         onClick={processRequest}
                         disabled={(!input.trim() && !pastedImage) || isProcessing}
                         className="bg-white text-black hover:bg-indigo-50 px-6 py-2 rounded-full font-semibold transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                       >
                         {isProcessing ? 'Processing...' : 'Initialize'}
                         {!isProcessing && <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>}
                       </button>
                     </div>
                   </div>
                   
                   {/* Processing Marquee (Visible only when processing) */}
                   {isProcessing && (
                     <div className="absolute -bottom-12 left-0 right-0 rounded-b-2xl overflow-hidden z-10">
                        <ProcessingMarquee />
                     </div>
                   )}
                 </div>

                 {!pastedImage && (
                   <p className="text-sm text-gray-600">
                     Tip: You can paste images directly with Ctrl+V
                   </p>
                 )}
               </div>
             </div>
          ) : (
            <div className="flex flex-col h-full">
               <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800 bg-gray-900/50 backdrop-blur sticky top-0 z-20">
                 <div className="flex items-center gap-3">
                    <button 
                      onClick={() => setView('home')} 
                      className="text-gray-400 hover:text-white"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                    </button>
                    <h2 className="text-lg font-semibold text-white">{currentProject?.title}</h2>
                 </div>
                 {/* Top right actions if needed */}
               </div>
               {currentProject && (
                 <Dashboard 
                   project={currentProject} 
                   onOpenStudio={() => setView('studio')} 
                 />
               )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;