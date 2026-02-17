
import React from 'react';
import { GenerationResult } from '../types';
import { VideoCameraIcon, ShareIcon, DocumentTextIcon, GlobeAltIcon } from '@heroicons/react/24/outline';

interface Props {
  data: GenerationResult;
  onShare: () => void;
}

const VlogDisplay: React.FC<Props> = ({ data, onShare }) => {
  const { script, sources } = data;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Script Section */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden backdrop-blur-sm">
        <div className="p-6 border-b border-slate-700 flex justify-between items-center bg-slate-800/80">
          <div className="flex items-center gap-3">
            <DocumentTextIcon className="w-6 h-6 text-blue-400" />
            <h2 className="text-xl font-bold text-white">Production Script</h2>
          </div>
          <button 
            onClick={onShare}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg transition-all font-medium"
          >
            <ShareIcon className="w-4 h-4" />
            Post to Facebook
          </button>
        </div>
        
        <div className="p-8 space-y-8 text-slate-200">
          <div>
            <h3 className="text-slate-400 uppercase tracking-widest text-xs font-bold mb-2">Title</h3>
            <p className="text-2xl font-bold text-white">{script.title}</p>
          </div>

          <div className="bg-blue-900/20 border-l-4 border-blue-500 p-4">
            <h3 className="text-blue-400 uppercase tracking-widest text-xs font-bold mb-2">The Hook</h3>
            <p className="italic text-lg">"{script.hook}"</p>
          </div>

          <div className="space-y-6">
            <h3 className="text-slate-400 uppercase tracking-widest text-xs font-bold mb-2">Key Segments</h3>
            {script.mainPoints.map((point, idx) => (
              <div key={idx} className="group relative pl-8 border-l border-slate-700 pb-2">
                <div className="absolute left-[-5px] top-0 w-[10px] h-[10px] rounded-full bg-slate-600 group-hover:bg-blue-400 transition-colors" />
                <h4 className="text-white font-bold text-lg mb-2">{point.point}</h4>
                <p className="text-slate-300 mb-4">{point.description}</p>
                <div className="bg-slate-900/50 p-3 rounded-lg flex items-start gap-3 border border-slate-800">
                  <VideoCameraIcon className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                  <p className="text-sm text-slate-400"><span className="text-slate-200 font-medium">Visual:</span> {point.visualSuggestion}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-purple-900/20 border-l-4 border-purple-500 p-4">
            <h3 className="text-purple-400 uppercase tracking-widest text-xs font-bold mb-2">Call To Action</h3>
            <p className="text-lg">"{script.callToAction}"</p>
          </div>
        </div>
      </div>

      {/* Social Prep Section */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8 backdrop-blur-sm">
        <h3 className="text-xl font-bold text-white mb-6">Social Media Preview</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-slate-400 text-sm mb-2 font-medium">Post Caption</label>
            <div className="bg-slate-900 p-4 rounded-xl text-slate-300 whitespace-pre-wrap text-sm border border-slate-800">
              {script.suggestedCaption}
            </div>
          </div>
          <div>
            <label className="block text-slate-400 text-sm mb-2 font-medium">Hashtags</label>
            <div className="flex flex-wrap gap-2">
              {script.suggestedHashtags.map((tag, i) => (
                <span key={i} className="bg-blue-900/30 text-blue-400 px-3 py-1 rounded-full text-xs font-bold">
                  #{tag.replace('#', '')}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Sources Section */}
      {sources.length > 0 && (
        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <GlobeAltIcon className="w-5 h-5 text-green-400" />
            <h3 className="text-white font-bold">Researched via Google Search</h3>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {sources.map((source, i) => (
              <li key={i}>
                <a 
                  href={source.uri} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block p-3 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors text-xs border border-slate-700 group"
                >
                  <p className="text-slate-200 font-medium mb-1 truncate">{source.title}</p>
                  <p className="text-blue-400 underline truncate">{source.uri}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default VlogDisplay;
