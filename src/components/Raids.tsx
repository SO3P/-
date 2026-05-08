import { motion } from 'motion/react';
import { raids } from '../data';
import RaidCard from './RaidCard';

export default function Raids() {
  return (
    <section id="raids" className="py-24 md:py-32 relative bg-zinc-900 border-b border-zinc-950">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-20 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-20 flex flex-col items-center text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-6 uppercase tracking-wider"
          >
            특이점 <span className="text-red-500">레이드</span>
          </motion.h2>
          <div className="h-1 w-24 bg-red-500 rounded"></div>
          <p className="mt-6 text-zinc-500 max-w-2xl font-mono text-sm tracking-wide uppercase">
            Major Operations : The Singularity Breaches
          </p>
        </div>

        <div className="flex flex-col gap-12 max-w-5xl mx-auto">
          {raids.map((raid, index) => (
            <RaidCard key={raid.id} raid={raid} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
