import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import type { CharacterItem } from '../data';
import { X, ShieldAlert, Crosshair, Zap, Brain, Activity, User, Info, AlertTriangle, Edit2, Save, Image as ImageIcon } from 'lucide-react';

interface ProfileModalProps {
  character: CharacterItem | null;
  onClose: () => void;
  onUpdate?: (char: CharacterItem) => void;
}

export default function ProfileModal({ character, onClose, onUpdate }: ProfileModalProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedChar, setEditedChar] = useState<CharacterItem | null>(null);

  useEffect(() => {
    if (character) {
      setEditedChar(character);
      setIsEditing(false);
    }
  }, [character]);

  if (!character || !editedChar) return null;

  const handleSave = () => {
    if (onUpdate && editedChar) {
      onUpdate(editedChar);
    }
    setIsEditing(false);
  };

  const isDead = editedChar.id === 'havoc';
  const isCustom = editedChar.id === 'custom_pawn';

  const updateField = (field: keyof CharacterItem, value: any) => {
    setEditedChar(prev => prev ? { ...prev, [field]: value } : null);
  };

  const updateStat = (stat: keyof NonNullable<CharacterItem['stats']>, value: number) => {
    setEditedChar(prev => {
      if (!prev || !prev.stats) return prev;
      return {
        ...prev,
        stats: { ...prev.stats, [stat]: Math.max(0, Math.min(100, value)) }
      };
    });
  };

  const StatBar = ({ label, statKey, value, color }: { label: string, statKey: keyof NonNullable<CharacterItem['stats']>, value: number, color: string }) => (
    <div className="mb-3">
      <div className="flex justify-between text-xs mb-1">
        <span className="text-zinc-400 font-medium">{label}</span>
        {isEditing ? (
          <input 
            type="number" min="0" max="100" 
            value={value} 
            onChange={(e) => updateStat(statKey, parseInt(e.target.value) || 0)}
            className="bg-zinc-800 text-zinc-200 font-mono w-14 text-right rounded px-1 text-xs border border-zinc-700"
          />
        ) : (
          <span className="text-zinc-200 font-mono">{value}/100</span>
        )}
      </div>
      {!isEditing && (
        <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${value}%` }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className={`h-full ${color} rounded-full relative`}
          >
            <div className="absolute inset-0 bg-white/20 w-full" style={{ maskImage: 'linear-gradient(45deg, transparent 25%, black 25%, black 50%, transparent 50%, transparent 75%, black 75%, black 100%)', maskSize: '1rem 1rem' }}></div>
          </motion.div>
        </div>
      )}
    </div>
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-5xl bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
        >
          {/* Action Buttons */}
          <div className="absolute top-4 right-4 z-50 flex gap-2">
            {isCustom && !isEditing && (
              <button 
                onClick={() => setIsEditing(true)}
                className="p-2 bg-zinc-800 text-zinc-300 rounded-full hover:bg-zinc-700 hover:text-white transition-colors flex items-center gap-2 px-4 shadow-lg"
              >
                <Edit2 className="w-4 h-4" /> <span className="text-xs font-semibold uppercase tracking-wider hidden sm:inline">Edit Form</span>
              </button>
            )}
            {isCustom && isEditing && (
              <button 
                onClick={handleSave}
                className="p-2 bg-red-600 text-white rounded-full hover:bg-red-500 transition-colors flex items-center gap-2 px-4 shadow-lg"
              >
                <Save className="w-4 h-4" /> <span className="text-xs font-semibold uppercase tracking-wider hidden sm:inline">Save</span>
              </button>
            )}
            <button 
              onClick={onClose}
              className="p-2 bg-black/50 text-white rounded-full hover:bg-red-500 hover:text-white transition-colors shadow-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Left Side: ID Card Front */}
          <div className="md:w-1/3 flex flex-col relative shrink-0 custom-scrollbar overflow-y-auto">
            <div className={`absolute inset-0 bg-gradient-to-b ${editedChar.color} opacity-20 pointer-events-none`}></div>
            
            <div className="p-6 pb-0 flex-1 flex flex-col items-center justify-center relative z-10 text-center border-b border-zinc-900 md:border-b-0 md:border-r min-h-[400px]">
              <div className="w-full flex justify-between items-center mb-6">
                <ShieldAlert className="text-red-500/50 w-8 h-8" />
                <div className="text-[10px] text-zinc-500 font-mono tracking-[0.2em]">{isCustom ? 'NEW RECRUIT PROFILER' : 'ARC SECURITY'}</div>
              </div>

              <div className={`w-40 h-40 md:w-48 md:h-48 rounded-full mb-6 overflow-hidden border-4 ${isDead ? 'border-zinc-800' : 'border-zinc-700'} relative shrink-0 ${isEditing ? 'cursor-pointer hover:border-red-500/50 group/img transition-colors' : ''}`}>
                <img src={editedChar.image} alt={editedChar.name} className={`w-full h-full object-cover ${isDead ? 'grayscale opacity-70' : ''}`} />
                {isDead && (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <span className="text-red-500 font-black text-2xl tracking-widest rotate-[-15deg] border-2 border-red-500 px-2 py-1">M.I.A</span>
                  </div>
                )}
                {isEditing && (
                  <label className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity cursor-pointer">
                    <ImageIcon className="w-8 h-8 text-white mb-2" />
                    <span className="text-xs text-white uppercase tracking-widest font-bold">클릭하여 업로드</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = (event) => {
                            if (event.target?.result) {
                              updateField('image', event.target.result as string);
                            }
                          };
                          reader.readAsDataURL(file);
                        }
                      }} 
                    />
                  </label>
                )}
              </div>

              {isEditing && (
                <div className="w-full mb-4 text-center">
                  <p className="text-[10px] text-zinc-500 uppercase tracking-widest animate-pulse">※ 위의 프로필 사진을 클릭하여 이미지를 업로드하세요</p>
                </div>
              )}
              
              <div className="mb-2 w-full">
                <span className="text-4xl leading-none text-zinc-600 block mb-2" style={{ fontFamily: 'Arial, sans-serif' }}>
                  {editedChar.piece}
                </span>
                <span className={`text-xs font-bold tracking-widest ${isDead ? 'text-zinc-600' : 'text-red-500'} uppercase block mb-1`}>
                  {editedChar.role}
                </span>
              </div>
              
              {isEditing ? (
                <input 
                  type="text" 
                  value={editedChar.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  className="text-2xl font-black text-white mb-2 bg-zinc-900 border border-zinc-700 rounded px-2 py-1 text-center w-full focus:outline-none focus:border-red-500"
                  placeholder="이름"
                />
              ) : (
                <h2 className="text-3xl font-black text-white mb-2">{editedChar.name}</h2>
              )}
              <div className="text-zinc-500 text-xs font-mono tracking-wider">ID: ARC-0-{editedChar.id.toUpperCase()}</div>

              {/* Barcode graphic */}
              <div className="mt-8 mb-4 w-full opacity-30 flex justify-center shrink-0">
                <div className="h-8 w-4/5 bg-[repeating-linear-gradient(90deg,#fff,#fff_2px,transparent_2px,transparent_6px,#fff_6px,#fff_10px,transparent_10px,transparent_12px,#fff_12px,#fff_14px,transparent_14px,transparent_20px)]"></div>
              </div>
            </div>
          </div>

          {/* Right Side: Profile Details */}
          <div className="md:w-2/3 bg-zinc-950 p-6 md:p-8 overflow-y-auto relative custom-scrollbar">
            {/* Watermark */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-9xl text-zinc-900/30 opacity-20 pointer-events-none select-none font-black rotate-[-10deg] whitespace-nowrap">
              {editedChar.piece}
            </div>

            <div className="relative z-10 pt-8 md:pt-0">
              <div className="flex items-center gap-3 border-b border-zinc-800 pb-4 mb-6">
                <Info className="text-red-500 w-5 h-5" />
                <h3 className="text-xl font-bold text-white tracking-widest uppercase">Personnel File</h3>
              </div>

              {/* Stats Section */}
              {editedChar.stats && (
                <div className="bg-zinc-900/50 rounded-lg p-5 border border-zinc-800 mb-6">
                  <h4 className="text-xs font-mono text-zinc-500 mb-4 flex items-center gap-2 uppercase tracking-widest">
                    <Activity className="w-4 h-4 text-emerald-500" />
                    Combat Metrics
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
                    <StatBar label="근력 (STR)" statKey="str" value={editedChar.stats.str} color="bg-red-500" />
                    <StatBar label="코어 (CORE)" statKey="core" value={editedChar.stats.core} color="bg-purple-500" />
                    <StatBar label="민첩 (AGI)" statKey="agi" value={editedChar.stats.agi} color="bg-yellow-500" />
                    <StatBar label="정신 (MEN)" statKey="men" value={editedChar.stats.men} color="bg-blue-500" />
                    <StatBar label="지능 (INT)" statKey="int" value={editedChar.stats.int} color="bg-emerald-500" />
                  </div>
                </div>
              )}

              {/* Text Information */}
              <div className="space-y-6 text-sm">
                
                {/* Traits tags */}
                <div>
                  <h4 className="text-xs font-mono text-zinc-500 mb-2 uppercase tracking-widest">Characteristics</h4>
                  {isEditing ? (
                    <input 
                      type="text" 
                      value={editedChar.traits.join(', ')}
                      onChange={(e) => updateField('traits', e.target.value.split(',').map(s => s.trim()).filter(Boolean))}
                      className="w-full bg-zinc-900 border border-zinc-700 rounded px-3 py-2 text-zinc-300 focus:outline-none focus:border-red-500"
                      placeholder="특성1, 특성2, 특성3"
                    />
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {editedChar.traits.map(t => (
                        <span key={t} className="px-2 py-1 bg-zinc-800/80 text-zinc-300 text-xs rounded-sm border border-zinc-700/50 font-medium">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-zinc-900/30 p-4 rounded border border-zinc-800/50">
                    <h4 className="text-xs font-mono text-zinc-500 mb-2 flex items-center gap-2 uppercase">
                      <User className="w-3 h-3" /> 외형 (Appearance)
                    </h4>
                    {isEditing ? (
                      <textarea 
                        value={editedChar.appearance}
                        onChange={(e) => updateField('appearance', e.target.value)}
                        className="w-full h-24 bg-black/50 border border-zinc-700 rounded px-3 py-2 text-zinc-300 focus:outline-none focus:border-red-500 resize-none"
                      />
                    ) : (
                      <p className="text-zinc-300 leading-relaxed whitespace-pre-wrap">{editedChar.appearance}</p>
                    )}
                  </div>
                  
                  <div className="bg-zinc-900/30 p-4 rounded border border-zinc-800/50">
                    <h4 className="text-xs font-mono text-zinc-500 mb-2 flex items-center gap-2 uppercase">
                      <Brain className="w-3 h-3" /> 성격 (Personality)
                    </h4>
                    {isEditing ? (
                      <textarea 
                        value={editedChar.personality}
                        onChange={(e) => updateField('personality', e.target.value)}
                        className="w-full h-24 bg-black/50 border border-zinc-700 rounded px-3 py-2 text-zinc-300 focus:outline-none focus:border-red-500 resize-none"
                      />
                    ) : (
                      <p className="text-zinc-300 leading-relaxed whitespace-pre-wrap">{editedChar.personality}</p>
                    )}
                  </div>
                </div>

                <div className="bg-zinc-900/80 p-5 rounded-lg border border-red-900/20 shadow-[inset_0_0_20px_rgba(239,68,68,0.05)] relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-red-500/50"></div>
                  <h4 className="text-xs font-mono text-zinc-400 mb-4 flex items-center gap-2 uppercase tracking-widest">
                    <Zap className="w-4 h-4 text-red-400" />
                    Core Trigger & Ability
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <span className="block text-zinc-500 text-[10px] uppercase mb-1">Trigger Condition</span>
                      {isEditing ? (
                        <input 
                          type="text" 
                          value={editedChar.trigger}
                          onChange={(e) => updateField('trigger', e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-700 rounded px-2 py-1 text-red-400 focus:outline-none focus:border-red-500"
                        />
                      ) : (
                        <span className="text-red-300 font-bold bg-red-950/40 px-2 py-1 rounded inline-block border border-red-900/50">
                          {editedChar.trigger}
                        </span>
                      )}
                    </div>
                    <div>
                      <span className="block text-zinc-500 text-[10px] uppercase mb-1">Manifested Ability</span>
                      {isEditing ? (
                         <input 
                          type="text" 
                          value={editedChar.ability}
                          onChange={(e) => updateField('ability', e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-700 rounded px-2 py-1 text-zinc-200 focus:outline-none focus:border-red-500"
                        />
                      ) : (
                        <span className="text-zinc-200 font-bold">{editedChar.ability}</span>
                      )}
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-mono text-zinc-500 mb-2 flex items-center gap-2 uppercase">
                    <AlertTriangle className="w-3 h-3 text-red-500" /> 마르바스의 평가 (Evaluation)
                  </h4>
                  <div className="bg-zinc-900/30 p-5 rounded border border-zinc-800/50 text-zinc-400 leading-relaxed whitespace-pre-wrap relative italic">
                    <div className="absolute top-2 left-2 text-2xl text-zinc-700 opacity-30 font-serif">"</div>
                    <div className="absolute bottom-2 right-2 text-2xl text-zinc-700 opacity-30 font-serif rotate-180">"</div>
                    {isEditing ? (
                      <textarea 
                        value={editedChar.details}
                        onChange={(e) => updateField('details', e.target.value)}
                        className="w-full h-32 bg-black/50 border border-zinc-700 rounded px-3 py-2 text-zinc-300 focus:outline-none focus:border-red-500 resize-none not-italic"
                      />
                    ) : (
                      <span className="relative z-10 px-4 block">{editedChar.details}</span>
                    )}
                  </div>
                </div>

              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
