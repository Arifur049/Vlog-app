
import React, { useState } from 'react';
import { SparklesIcon, MagnifyingGlassIcon, ExclamationCircleIcon } from '@heroicons/react/24/outline';
import { generateVlogScript } from './services/gemini';
import { AppState, GenerationResult } from './types';
import VlogDisplay from './components/VlogDisplay';
import FacebookModal from './components/FacebookModal';

const App: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [state, setState] = useState<AppState>(AppState.IDLE);
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleGenerate = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!topic.trim()) return;

    setState(AppState.LOADING);
    setErrorMsg('');
    
    try {
      const data = await generateVlogScript(topic);
      setResult(data);
      setState(AppState.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setState(AppState.ERROR);
      setErrorMsg(err.message || 'An unexpected error occurred. Please try again.');
    }
  };

  const trendingTopics = [
    "Sustainable travel tips for 2024",
    "Latest AI gadget reviews",
    "Street food in Tokyo",
    "Productivity hacks for creators"
  ];

  return (
    <div className="min-h-screen text-slate-100 flex flex-col">
      {/* Navigation */}
      <nav className="border-b border-slate-800 bg-slate-900/80 sticky top-0 z-30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.location.reload()}>
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <SparklesIcon className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">VlogMaster <span className="text-blue-500">AI</span></span>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-sm font-medium text-slate-400">
            <a href="#" className="hover:text-blue-400 transition-colors">How it works</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Features</a>
            <button className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-1.5 rounded-full border border-slate-700 transition-all">
              Go Pro
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-12 md:py-20">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 leading-tight">
            Create Viral Vlogs with <br />Real-Time Data
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto">
            Our AI uses Google Search to find trending topics and accurate facts, 
            helping you craft perfect scripts for Facebook and more.
          </p>
        </div>

        {/* Input Form */}
        <div className="bg-slate-800/40 p-1.5 rounded-2xl border border-slate-700 shadow-2xl mb-12">
          <form onSubmit={handleGenerate} className="flex flex-col sm:flex-row gap-2">
            <div className="flex-1 relative">
              <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input 
                type="text" 
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="What's your vlog topic? (e.g. iPhone 16 review)"
                className="w-full bg-slate-900/60 border-none rounded-xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-blue-500 outline-none text-white placeholder:text-slate-600 transition-all"
              />
            </div>
            <button 
              disabled={state === AppState.LOADING}
              className="bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white px-8 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 min-w-[160px]"
            >
              {state === AppState.LOADING ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Generating...
                </>
              ) : 'Start Creating'}
            </button>
          </form>
          {!result && (
            <div className="px-4 py-3 flex flex-wrap items-center gap-2 mt-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Trending:</span>
              {trendingTopics.map((t) => (
                <button 
                  key={t}
                  onClick={() => setTopic(t)}
                  className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1 rounded-full border border-slate-700 transition-colors"
                >
                  {t}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Results Area */}
        {state === AppState.ERROR && (
          <div className="bg-red-900/20 border border-red-500/50 p-6 rounded-2xl flex items-start gap-4 mb-8">
            <ExclamationCircleIcon className="w-6 h-6 text-red-400 shrink-0" />
            <div>
              <p className="font-bold text-red-400">Generation Failed</p>
              <p className="text-red-200/80 text-sm mt-1">{errorMsg}</p>
              <button 
                onClick={() => handleGenerate()}
                className="mt-4 text-xs bg-red-800 hover:bg-red-700 text-white px-3 py-1.5 rounded-lg transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        )}

        {state === AppState.LOADING && (
          <div className="space-y-6 py-12">
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="text-blue-500 font-bold animate-pulse text-lg">Analyzing Trends & Searching...</div>
              <div className="w-full max-w-md bg-slate-800 rounded-full h-1.5 overflow-hidden">
                <div className="bg-blue-600 h-full w-1/3 animate-[loading_2s_infinite]"></div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 opacity-20">
              <div className="h-40 bg-slate-800 rounded-xl animate-pulse"></div>
              <div className="h-40 bg-slate-800 rounded-xl animate-pulse"></div>
            </div>
          </div>
        )}

        {state === AppState.SUCCESS && result && (
          <VlogDisplay 
            data={result} 
            onShare={() => setShowModal(true)} 
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-12 mt-12 bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-slate-700 rounded flex items-center justify-center">
                <SparklesIcon className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-white">VlogMaster AI</span>
            </div>
            <p className="text-slate-500 text-sm">Powered by Gemini & Google Search Grounding</p>
          </div>
          <div className="flex gap-8 text-sm text-slate-400 font-medium">
            <a href="#" className="hover:text-blue-400">Terms</a>
            <a href="#" className="hover:text-blue-400">Privacy</a>
            <a href="#" className="hover:text-blue-400">API Docs</a>
            <a href="#" className="hover:text-blue-400">Support</a>
          </div>
        </div>
      </footer>

      {showModal && result && (
        <FacebookModal data={result} onClose={() => setShowModal(false)} />
      )}

      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
      `}</style>
    </div>
  );
};

export default App;
