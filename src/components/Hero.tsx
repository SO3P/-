import { motion } from 'motion/react';
import { Target } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden border-b border-zinc-800">
      {/* Background gradients and abstract shapes */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-96 bg-red-900/20 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-0 right-0 w-1/2 h-96 bg-zinc-800/30 blur-[100px] rounded-full" />
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 text-red-400 border border-red-500/20 mb-8 text-sm font-medium tracking-widest font-mono">
            <Target className="w-4 h-4" />
            CLASSIFIED DOCUMENT
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-zinc-100 mb-6 font-serif">
            <span className="block text-red-500 mb-2 drop-shadow-[0_0_15px_rgba(239,68,68,0.3)]">ARC</span>
            심연 대응 통제국
          </h1>
          
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-light text-zinc-400 tracking-tight mb-10 border-t border-zinc-800 pt-6 mt-2 max-w-2xl">
            <span className="font-semibold text-zinc-200">제0특무대</span> : 특이점 토벌전 예비 전력
          </h2>

          <p className="text-lg md:text-xl text-zinc-500 max-w-3xl leading-relaxed mb-12">
            지옥의 대의장 마르바스가 직접 선택한 6인의 기물. <br className="hidden md:block" />
            세상을 구원할 영웅인가, 영혼을 판 버러지인가.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <a href="#world" className="px-8 py-4 bg-zinc-100 text-zinc-950 font-semibold rounded hover:bg-zinc-300 transition-colors">
              세계관 문서 열람
            </a>
            <a href="#characters" className="px-8 py-4 bg-transparent border border-zinc-700 text-zinc-300 font-semibold rounded hover:bg-zinc-800 hover:text-white transition-colors">
              대원 프로필 확인
            </a>
          </div>
        </motion.div>
      </div>

      {/* Decorative vertical lines */}
      <div className="absolute top-0 bottom-0 left-[10%] w-px bg-gradient-to-b from-transparent via-zinc-800 to-transparent opacity-50 z-0 hidden md:block"></div>
      <div className="absolute top-0 bottom-0 right-[10%] w-px bg-gradient-to-b from-transparent via-zinc-800 to-transparent opacity-50 z-0 hidden md:block"></div>
    </section>
  );
}
