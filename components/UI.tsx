import React, { useState } from 'react';
import { Sparkles, Wand2, Music, Snowflake, LayoutGrid } from 'lucide-react';
import { generateLuxuryGreeting } from '../services/geminiService';

interface UIProps {
  isTreeShape: boolean;
  onToggleShape: () => void;
}

export const UI: React.FC<UIProps> = ({ isTreeShape, onToggleShape }) => {
  const [greeting, setGreeting] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerateWish = async () => {
    setLoading(true);
    const result = await generateLuxuryGreeting();
    setGreeting(result.text);
    setLoading(false);
  };

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-6 md:p-12 z-10">
      {/* Header */}
      <header className="flex justify-between items-start pointer-events-auto">
        <div className="text-left">
          <h1 className="font-cinzel text-3xl md:text-5xl text-[#FFD700] tracking-widest drop-shadow-[0_2px_10px_rgba(255,215,0,0.5)]">
            ARIX
          </h1>
          <p className="font-playfair text-[#007a3d] text-sm md:text-base tracking-[0.2em] uppercase mt-1">
            Signature Collection
          </p>
        </div>
        <div className="flex gap-4">
           {/* Morph Toggle Button */}
          <button 
            onClick={onToggleShape}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-full p-3 text-[#FFD700] hover:bg-white/10 transition-all duration-300 group"
            aria-label="Toggle Shape"
            title={isTreeShape ? "Scatter" : "Assemble"}
          >
             {isTreeShape ? <LayoutGrid size={20} className="group-hover:scale-110 transition-transform" /> : <Snowflake size={20} className="group-hover:rotate-45 transition-transform" />}
          </button>
          <button 
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-full p-3 text-[#FFD700] hover:bg-white/10 transition-all duration-300"
            aria-label="Toggle Music"
          >
            <Music size={20} />
          </button>
        </div>
      </header>

      {/* Main Content Area - Center/Right aligned for generated text */}
      <main className="flex-1 flex flex-col justify-center items-center pointer-events-auto">
         {/* Generated Greeting Card */}
         <div className={`
           transition-all duration-700 ease-in-out transform
           ${greeting || loading ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}
           max-w-md w-full
         `}>
            <div className="bg-[#00150d]/80 backdrop-blur-xl border border-[#FFD700]/30 p-8 rounded-lg shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden">
               {/* Decorative corners */}
               <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#FFD700]" />
               <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#FFD700]" />
               <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#FFD700]" />
               <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#FFD700]" />
               
               {loading ? (
                 <div className="flex flex-col items-center justify-center py-8 space-y-4">
                   <div className="w-8 h-8 border-2 border-[#FFD700] border-t-transparent rounded-full animate-spin" />
                   <p className="font-playfair text-[#FFD700]/70 text-sm animate-pulse">Consulting the muse...</p>
                 </div>
               ) : (
                 <div className="text-center">
                   <Sparkles className="w-6 h-6 text-[#FFD700] mx-auto mb-4 opacity-80" />
                   <p className="font-playfair text-xl md:text-2xl text-white leading-relaxed italic">
                     "{greeting}"
                   </p>
                   <div className="mt-6 w-12 h-[1px] bg-[#FFD700]/50 mx-auto" />
                 </div>
               )}
            </div>
         </div>
      </main>

      {/* Footer Controls */}
      <footer className="pointer-events-auto flex flex-col md:flex-row items-center justify-center md:justify-between gap-6">
        <div className="flex gap-4">
          <button 
            onClick={handleGenerateWish}
            disabled={loading}
            className="group relative px-8 py-3 bg-[#002815]/80 backdrop-blur-md border border-[#FFD700]/40 text-[#FFD700] font-cinzel text-sm tracking-widest uppercase rounded hover:bg-[#003d20] transition-all duration-300 overflow-hidden"
          >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-[#FFD700]/20 to-transparent -translate-x-full group-hover:animate-shimmer" />
            <span className="flex items-center gap-2">
              <Wand2 size={16} />
              {loading ? 'Divining...' : 'Reveal Wish'}
            </span>
          </button>
        </div>

        <p className="text-white/30 font-cinzel text-[10px] tracking-widest">
          EXPERIENCE BY ARIX • {new Date().getFullYear()}
        </p>
      </footer>
      
      {/* CSS Animation for shimmer effect */}
      <style>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
        .group-hover\\:animate-shimmer {
          animation: shimmer 1s infinite;
        }
      `}</style>
    </div>
  );
};