import React, { useState } from 'react';
import { VoiceName, AudioState } from './types';
import { SAMPLE_RATE } from './constants';
import { generateAudiobook } from './services/geminiService';
import { decode, decodeAudioData } from './utils/audioUtils';
import ScriptEditor from './components/ScriptEditor';
import VoiceSelector from './components/VoiceSelector';
import AudioPlayer from './components/AudioPlayer';
import { BookOpen, Sparkles } from 'lucide-react';

const App: React.FC = () => {
  // State
  const [text, setText] = useState<string>("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [isProcessingPdf, setIsProcessingPdf] = useState(false);
  const [selectedVoice, setSelectedVoice] = useState<VoiceName>(VoiceName.Fenrir);
  
  const [audioState, setAudioState] = useState<AudioState>({
    isGenerating: false,
    isPlaying: false,
    progress: 0,
    duration: 0,
    audioBuffer: null,
    error: null
  });

  const handleGenerate = async () => {
    if (!text.trim()) return;

    setAudioState(prev => ({ ...prev, isGenerating: true, error: null, audioBuffer: null }));

    try {
      // For demo purposes, we take a reasonable chunk to prevent timeouts if user uploads a huge book
      // Gemini Flash TTS is fast, but let's be safe.
      const maxChars = 5000;
      const textToProcess = text.length > maxChars ? text.slice(0, maxChars) : text;
      
      if (text.length > maxChars) {
        console.warn(`Text truncated to ${maxChars} characters for this demo.`);
      }

      const base64Audio = await generateAudiobook(textToProcess, selectedVoice);
      
      if (base64Audio) {
        const rawBytes = decode(base64Audio);
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const buffer = await decodeAudioData(rawBytes, audioCtx, SAMPLE_RATE, 1);
        
        setAudioState(prev => ({
          ...prev,
          isGenerating: false,
          audioBuffer: buffer,
          duration: buffer.duration
        }));
      }
    } catch (error: any) {
      setAudioState(prev => ({ 
        ...prev, 
        isGenerating: false, 
        error: "Failed to generate audio. Please check API Key or try shorter text." 
      }));
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-brand-500/30">
      
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-brand-600 to-indigo-600 p-2 rounded-lg shadow-lg shadow-brand-500/20">
              <BookOpen className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                KathaStream AI
              </h1>
              <p className="text-xs text-slate-500">Audiobook Production Suite</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-4 text-sm text-slate-400">
             <span>Powered by Gemini 2.5</span>
             <div className="h-4 w-px bg-slate-700"></div>
             <span className="text-brand-400 font-medium">Flash TTS Model</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-140px)]">
          
          {/* Left Column: Script Editor (Takes more space) */}
          <div className="lg:col-span-7 flex flex-col gap-6 h-full">
            <ScriptEditor 
              text={text} 
              setText={setText}
              fileName={fileName}
              setFileName={setFileName}
              isProcessing={isProcessingPdf}
              setIsProcessing={setIsProcessingPdf}
            />
          </div>

          {/* Right Column: Controls & Player */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Step 1: Voice Selection */}
            <div className="flex flex-col gap-3">
              <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Select Narrator</h2>
              <VoiceSelector selectedVoice={selectedVoice} onSelect={setSelectedVoice} />
            </div>

            {/* Step 2: Generation Action */}
            <div className="flex flex-col gap-3">
               <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Production</h2>
               <button
                  onClick={handleGenerate}
                  disabled={!text || audioState.isGenerating || isProcessingPdf}
                  className={`
                    w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all
                    ${!text || audioState.isGenerating || isProcessingPdf
                      ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                      : 'bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white shadow-xl shadow-brand-900/40 hover:scale-[1.02] active:scale-[0.98]'
                    }
                  `}
               >
                  {audioState.isGenerating ? (
                    <>
                      <Sparkles className="animate-spin" />
                      <span>Generating Audio...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles />
                      <span>Generate Audiobook</span>
                    </>
                  )}
               </button>
               {audioState.error && (
                 <p className="text-red-400 text-sm bg-red-900/20 p-3 rounded-lg border border-red-900/50">
                   {audioState.error}
                 </p>
               )}
            </div>

            {/* Step 3: Player */}
            <div className="mt-auto">
               <AudioPlayer audioState={audioState} setAudioState={setAudioState} />
            </div>

            {/* Info */}
            <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800 text-xs text-slate-500 leading-relaxed">
              <p><strong>Note:</strong> For this demo, only the first 5000 characters of uploaded PDFs are processed to ensure quick generation. Download the .wav file to save your creation.</p>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
