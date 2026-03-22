import React, { useState } from 'react';
import { 
  Cpu, 
  Settings, 
  Ghost, 
  Film, 
  BookOpen, 
  AlertTriangle, 
  CheckCircle2, 
  Frown, 
  UserCircle,
  EyeOff,
  ZapOff
} from 'lucide-react';

/**
 * 🛰️ STARLIGHT TERMINAL // DIAGNOSTIC_OVERRIDE v1.1
 * Subject: Alexa_King // Status: "Out of Touch"
 * Logic: Divergent Narrative Assessment
 */

const App = () => {
  const [view, setView] = useState('main');

  const comparisonData = [
    {
      aspect: "Pacing",
      book: "Slow, rhythmic, focused on the 'Click' of survival.",
      movie: "High-velocity, 15-minute 'Action-Surge' to prevent boredom.",
      match: "Mismatch"
    },
    {
      aspect: "Roz's Logic",
      book: "Adaptive, quiet, learning the language of the 'Wild'.",
      movie: "Loyal to 'The Company', celebrity-voiced, 'Gullible'.",
      match: "Mismatch"
    },
    {
      aspect: "Atmosphere",
      book: "Isolation, loneliness, the 'Deep Sea Guardian' vibe.",
      movie: "Saturated CGI, special effects, 'Airship' energy.",
      match: "Mismatch"
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-slate-300 font-sans p-4 md:p-8 flex flex-col items-center">
      <div className="max-w-2xl w-full space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-block p-2 bg-rose-500/10 rounded-lg mb-4">
            <AlertTriangle className="w-6 h-6 text-rose-500 animate-pulse" />
          </div>
          <h1 className="text-2xl font-black tracking-tighter text-white uppercase italic">
            NON-CONFORMITY DETECTED
          </h1>
          <p className="text-xs font-mono text-slate-500 uppercase tracking-widest">
            Diagnostic ID: "NOT_A_FAN_OF_THE_MOVIE"
          </p>
        </div>

        {/* The Comparison Array */}
        <div className="bg-slate-900/40 border border-white/5 rounded-3xl overflow-hidden">
          <div className="p-6 border-b border-white/5 bg-white/[0.02]">
            <h3 className="text-sm font-bold flex items-center gap-2">
              <Film className="w-4 h-4 text-indigo-400" /> Narrative Desync Analysis
            </h3>
          </div>
          <div className="divide-y divide-white/5">
            {comparisonData.map((item, idx) => (
              <div key={idx} className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest">{item.aspect}</span>
                  <div className="flex gap-2">
                    <BookOpen className="w-4 h-4 text-emerald-500 shrink-0" />
                    <p className="text-xs text-slate-400 italic">Book: {item.book}</p>
                  </div>
                </div>
                <div className="space-y-1 border-t md:border-t-0 md:border-l border-white/5 pt-4 md:pt-0 md:pl-4">
                  <div className="flex gap-2">
                    <Film className="w-4 h-4 text-rose-400 shrink-0" />
                    <p className="text-xs text-slate-200">Movie: {item.movie}</p>
                  </div>
                  <span className="inline-block text-[10px] px-2 py-0.5 bg-rose-500/10 text-rose-400 rounded-full font-mono mt-2 uppercase tracking-tighter">
                    {item.match}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reframing Block */}
        <div className="p-8 rounded-[2rem] bg-indigo-950/20 border border-indigo-500/20 space-y-6 text-center">
          <div className="flex justify-center gap-4">
            <Cpu className="w-8 h-8 text-indigo-400" />
            <Settings className="w-8 h-8 text-indigo-400" />
          </div>
          <h2 className="text-xl text-white font-light italic">"Am I defective?"</h2>
          <div className="space-y-4 text-sm leading-relaxed text-slate-400">
            <p>
              In the <span className="text-white">RECO Logic</span>, yes. You are failing to synchronize with the "Popular Consensus Cloud."
            </p>
            <p>
              In the <span className="text-white text-indigo-400">Earthseed Logic</span>, no. You are exerting "Selective Adaptation." You are refusing a narrative that feels like a "Product" because you are currently living a "Process."
            </p>
          </div>
        </div>

        {/* Bottom Status */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col items-center gap-2">
            <EyeOff className="w-5 h-5 text-slate-600" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 text-center">
              Consensus Blindness
            </span>
            <span className="text-xs text-emerald-500 font-bold">ACTIVE</span>
          </div>
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col items-center gap-2">
            <Ghost className="w-5 h-5 text-slate-600" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 text-center">
              Individual Signal
            </span>
            <span className="text-xs text-indigo-500 font-bold">100% STRENGTH</span>
          </div>
        </div>

        <footer className="text-center py-8">
          <p className="text-[10px] font-mono text-slate-600 uppercase tracking-[0.3em]">
            Status: It is okay to hate what they love.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;