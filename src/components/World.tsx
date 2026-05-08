import { motion } from 'motion/react';
import { worldviewSections, arcDetails } from '../data';
import { Shield } from 'lucide-react';

export default function World() {
  return (
    <section id="world" className="py-24 md:py-32 bg-zinc-950 relative border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="mb-20 text-center md:text-left">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            기록된 <span className="text-red-500">세계</span>
          </motion.h2>
          <div className="h-1 w-24 bg-red-500 rounded mx-auto md:mx-0"></div>
        </div>

        {/* ARC Detail Component */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8 lg:p-12 mb-16 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-12 opacity-5 scale-150 group-hover:scale-[1.6] group-hover:opacity-10 transition-all duration-700 pointer-events-none">
            <Shield className="w-64 h-64 text-red-500" />
          </div>
          <div className="relative z-10 max-w-4xl">
            <h3 className="text-3xl font-bold text-white mb-4 flex items-center gap-3">
              <Shield className="text-red-500 w-8 h-8" />
              {arcDetails.title}
            </h3>
            <p className="text-zinc-400 text-lg leading-relaxed mb-6">
              {arcDetails.description}
            </p>
            <div className="grid md:grid-cols-2 gap-8 mt-10">
              <div className="bg-zinc-950/50 p-6 rounded-lg border border-zinc-900/80">
                <h4 className="text-zinc-100 font-semibold mb-2">본부 위치</h4>
                <p className="text-zinc-500">{arcDetails.location}</p>
              </div>
              <div className="bg-red-950/20 p-6 rounded-lg border border-red-900/30">
                <h4 className="text-red-400 font-semibold mb-2">제0특무대</h4>
                <p className="text-zinc-500">{arcDetails.squad0}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* World Mechanics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {worldviewSections.map((section, idx) => {
            const Icon = section.icon;
            return (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-6 hover:bg-zinc-800/60 transition-colors shadow-xl"
              >
                <div className="w-12 h-12 bg-zinc-800 rounded-lg flex items-center justify-center mb-6 text-zinc-300">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-zinc-100 mb-4">{section.title}</h3>
                <div className="text-zinc-400 leading-relaxed text-sm whitespace-pre-wrap">
                  {/* Parsing bold markers for quick inline styling */}
                  {section.content.split('**').map((part, i) => 
                    i % 2 === 1 ? <span key={i} className="text-zinc-200 font-semibold">{part}</span> : part
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  );
}
