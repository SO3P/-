import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, MapPin, Bone, Lock, Unlock, AlertTriangle } from 'lucide-react';
import type { RaidItem } from '../data';

export default function RaidCard({ raid, index }: { raid: RaidItem, index: number }) {
  const [isUnlocked, setIsUnlocked] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className={`relative w-full rounded-2xl overflow-hidden border transition-all duration-500 ${isUnlocked ? 'border-red-600/50 shadow-[0_0_30px_rgba(220,38,38,0.15)]' : 'border-zinc-800 shadow-xl'}`}
    >
      <div className="flex flex-col md:flex-row bg-zinc-950">
        
        {/* Left: Image & Overview */}
        <div className="md:w-2/5 relative min-h-[250px] md:min-h-full">
          <img 
            src={raid.image} 
            alt={raid.name} 
            className="absolute inset-0 w-full h-full object-cover opacity-60" 
          />
          <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-zinc-950/90 md:from-zinc-950 via-zinc-950/80 to-transparent"></div>
          
          <div className="relative z-10 p-6 md:p-8 flex flex-col h-full justify-center">
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-zinc-500 mb-3 uppercase">
              <Shield className="w-4 h-4 text-red-500" /> FILE NO. ARC-R-{index + 1}
            </div>
            
            <h3 className="text-3xl font-black text-white mb-2">{raid.name}</h3>
            
            <div className="inline-flex items-center gap-2 bg-zinc-900/80 border border-zinc-700 rounded px-3 py-1 w-fit mb-4 text-xs font-bold text-red-400 uppercase tracking-widest">
              <Bone className="w-3 h-3" /> {raid.type}
            </div>
            
            <div className="flex items-center gap-2 text-sm text-zinc-400 mt-auto pt-4 border-t border-zinc-800/50">
              <MapPin className="w-4 h-4" /> {raid.location}
            </div>
          </div>
        </div>

        {/* Right: Info & Gimmick Toggle */}
        <div className="md:w-3/5 p-6 md:p-8 flex flex-col justify-center bg-zinc-900/20">
          <p className="text-zinc-300 leading-relaxed text-sm md:text-base mb-8">
            {raid.description}
          </p>

          {/* Gimmick Reveal Button */}
          <div className="mt-auto">
            <button 
              onClick={() => setIsUnlocked(!isUnlocked)}
              className={`w-full flex items-center justify-between px-6 py-4 rounded bg-zinc-950 border transition-all duration-300 ${isUnlocked ? 'border-red-500 text-red-400' : 'border-zinc-800 hover:border-zinc-600 text-zinc-500'}`}
            >
              <span className="font-mono text-sm tracking-widest font-bold flex items-center gap-3">
                {isUnlocked ? <Unlock className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
                &lt; 열람 제한 &gt;
              </span>
              <span className="text-xs uppercase tracking-widest font-semibold opacity-60">
                {isUnlocked ? 'ACCESS GRANTED' : 'RESTRICTED FILES'}
              </span>
            </button>

            {/* Hidden Text */}
            <AnimatePresence>
              {isUnlocked && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1, marginTop: "1rem" }}
                  exit={{ height: 0, opacity: 0, marginTop: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-5 border border-red-900/30 bg-red-950/20 flex gap-4 rounded items-start relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-red-600 shadow-[0_0_10px_red]"></div>
                    <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                    <div className="text-red-200/90 text-sm leading-relaxed whitespace-pre-wrap">
                      <span className="text-red-500 font-bold block mb-2 uppercase tracking-widest text-[10px]">Confidential Tactic</span>
                      {raid.gimmick.split(/(\[.*?\])/g).map((part, i) => {
                        if (!part.trim()) return null;
                        if (part.startsWith('[') && part.endsWith(']')) {
                          return (
                            <span 
                              key={i} 
                              className="block mt-4 mb-1.5 w-fit bg-red-950/50 text-red-400 font-bold px-2.5 py-1 rounded border border-red-900/50 text-xs tracking-widest uppercase shadow-sm"
                            >
                              {part}
                            </span>
                          );
                        }
                        return <span key={i} className="block mb-3 pl-1 text-zinc-300 leading-relaxed">{part.trim()}</span>;
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </motion.div>
  );
}
