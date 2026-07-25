"use client";

import Timer from "@/components/Timer";
import { GameProps } from "@/utils/gameUtils";
import { useGameEngine } from "@/hooks/useGameEngine";
import BaseEngineLayout from "@/components/BaseEngineLayout";

export default function TabooEngine({ config }: GameProps) {
  const engineState = useGameEngine(config);

  const {
    entities,
    deck,
    currentCardIndex,
    activeEntity,
    customTimer,
    turnStrategy,
    handleScore,
    handleOpenScore,
    skipCard,
    passTurn,
    eliminateActive
  } = engineState;

  const handleVibrate = () => {
    if (typeof window !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate(20);
    }
  };

  return (
    <BaseEngineLayout config={config} engineState={engineState}>
      <div className="text-center">
        {turnStrategy === "open" ? (
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-2" style={{ color: config.themeColor }}>
            سؤال مفتوح للجميع
          </h2>
        ) : (
          <>
            <span className="text-slate-400 font-bold text-xs uppercase tracking-widest block mb-1">الدور على</span>
            <h2 className="text-3xl sm:text-4xl font-black text-white drop-shadow-md" style={{ color: config.themeColor || "#c98a68" }}>
              {activeEntity?.name}
            </h2>
          </>
        )}
      </div>

      <div 
        className="w-full bg-slate-900/80 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 sm:p-10 min-h-[300px] flex items-center justify-center text-center shadow-2xl relative overflow-hidden group hover:border-white/20 transition-all duration-300"
      >
        <div 
          className="absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl opacity-20 group-hover:opacity-35 transition-opacity duration-700 pointer-events-none"
          style={{ backgroundColor: config.themeColor || "#801c27" }}
        />
        <div className="z-10 flex flex-col gap-6 w-full text-center">
          <p className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight tracking-tight">
            {typeof deck[currentCardIndex] === 'string' ? deck[currentCardIndex] : (deck[currentCardIndex]?.word || '')}
          </p>
          
          {typeof deck[currentCardIndex] === 'object' && deck[currentCardIndex]?.forbidden && (
            <div className="mt-2 pt-5 border-t border-white/10 w-full flex flex-col items-center gap-3">
              <span className="text-[11px] font-black text-rose-400 uppercase tracking-widest bg-rose-950/40 px-3.5 py-1 rounded-full border border-rose-800/40">
                كلمات ممنوعة
              </span>
              <div className="flex flex-col gap-2 w-full max-w-[88%]">
                {deck[currentCardIndex].forbidden.split(',').map((w: string, i: number) => (
                  <div key={i} className="text-lg sm:text-xl font-bold text-rose-200 bg-rose-950/20 py-2.5 px-4 rounded-2xl border border-rose-900/30 shadow-inner">
                    {w.trim()}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {config.hasTimer && (
        <Timer defaultSeconds={customTimer} themeColor={config.themeColor} />
      )}

      {turnStrategy === "open" ? (
        <div className="w-full flex flex-col gap-3 mt-auto">
          <p className="text-slate-400 text-xs font-bold text-center">اختر من أجاب بشكل صحيح:</p>
          <div className="grid grid-cols-2 gap-3">
            {entities.map((ent, idx) => !ent.isEliminated && (
              <button
                key={ent.id}
                onClick={() => { handleVibrate(); handleOpenScore(idx); }}
                className="py-3.5 px-4 rounded-2xl bg-brand-maroon hover:bg-brand-maroon-hover text-brand-cream border border-brand-bronze/30 font-bold text-base shadow-lg active:scale-95 transition-all cursor-pointer min-h-[48px]"
              >
                {ent.name} (+1)
              </button>
            ))}
          </div>
          <button
            onClick={() => { handleVibrate(); skipCard(); }}
            className="w-full py-3.5 rounded-2xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 font-bold text-base active:scale-95 transition-all cursor-pointer min-h-[48px] border border-white/5"
          >
            لا أحد (تخطي السؤال)
          </button>
        </div>
      ) : (
        <div className="w-full flex flex-col gap-3 mt-auto">
          <div className="w-full flex gap-3">
            <button 
              onClick={() => { handleVibrate(); handleScore(0); }} 
              className="flex-1 py-4 rounded-2xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 hover:text-white font-black text-xl sm:text-2xl active:scale-95 transition-all cursor-pointer min-h-[52px] border border-white/10 shadow-md"
            >
              غلط / 0
            </button>
            <button 
              onClick={() => { handleVibrate(); handleScore(1); }} 
              className="flex-1 py-4 rounded-2xl bg-brand-maroon hover:bg-brand-maroon-hover text-brand-cream border border-brand-bronze/40 font-black text-xl sm:text-2xl active:scale-95 transition-all shadow-xl cursor-pointer min-h-[52px]"
            >
              كسب / +1
            </button>
          </div>
          
          {config.allowPass && (
            <button 
              onClick={() => { handleVibrate(); passTurn(); }} 
              className="w-full py-3.5 rounded-2xl bg-slate-900/90 border border-white/10 hover:bg-slate-800 text-slate-300 font-bold text-base active:scale-95 transition-all cursor-pointer min-h-[48px]"
            >
              مرر السؤال للي بعده ➡️
            </button>
          )}
        </div>
      )}

      {config.allowElimination && turnStrategy !== "open" && (
        <button 
          onClick={() => { handleVibrate(); eliminateActive(); }} 
          className="w-full py-3.5 rounded-2xl bg-slate-950 text-rose-400 hover:bg-rose-950/60 hover:text-white font-bold text-base border border-rose-800/40 transition-all active:scale-95 cursor-pointer min-h-[48px]"
        >
          خروج من اللعبة (إقصاء)
        </button>
      )}
    </BaseEngineLayout>
  );
}
