import { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Info, Flag } from "lucide-react";
import InstructionsModal from "@/components/InstructionsModal";
import GameOverlay from "@/components/GameOverlay";
import GameSetup from "@/components/GameSetup";
import GameOver from "@/components/GameOver";
import { Entity, GameConfig } from "@/utils/gameUtils";
import { useGameEngine } from "@/hooks/useGameEngine";

interface BaseEngineLayoutProps {
  config: GameConfig;
  engineState: ReturnType<typeof useGameEngine>;
  children: ReactNode;
}

export default function BaseEngineLayout({ config, engineState, children }: BaseEngineLayoutProps) {
  const {
    showOverlay,
    setupPhase,
    entities,
    setEntities,
    customTimer,
    setCustomTimer,
    startGame,
    restartGame,
    activeEntityIndex,
    turnStrategy,
    showInstructions,
    setShowInstructions,
    isGameOver,
    finishGame
  } = engineState;

  if (showOverlay) {
    return <GameOverlay title={config.title} themeColor={config.themeColor} logo={config.logo} author={config.author} />;
  }

  if (setupPhase) {
    return (
      <GameSetup 
        config={config} 
        entities={entities} 
        setEntities={setEntities} 
        customTimer={customTimer} 
        setCustomTimer={setCustomTimer} 
        startGame={startGame} 
      />
    );
  }

  return (
    <div className="flex flex-col min-h-[100dvh] bg-[#070a12] text-slate-100 overflow-x-hidden selection:bg-brand-maroon/30">
      {/* Sticky Header Nav */}
      <header className="sticky top-0 z-20 flex items-center justify-between px-4 py-3 sm:px-6 sm:py-4 bg-slate-900/80 backdrop-blur-xl border-b border-white/10 shadow-lg">
        <button 
          onClick={() => setShowInstructions(true)} 
          className="flex items-center gap-2 px-4 py-2.5 bg-slate-800/80 hover:bg-slate-700 rounded-full text-slate-200 hover:text-white transition-all font-bold text-xs sm:text-sm border border-white/10 active:scale-95 cursor-pointer min-h-[44px]"
        >
          <Info className="w-4 h-4 text-brand-bronze" /> 
          <span>تعليمات اللعبة</span>
        </button>

        <div className="flex items-center gap-2.5">
          {!isGameOver && (
            <button
              onClick={finishGame}
              className="flex items-center gap-1.5 px-4 py-2.5 bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 border border-rose-800/50 rounded-full font-bold text-xs sm:text-sm active:scale-95 transition-all cursor-pointer min-h-[44px]"
            >
              <Flag className="w-3.5 h-3.5" />
              <span>إنهاء</span>
            </button>
          )}

          <Link 
            href="/play" 
            className="flex items-center gap-1.5 px-4 py-2.5 bg-slate-800/80 hover:bg-slate-700 rounded-full text-slate-200 hover:text-white transition-all font-bold text-xs sm:text-sm border border-white/10 active:scale-95 cursor-pointer min-h-[44px]"
          >
            <span>خروج</span>
            <ArrowRight className="w-4 h-4 rotate-180" />
          </Link>
        </div>
      </header>

      {/* Scoreboard Carousel / Pills */}
      <div className="w-full overflow-x-auto py-5 px-4 scrollbar-hide border-b border-white/5 bg-slate-950/40 backdrop-blur-sm">
        <div className="flex gap-3.5 w-max mx-auto px-2">
          {entities.map((ent: Entity, idx: number) => {
            const isActive = idx === activeEntityIndex && turnStrategy === "sequential";
            return (
              <div 
                key={ent.id}
                className={`flex flex-col items-center justify-center px-6 py-3 rounded-2xl border transition-all duration-300 min-w-[125px] sm:min-w-[140px] relative ${
                  ent.isEliminated 
                    ? 'border-slate-900 bg-slate-950/30 opacity-40 grayscale' 
                    : isActive
                      ? 'border-white/40 shadow-xl scale-105 z-10 bg-slate-900/90' 
                      : 'border-white/5 bg-slate-900/50 scale-95 opacity-80'
                }`}
                style={{ 
                  boxShadow: isActive ? `0 0 20px -5px ${config.themeColor || '#6366f1'}` : undefined,
                  borderColor: isActive ? (config.themeColor || '#6366f1') : undefined
                }}
              >
                {isActive && (
                  <span 
                    className="absolute -top-2 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider text-white shadow-md animate-pulse"
                    style={{ backgroundColor: config.themeColor || '#801c27' }}
                  >
                    دورك الان
                  </span>
                )}
                <span className="text-xs font-bold text-slate-350 truncate max-w-[110px] mb-1">{ent.name}</span>
                <span className="text-2xl sm:text-3xl font-black text-white">{ent.score}</span>
                {ent.isEliminated && <span className="text-[10px] text-red-400 font-bold mt-1 bg-red-950/40 px-2.5 py-0.5 rounded-full border border-red-800/40">مقصى</span>}
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Game Screen */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 sm:p-6 gap-6 pb-16 w-full max-w-md mx-auto">
        {!isGameOver ? children : <GameOver entities={entities} themeColor={config.themeColor} restartGame={restartGame} />}
      </main>

      <InstructionsModal isOpen={showInstructions} onClose={() => setShowInstructions(false)} instructions={config.instructions} themeColor={config.themeColor} />
    </div>
  );
}
