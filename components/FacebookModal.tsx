
import React, { useState } from 'react';
import { GenerationResult } from '../types';
import { XMarkIcon, CheckCircleIcon } from '@heroicons/react/24/solid';

interface Props {
  data: GenerationResult;
  onClose: () => void;
}

const FacebookModal: React.FC<Props> = ({ data, onClose }) => {
  const [step, setStep] = useState<'preview' | 'uploading' | 'complete'>('preview');

  const handleUpload = () => {
    setStep('uploading');
    setTimeout(() => setStep('complete'), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-white rounded-xl w-full max-w-lg overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-gray-200">
          <h3 className="text-lg font-bold text-gray-900">
            {step === 'complete' ? 'Post Published' : 'Create Post'}
          </h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full transition-colors">
            <XMarkIcon className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        <div className="p-6">
          {step === 'preview' && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                  V
                </div>
                <div>
                  <p className="font-bold text-gray-900">Your Vlog Channel</p>
                  <p className="text-xs text-gray-500">Public</p>
                </div>
              </div>
              
              <div className="text-gray-800 text-sm whitespace-pre-wrap max-h-48 overflow-y-auto bg-gray-50 p-3 rounded-lg">
                {data.script.suggestedCaption}
                {"\n\n"}
                {data.script.suggestedHashtags.map(t => `#${t.replace('#','')}`).join(' ')}
              </div>

              <div className="aspect-video bg-gray-200 rounded-lg flex flex-col items-center justify-center text-gray-500 border-2 border-dashed border-gray-300">
                <p className="font-medium">Video Placeholder</p>
                <p className="text-xs">Your vlog video file goes here</p>
              </div>

              <button 
                onClick={handleUpload}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors"
              >
                Post Now
              </button>
            </div>
          )}

          {step === 'uploading' && (
            <div className="flex flex-col items-center justify-center py-12 space-y-6">
              <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              <div className="text-center">
                <p className="text-xl font-bold text-gray-900">Publishing to Facebook...</p>
                <p className="text-gray-500 mt-2">Uploading your optimized metadata and script assets</p>
              </div>
            </div>
          )}

          {step === 'complete' && (
            <div className="flex flex-col items-center justify-center py-8 space-y-6 animate-in zoom-in duration-300">
              <CheckCircleIcon className="w-20 h-20 text-green-500" />
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">Successfully Posted!</p>
                <p className="text-gray-500 mt-2">Your content is now live. Check your Facebook Page to see the engagement.</p>
              </div>
              <button 
                onClick={onClose}
                className="w-full bg-gray-900 hover:bg-black text-white font-bold py-3 rounded-lg transition-colors"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FacebookModal;
