"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Info, Flag } from "lucide-react";
import InstructionsModal from "@/components/InstructionsModal";
import GameOverlay from "@/components/GameOverlay";
import GameSetup from "@/components/GameSetup";
import GameOver from "@/components/GameOver";
import { shuffleArray } from "@/utils/gameUtils";
import { GameProps } from "@/utils/gameUtils";

export default function HotPotatoEngine({ config }: GameProps) {
  const [showOverlay, setShowOverlay] = useState(true);
  const [setupPhase, setSetupPhase] = useState(true);
  const [entities, setEntities] = useState<any[]>([
    { id: "e1", name: "فريق 1", score: 0, isEliminated: false },
    { id: "e2", name: "فريق 2", score: 0, isEliminated: false }
  ]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [deck, setDeck] = useState<any[]>([]);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [activeEntityIndex, setActiveEntityIndex] = useState(0);
  
  const [customTimer, setCustomTimer] = useState(config.defaultTimerSeconds || 60);
  const [timeLeft, setTimeLeft] = useState(customTimer);
  const [isRoundActive, setIsRoundActive] = useState(false);
  const [roundOver, setRoundOver] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);
  const [isForceGameOver, setIsForceGameOver] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShowOverlay(false), 2000);
    return () => clearTimeout(t);
  }, []);

  const handleVibrate = () => {
    if (typeof window !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate(30);
    }
  };

  const handleExplosion = () => {
    setRoundOver(true);
    const updatedEntities = [...entities];
    updatedEntities[activeEntityIndex].isEliminated = true;
    setEntities(updatedEntities);
    if (typeof window !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate([100, 50, 100, 50, 200]);
    }
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRoundActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev: number) => prev - 1);
      }, 1000);
    } else if (isRoundActive && timeLeft <= 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsRoundActive(false);
      handleExplosion();
    }
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRoundActive, timeLeft]);

  const startGame = () => {
    if (entities.filter(e => e.name.trim() !== "").length < 2) return;
    setDeck(shuffleArray(config.cards));
    setCurrentCardIndex(0);
    setActiveEntityIndex(0);
    setSetupPhase(false);
    setTimeLeft(customTimer);
  };

  const startRound = () => {
    handleVibrate();
    setIsRoundActive(true);
    setRoundOver(false);
  };

  const passPhone = () => {
    if (!isRoundActive) return;
    handleVibrate();
    const updatedEntities = [...entities];
    let nextIndex = (activeEntityIndex + 1) % updatedEntities.length;
    let loopCount = 0;
    while (updatedEntities[nextIndex].isEliminated && loopCount < updatedEntities.length) {
      nextIndex = (nextIndex + 1) % updatedEntities.length;
      loopCount++;
    }
    setActiveEntityIndex(nextIndex);
    setCurrentCardIndex(prev => (prev + 1) % deck.length);
  };

  const nextRoundSetup = () => {
    handleVibrate();
    let nextIndex = (activeEntityIndex + 1) % entities.length;
    let loopCount = 0;
    while (entities[nextIndex].isEliminated && loopCount < entities.length) {
      nextIndex = (nextIndex + 1) % entities.length;
      loopCount++;
    }
    setActiveEntityIndex(nextIndex);
    setRoundOver(false);
    setTimeLeft(customTimer);
  };

  const restartGame = () => {
    setEntities(entities.map(e => ({ ...e, score: 0, isEliminated: false })));
    setDeck(shuffleArray(config.cards));
    setCurrentCardIndex(0);
    setActiveEntityIndex(0);
    setRoundOver(false);
    setTimeLeft(customTimer);
    setIsForceGameOver(false);
  };

  const activeTeamsCount = entities.filter(e => !e.isEliminated).length;
  const isGameOver = activeTeamsCount <= 1 || isForceGameOver;

  if (showOverlay) return <GameOverlay title={config.title} themeColor={config.themeColor} logo={config.logo} author={config.author} />;
  
  if (setupPhase) return (
    <GameSetup 
      config={config} 
      entities={entities} 
      setEntities={setEntities} 
      customTimer={customTimer} 
      setCustomTimer={setCustomTimer} 
      startGame={startGame} 
      timerLabel="زمن القنبلة (بالثواني)"
    />
  );
  
  if (isGameOver) return (
    <div className="flex flex-col min-h-screen bg-[#070a12] p-6 items-center justify-center">
      <GameOver entities={entities} themeColor={config.themeColor} restartGame={restartGame} winnerOnly />
    </div>
  );

  const activeEntity = entities[activeEntityIndex];
  const isLow = timeLeft <= 10 && timeLeft > 0;

  return (
    <div className="flex flex-col min-h-[100dvh] bg-[#070a12] text-slate-100 overflow-hidden relative">
      <header className="sticky top-0 z-20 flex items-center justify-between p-4 bg-slate-900/80 backdrop-blur-xl border-b border-white/10 shadow-lg">
        <button 
          onClick={() => setShowInstructions(true)} 
          className="flex items-center gap-2 px-4 py-2.5 bg-slate-800/80 hover:bg-slate-700 rounded-full text-slate-200 transition-all font-bold text-xs sm:text-sm border border-white/10 active:scale-95 cursor-pointer min-h-[44px]"
        >
          <Info className="w-4 h-4 text-brand-bronze" /> 
          <span>تعليمات اللعبة</span>
        </button>

        <div className="flex items-center gap-2">
          {!isGameOver && (
            <button
              onClick={() => setIsForceGameOver(true)}
              className="flex items-center gap-1.5 px-4 py-2.5 bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 border border-rose-800/50 rounded-full font-bold text-xs sm:text-sm active:scale-95 transition-all cursor-pointer min-h-[44px]"
            >
              <Flag className="w-3.5 h-3.5" />
              <span>إنهاء</span>
            </button>
          )}

          <Link 
            href="/play" 
            className="flex items-center gap-1.5 px-4 py-2.5 bg-slate-800/80 hover:bg-slate-700 rounded-full text-slate-200 transition-all font-bold text-xs sm:text-sm border border-white/10 active:scale-95 cursor-pointer min-h-[44px]"
          >
            <span>خروج</span>
            <ArrowRight className="w-4 h-4 rotate-180" />
          </Link>
        </div>
      </header>

      <div className={`w-full py-5 flex flex-col items-center justify-center border-b transition-colors duration-300 ${isLow ? 'bg-rose-950/60 border-rose-500/50 animate-pulse' : 'bg-slate-950/70 border-white/5'}`}>
        <div className={`text-6xl sm:text-7xl font-black font-mono tracking-widest ${isLow ? 'text-rose-400 drop-shadow-md' : 'text-white'}`}>
          {timeLeft.toString().padStart(2, '0')}
        </div>
        <div className="text-slate-400 text-xs font-bold mt-1 uppercase tracking-widest">الوقت المتبقي للقنبلة</div>
      </div>

      <main className="flex-1 flex flex-col items-center justify-center p-4 sm:p-6 gap-6 pb-12 w-full max-w-md mx-auto">
        {!isRoundActive && !roundOver ? (
          <div className="text-center bg-slate-900/80 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-white/10 w-full shadow-2xl relative overflow-hidden">
            <h2 className="text-xl font-bold text-slate-300 mb-2">الدور يبدأ عند فريق:</h2>
            <h3 className="text-4xl sm:text-5xl font-black mb-6 text-brand-bronze">{activeEntity?.name}</h3>
            <p className="text-slate-400 text-sm mb-8 leading-relaxed font-bold">
              هل أنتم مستعدون؟ الكلمة ستظهر والعداد سيبدأ! بمجرد أن يحزر زميلك الكلمة، اضغط زر (مرر الموبايل) وأعطه للفريق التالي بسرعة!
            </p>
            <button 
              onClick={startRound} 
              className="w-full py-4.5 bg-brand-maroon hover:bg-brand-maroon-hover text-brand-cream border border-brand-bronze/40 font-black text-xl rounded-2xl shadow-xl active:scale-[0.98] transition-all cursor-pointer min-h-[52px]"
            >
              ابدأ الجولة! 💣
            </button>
          </div>
        ) : roundOver ? (
          <div className="text-center bg-slate-900/80 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-rose-500/40 w-full shadow-2xl">
            <div className="text-7xl mb-4 animate-bounce">💥</div>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">انفجرت القنبلة!</h2>
            <p className="text-rose-400 text-lg font-bold mb-8">
              تم إقصاء فريق <strong className="text-white text-2xl block mt-1">{activeEntity?.name}</strong>
            </p>
            <button 
              onClick={nextRoundSetup} 
              className="w-full py-4.5 rounded-2xl font-black text-lg text-brand-cream bg-brand-maroon hover:bg-brand-maroon-hover border border-brand-bronze/40 transition-all active:scale-[0.98] shadow-xl cursor-pointer min-h-[52px]"
            >
              الجولة التالية ({activeTeamsCount} فرق متبقية)
            </button>
          </div>
        ) : (
          <>
            <div className="text-center">
              <span className="text-slate-400 font-bold text-xs mb-1 block uppercase tracking-widest">الدور والموبايل عند</span>
              <h2 className="text-3xl sm:text-4xl font-black text-white drop-shadow-md" style={{ color: config.themeColor || "#c98a68" }}>
                {activeEntity?.name}
              </h2>
            </div>
            
            <div className="w-full bg-slate-900/80 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 min-h-[260px] flex items-center justify-center text-center shadow-2xl relative">
               <p className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight z-10">
                {typeof deck[currentCardIndex] === 'string' ? deck[currentCardIndex] : (deck[currentCardIndex]?.question || '')}
               </p>
            </div>

            <button 
              onClick={passPhone} 
              className="w-full py-5 bg-brand-maroon hover:bg-brand-maroon-hover text-brand-cream border border-brand-bronze/40 font-black text-2xl rounded-2xl transition-all shadow-xl active:scale-[0.97] cursor-pointer min-h-[60px]"
            >
              إجابة صحيحة - مرر الموبايل! ➡️
            </button>
          </>
        )}
      </main>
      <InstructionsModal isOpen={showInstructions} onClose={() => setShowInstructions(false)} instructions={config.instructions} themeColor={config.themeColor} />
    </div>
  );
}
