import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { characters } from '../data';
import type { CharacterItem } from '../data';
import CharacterCard from './CharacterCard';
import ProfileModal from './ProfileModal';

const defaultCustomPawn: CharacterItem = {
  id: 'custom_pawn',
  name: '???',
  role: '신임 폰 (New Pawn)',
  piece: '♙',
  image: "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='800' viewBox='0 0 800 800'%3E%3Crect fill='%2318181b' width='800' height='800'/%3E%3Cpath fill='%233f3f46' d='M400 200c-55.23 0-100 44.77-100 100s44.77 100 100 100 100-44.77 100-100-44.77-100-100-100zm0 250c-100 0-300 50-300 150v100h600V600c0-100-200-150-300-150z'/%3E%3C/svg%3E",
  color: 'from-blue-600 to-blue-900',
  appearance: '외형을 자유롭게 묘사해주세요.',
  personality: '성격을 자유롭게 묘사해주세요.',
  traits: ['신규 편입', '알 수 없음'],
  details: '아, 체스판에 새롭게 발탁되신 폰(Pawn)이시군요. 아직 당신의 진정한 가치가 무엇인지, 제 앞에서 어떤 본성을 드러낼지는 저조차 가늠하기 쉽지 않군요. 그저 이 불확실성이야말로 빈 장기말이 주는 가장 큰 즐거움 아니겠습니까? 당신이 찬란하게 빛나는 변수가 될지, 아니면 허무하게 버려질 패일지는… 앞으로의 무대에서 직접 증명해 주시길 기대하겠습니다.',
  stats: { str: 50, core: 50, agi: 50, men: 50, int: 50 },
  trigger: '당신의 트리거를 입력해주세요.',
  ability: '당신의 능력을 입력해주세요.'
};

export default function Characters() {
  const [selectedCharId, setSelectedCharId] = useState<string | null>(null);
  const [customPawn, setCustomPawn] = useState<CharacterItem>(() => {
    const saved = localStorage.getItem('arc_custom_pawn');
    if (saved) {
      try { 
        const parsed = JSON.parse(saved); 
        if (parsed.name === '이름을 입력하세요') {
          return defaultCustomPawn;
        }
        return parsed; 
      } catch (e) {}
    }
    return defaultCustomPawn;
  });

  useEffect(() => {
    localStorage.setItem('arc_custom_pawn', JSON.stringify(customPawn));
  }, [customPawn]);

  const allCharacters = [...characters, customPawn];
  const selectedChar = allCharacters.find(c => c.id === selectedCharId) || null;

  return (
    <section id="characters" className="py-24 md:py-32 relative bg-zinc-950">
      {/* Background element */}
      <div className="absolute top-40 left-0 w-full h-px bg-zinc-900 z-0"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-20 flex flex-col items-center md:items-start text-center md:text-left">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-6 uppercase tracking-wider"
          >
            기물 <span className="text-red-500">목록</span>
          </motion.h2>
          <div className="h-1 w-24 bg-red-500 rounded"></div>
          <p className="mt-6 text-zinc-500 max-w-2xl font-mono text-sm tracking-wide uppercase">
            Sector 0 : The Pieces of Marbas & New Recruit
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {allCharacters.map((char, index) => (
            <CharacterCard 
              key={char.id} 
              character={char} 
              index={index} 
              onClick={() => setSelectedCharId(char.id)} 
            />
          ))}
        </div>
      </div>

      <ProfileModal 
        character={selectedChar} 
        onClose={() => setSelectedCharId(null)} 
        onUpdate={setCustomPawn}
      />
    </section>
  );
}
