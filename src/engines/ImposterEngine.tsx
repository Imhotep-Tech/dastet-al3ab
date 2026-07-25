"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Info, Eye, EyeOff } from "lucide-react";
import InstructionsModal from "@/components/InstructionsModal";
import Timer from "@/components/Timer";
import GameOverlay from "@/components/GameOverlay";
import GameSetup from "@/components/GameSetup";
import { GameProps } from "@/utils/gameUtils";

export default function ImposterEngine({ config }: GameProps) {
  const [showOverlay, setShowOverlay] = useState(true);
  const [setupPhase, setSetupPhase] = useState(true);
  const [entities, setEntities] = useState<any[]>([
    { id: "e1", name: "اللاعب 1" },
    { id: "e2", name: "اللاعب 2" },
    { id: "e3", name: "اللاعب 3" }
  ]);
  
  const [secretWord, setSecretWord] = useState<string>("");
  const [spyId, setSpyId] = useState<string>("");
  const [viewingIndex, setViewingIndex] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  
  const [showInstructions, setShowInstructions] = useState(false);
  const [customTimer, setCustomTimer] = useState(config.defaultTimerSeconds || 300);

  useEffect(() => {
    const t = setTimeout(() => setShowOverlay(false), 2000);
    return () => clearTimeout(t);
  }, []);

  const handleVibrate = () => {
    if (typeof window !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate(25);
    }
  };

  const startGame = () => {
    if (entities.length < 3) return;
    
    const randomCard = config.cards[Math.floor(Math.random() * config.cards.length)];
    const word = typeof randomCard === 'string' ? randomCard : (randomCard?.word || randomCard?.question || "مكان مجهول");
    setSecretWord(word);
    
    const randomSpy = entities[Math.floor(Math.random() * entities.length)].id;
    setSpyId(randomSpy);
    
    setViewingIndex(0);
    setIsRevealed(false);
    setGameStarted(false);
    setSetupPhase(false);
  };

  const nextViewer = () => {
    if (viewingIndex >= entities.length - 1) {
      setGameStarted(true);
    } else {
      setViewingIndex(prev => prev + 1);
      setIsRevealed(false);
    }
  };

  const restartGame = () => {
    setSetupPhase(true);
    setGameStarted(false);
    setIsRevealed(false);
    setViewingIndex(0);
  };

  if (showOverlay) return <GameOverlay title={config.title} themeColor={config.themeColor} logo={config.logo} author={config.author} />;

  if (setupPhase) return (
    <GameSetup 
      config={config} 
      entities={entities} 
      setEntities={setEntities} 
      customTimer={customTimer} 
      setCustomTimer={setCustomTimer} 
      startGame={startGame} 
      minEntities={3}
      timerLabel="زمن النقاش (بالثواني)"
    />
  );

  if (!gameStarted) {
    const activePlayer = entities[viewingIndex];
    return (
      <div className="flex flex-col min-h-[100dvh] bg-[#070a12] p-4 sm:p-6 items-center justify-center relative overflow-hidden">
        <div 
          className="absolute top-1/3 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full blur-3xl opacity-25 pointer-events-none"
          style={{ backgroundColor: config.themeColor || "#801c27" }}
        />

        <div className="max-w-md w-full bg-slate-900/80 backdrop-blur-2xl p-8 sm:p-10 rounded-[2.5rem] border border-white/10 shadow-2xl text-center relative z-10">
          {!isRevealed ? (
            <>
              <div className="w-20 h-20 rounded-3xl bg-slate-800/80 border border-white/10 flex items-center justify-center mx-auto mb-6 shadow-lg">
                <EyeOff className="w-10 h-10 text-slate-400" />
              </div>
              <p className="text-slate-400 font-bold text-sm mb-2">قم بتمرير الهاتف إلى:</p>
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-8">{activePlayer.name}</h2>
              <button 
                onClick={() => { handleVibrate(); setIsRevealed(true); }} 
                className="w-full py-4.5 bg-brand-maroon hover:bg-brand-maroon-hover text-brand-cream border border-brand-bronze/40 font-black text-lg sm:text-xl rounded-2xl shadow-xl active:scale-[0.98] transition-all cursor-pointer min-h-[52px]"
              >
                أنا {activePlayer.name}، اكشف بطاقتي
              </button>
            </>
          ) : (
            <>
              <div className="w-20 h-20 rounded-3xl bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Eye className="w-10 h-10 text-emerald-400" />
              </div>
              <p className="text-slate-400 font-bold text-sm mb-2">أنت:</p>
              {activePlayer.id === spyId ? (
                <div className="mb-8">
                  <h2 className="text-4xl sm:text-5xl font-black text-rose-500 mb-3 animate-pulse">الجاسوس! 🕵️‍♂️</h2>
                  <p className="text-rose-300/90 font-bold text-sm leading-relaxed bg-rose-950/40 p-4 rounded-2xl border border-rose-800/40">
                    لا تدعهم يكتشفون هويتك. حاول معرفة المكان من أسئلتهم!
                  </p>
                </div>
              ) : (
                <div className="mb-8">
                  <h2 className="text-3xl sm:text-4xl font-black text-brand-bronze mb-3">{secretWord}</h2>
                  <p className="text-brand-bronze/90 font-bold text-sm leading-relaxed bg-slate-950/70 p-4 rounded-2xl border border-brand-bronze/30">
                    اسأل أسئلة لا يعرف إجابتها سوى من هو في هذا المكان.
                  </p>
                </div>
              )}
              <button 
                onClick={() => { handleVibrate(); nextViewer(); }} 
                className="w-full py-4.5 rounded-2xl bg-slate-800/90 hover:bg-slate-700 text-white font-black text-lg sm:text-xl shadow-lg active:scale-[0.98] transition-all cursor-pointer min-h-[52px] border border-white/10"
              >
                أخفِ البطاقة ومرر الهاتف
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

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
        <Link 
          href="/play" 
          className="flex items-center gap-2 px-4 py-2.5 bg-slate-800/80 hover:bg-slate-700 rounded-full text-slate-200 transition-all font-bold text-xs sm:text-sm border border-white/10 active:scale-95 cursor-pointer min-h-[44px]"
        >
          <span>إنهاء</span>
          <ArrowRight className="w-4 h-4 rotate-180" />
        </Link>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-6 gap-6 w-full max-w-md mx-auto text-center">
        <div className="bg-slate-900/70 backdrop-blur-2xl border border-white/10 p-8 rounded-[2.5rem] shadow-2xl w-full">
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-3">مرحلة التحقيق والاستجواب! 🕵️‍♀️</h2>
          <p className="text-slate-400 font-bold text-sm leading-relaxed mb-6">
            ابدأوا بطرح الأسئلة لبعضكم البعض لاكتشاف الجاسوس.
          </p>
          
          {config.hasTimer && (
            <div className="my-6 w-full">
              <Timer defaultSeconds={customTimer} themeColor={config.themeColor} />
            </div>
          )}

          <button 
            onClick={() => { handleVibrate(); restartGame(); }} 
            className="w-full py-4 bg-brand-maroon hover:bg-brand-maroon-hover text-brand-cream border border-brand-bronze/40 font-black text-lg rounded-2xl shadow-xl active:scale-[0.98] transition-all cursor-pointer min-h-[48px] mt-4"
          >
            كشف الجاسوس ولعب دور جديد!
          </button>
        </div>
      </main>

      <InstructionsModal isOpen={showInstructions} onClose={() => setShowInstructions(false)} instructions={config.instructions || "في هذه اللعبة الجميع يحصلون على نفس المكان ماعدا شخص واحد يحصل على الجاسوس. اطرحوا أسئلة على بعضكم البعض لاكتشاف الجاسوس دون كشف المكان."} themeColor={config.themeColor} />
    </div>
  );
}
