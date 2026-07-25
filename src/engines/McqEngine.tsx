"use client";

import { useState } from "react";
import Timer from "@/components/Timer";
import { GameProps } from "@/utils/gameUtils";
import { useGameEngine } from "@/hooks/useGameEngine";
import BaseEngineLayout from "@/components/BaseEngineLayout";

const normalizeText = (text: string) => {
  if (!text) return "";
  return text.trim().toLowerCase().replace(/\s+/g, ' ');
};

const isCorrectOption = (option: string, answer: string) => {
  if (!option || !answer) return false;
  const normOpt = normalizeText(option);
  const normAns = normalizeText(answer);
  if (normOpt === normAns) return true;

  const strippedOpt = normOpt.replace(/^[a-d1-4][\.\)-]\s*/i, '');
  const strippedAns = normAns.replace(/^[a-d1-4][\.\)-]\s*/i, '');
  return strippedOpt === strippedAns || normOpt.includes(normAns) || normAns.includes(normOpt);
};

export default function McqEngine({ config }: GameProps) {
  const engineState = useGameEngine(config);
  const [showAnswer, setShowAnswer] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [prevCardIndex, setPrevCardIndex] = useState(0);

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

  if (currentCardIndex !== prevCardIndex) {
    setPrevCardIndex(currentCardIndex);
    setShowAnswer(false);
    setSelectedOption(null);
  }

  const handleVibrate = () => {
    if (typeof window !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate(20);
    }
  };

  const currentCard = deck[currentCardIndex];
  const cardQuestion = typeof currentCard === 'string' ? currentCard : (currentCard?.question || '');
  const cardAnswer = typeof currentCard === 'object' ? (currentCard?.answer || '') : '';
  const cardOptions: string[] | null = (typeof currentCard === 'object' && Array.isArray(currentCard?.options) && currentCard.options.length > 0)
    ? currentCard.options
    : null;

  const isRevealed = showAnswer || selectedOption !== null;

  const handleSelectOption = (opt: string) => {
    if (isRevealed) return;
    handleVibrate();
    setSelectedOption(opt);
    setShowAnswer(true);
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
        className="w-full bg-slate-900/80 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-6 sm:p-8 min-h-[300px] flex flex-col items-center justify-center text-center shadow-2xl relative overflow-hidden group hover:border-white/20 transition-all duration-300"
      >
        <div 
          className="absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl opacity-20 group-hover:opacity-35 transition-opacity duration-700 pointer-events-none"
          style={{ backgroundColor: config.themeColor || "#801c27" }}
        />

        <div className="z-10 flex flex-col items-center gap-6 w-full">
          <p className="text-xl sm:text-2xl md:text-3xl font-bold text-white leading-relaxed">
            {cardQuestion}
          </p>

          {cardOptions ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mt-2">
              {cardOptions.map((opt: string, i: number) => {
                const isCorrect = isCorrectOption(opt, cardAnswer);
                const isSelected = selectedOption === opt;

                let optionClasses = "bg-slate-950/70 border-white/10 text-slate-200 hover:bg-slate-800 hover:border-white/25 cursor-pointer active:scale-[0.98]";
                let statusIcon = null;

                if (isRevealed) {
                  if (isCorrect) {
                    optionClasses = "bg-emerald-950/90 border-2 border-emerald-500 text-emerald-100 shadow-xl shadow-emerald-950/50 ring-2 ring-emerald-500/30 scale-[1.02]";
                    statusIcon = (
                      <span className="w-7 h-7 rounded-full bg-emerald-500 text-slate-950 font-black flex items-center justify-center text-sm shrink-0 shadow-md">
                        ✓
                      </span>
                    );
                  } else if (isSelected) {
                    optionClasses = "bg-rose-950/90 border-2 border-rose-500 text-rose-100 shadow-xl shadow-rose-950/50 ring-2 ring-rose-500/30";
                    statusIcon = (
                      <span className="w-7 h-7 rounded-full bg-rose-500 text-white font-black flex items-center justify-center text-sm shrink-0 shadow-md">
                        ✕
                      </span>
                    );
                  } else {
                    optionClasses = "bg-slate-950/30 border-white/5 text-slate-600 opacity-40";
                  }
                }

                return (
                  <button
                    key={i}
                    disabled={isRevealed}
                    onClick={() => handleSelectOption(opt)}
                    className={`w-full p-4.5 rounded-2xl border text-lg sm:text-xl font-bold shadow-md transition-all duration-300 flex items-center justify-between gap-3 text-right min-h-[52px] ${optionClasses}`}
                  >
                    <span className="flex-1 text-center">{opt}</span>
                    {statusIcon}
                  </button>
                );
              })}
            </div>
          ) : (
            showAnswer && (
              <p className="text-2xl sm:text-3xl font-black text-brand-bronze leading-tight mt-3">
                {cardAnswer}
              </p>
            )
          )}

          {isRevealed && cardOptions && (
            <div className="mt-2 w-full py-3 px-4 rounded-2xl font-bold text-base sm:text-lg flex items-center justify-center gap-2 animate-in fade-in zoom-in duration-300">
              {selectedOption !== null ? (
                isCorrectOption(selectedOption, cardAnswer) ? (
                  <span className="text-emerald-400 bg-emerald-950/80 border border-emerald-500/50 px-5 py-2 rounded-xl shadow-md">
                    ✨ إجابة صحيحة!
                  </span>
                ) : (
                  <span className="text-rose-400 bg-rose-950/80 border border-rose-500/50 px-5 py-2 rounded-xl shadow-md">
                    ❌ إجابة خاطئة!
                  </span>
                )
              ) : (
                <span className="text-brand-bronze bg-slate-950/80 border border-brand-bronze/40 px-5 py-2 rounded-xl shadow-md">
                  💡 الإجابة الصحيحة: {cardAnswer}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
      
      {!isRevealed && (
        <button 
          onClick={() => { handleVibrate(); setShowAnswer(true); }} 
          className="w-full max-w-sm py-3.5 rounded-2xl bg-brand-maroon hover:bg-brand-maroon-hover text-brand-cream border border-brand-bronze/40 font-black text-lg shadow-xl active:scale-95 transition-all cursor-pointer min-h-[48px]"
        >
          كشف الإجابة
        </button>
      )}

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
