import { motion } from 'motion/react';
import { ShieldAlert, Skull } from 'lucide-react';
import type { CharacterItem } from '../data';

interface Props {
  character: CharacterItem;
  index: number;
  onClick: () => void;
  key?: string | number;
}

export default function CharacterCard({ character, index, onClick }: Props) {
  const isDead = character.id === 'havoc';
  const isCustom = character.id === 'custom_pawn';
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      onClick={onClick}
      className={`group relative rounded-xl overflow-hidden border ${isDead ? 'border-zinc-800 opacity-80' : 'border-zinc-700/50'} bg-zinc-900 shadow-xl flex flex-col aspect-[3/4] cursor-pointer hover:border-red-500/50 hover:shadow-red-900/20 transition-all duration-300`}
    >
      {/* Background Image full card */}
      <img 
        src={character.image} 
        alt={character.name} 
        className={`absolute inset-0 w-full h-full object-cover z-0 group-hover:scale-105 transition-transform duration-700 ${isDead ? 'grayscale opacity-50' : 'opacity-80 group-hover:opacity-100'}`} 
      />
      
      {/* Top Header overlay */}
      <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-center z-10 bg-gradient-to-b from-black/80 to-transparent">
        <ShieldAlert className="text-red-500/80 w-5 h-5 group-hover:text-red-500 transition-colors" />
        <div className="text-[9px] text-zinc-300 font-mono tracking-[0.2em]">{isCustom ? 'NEW RECRUIT' : 'ARC ID'}</div>
      </div>

      {isDead && (
        <div className="absolute inset-0 z-10 bg-black/40 flex items-center justify-center pointer-events-none">
          <span className="text-red-500 font-black text-3xl tracking-widest rotate-[-15deg] border-4 border-red-500 px-3 py-1 bg-black/50">M.I.A</span>
        </div>
      )}

      {/* Bottom info overlay */}
      <div className="absolute bottom-0 left-0 w-full z-10 bg-gradient-to-t from-black via-black/80 to-transparent p-5 pt-20 flex flex-col justify-end">
        
        <div className="mb-2 flex items-center gap-3 w-full border-b border-zinc-700/50 pb-3">
          <span className="text-3xl leading-none text-zinc-300 drop-shadow-md" style={{ fontFamily: 'Arial, sans-serif' }}>
            {character.piece}
          </span>
          <span className={`text-xs font-bold tracking-widest ${isDead ? 'text-zinc-500' : 'text-red-400'} uppercase drop-shadow`}>
            {character.role}
          </span>
        </div>
        
        <h3 className="text-xl font-black text-white drop-shadow-md">{character.name}</h3>
      </div>
    </motion.div>
  );
}

