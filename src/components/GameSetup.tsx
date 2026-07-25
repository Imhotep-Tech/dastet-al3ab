"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Trash2, Shield, Timer } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

interface GameSetupProps {
  config: any;
  entities: any[];
  setEntities: (entities: any[]) => void;
  customTimer: number;
  setCustomTimer: (seconds: number) => void;
  startGame: () => void;
  minEntities?: number;
  timerLabel?: string;
}

export default function GameSetup({
  config,
  entities,
  setEntities,
  customTimer,
  setCustomTimer,
  startGame,
  minEntities = 2,
  timerLabel
}: GameSetupProps) {
  const { t } = useLanguage();
  const [newEntityName, setNewEntityName] = useState("");

  const addEntity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEntityName.trim()) return;
    setEntities([
      ...entities,
      {
        id: `e-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name: newEntityName.trim(),
        score: 0,
        isEliminated: false
      }
    ]);
    setNewEntityName("");
  };

  const removeEntity = (id: string) => {
    if (entities.length <= minEntities) return;
    setEntities(entities.filter((e) => e.id !== id));
  };

  const updateEntityName = (id: string, name: string) => {
    setEntities(entities.map((e) => (e.id === id ? { ...e, name } : e)));
  };

  return (
    <div className="flex flex-col min-h-[100dvh] bg-[#070a12] p-4 sm:p-6 justify-center items-center relative overflow-hidden">
      {/* Background ambient glow */}
      <div 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ backgroundColor: config.themeColor || "#801c27" }}
      />

      <div className="max-w-md w-full bg-slate-900/70 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-6 sm:p-8 shadow-2xl relative overflow-hidden group">
        <header className="flex justify-between items-center mb-6 pb-4 border-b border-white/10">
          <h1 className="text-xl sm:text-2xl font-black text-white flex items-center gap-3">
             <span className="w-9 h-9 rounded-xl flex items-center justify-center text-white shadow-md" style={{ backgroundColor: config.themeColor || "#801c27" }}>
               {config.logo || "🎮"}
             </span>
             <span>{config.title}</span>
          </h1>
          <Link href="/play" className="p-2.5 text-slate-400 hover:text-white bg-slate-800/60 rounded-full border border-white/5 transition-all cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center">
             <ArrowRight className="w-5 h-5 rotate-180" />
          </Link>
        </header>

        {/* Entities Setup */}
        <section className="mb-6">
          <h2 className="text-base font-bold text-slate-200 mb-3.5 flex items-center gap-2">
            <Shield className="w-5 h-5 text-brand-bronze" />
            {config.mode === "multi-team" ? "تجهيز الفرق" : "تجهيز اللاعبين"}
          </h2>
          
          <form onSubmit={addEntity} className="flex gap-2 mb-4">
            <input
              type="text"
              value={newEntityName}
              onChange={(e) => setNewEntityName(e.target.value)}
              placeholder={config.mode === "multi-team" ? "اسم الفريق الجديد..." : "اسم اللاعب الجديد..."}
              maxLength={15}
              className="flex-1 px-4 py-3 bg-slate-950/80 border border-white/10 focus:border-brand-bronze/50 rounded-2xl text-white placeholder-slate-500 font-bold focus:outline-none transition-all text-sm min-h-[44px]"
            />
            <button 
              type="submit" 
              className="px-4 py-3 bg-brand-maroon hover:bg-brand-maroon-hover border border-brand-bronze/30 text-brand-cream rounded-2xl transition-all cursor-pointer font-bold flex items-center justify-center min-h-[44px] active:scale-95"
            >
              <Plus className="w-5 h-5" />
            </button>
          </form>

          <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1 scrollbar-hide">
            {entities.map((entity, index) => (
              <div key={entity.id} className="flex items-center gap-3 bg-slate-950/70 border border-white/5 p-3 rounded-2xl">
                <span className="w-7 h-7 rounded-xl bg-slate-800 text-slate-300 font-black text-xs flex items-center justify-center shrink-0 border border-white/5">
                  {index + 1}
                </span>
                <input
                  type="text"
                  value={entity.name}
                  onChange={(e) => updateEntityName(entity.id, e.target.value)}
                  className="flex-1 bg-transparent text-white font-bold focus:outline-none text-sm"
                  maxLength={15}
                />
                {entities.length > minEntities && (
                  <button
                    onClick={() => removeEntity(entity.id)}
                    className="p-2 text-slate-400 hover:text-rose-400 transition-colors cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Timer Setup */}
        {config.hasTimer && config.isTimerCustomizable && (
          <section className="mb-6 p-4 bg-slate-950/50 border border-white/5 rounded-2xl">
            <h2 className="text-sm font-bold text-slate-200 mb-3 flex items-center gap-2">
              <Timer className="w-4 h-4 text-brand-bronze" />
              {timerLabel || "تعديل العداد (بالثواني)"}
            </h2>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="5"
                max="600"
                step="5"
                value={customTimer}
                onChange={(e) => setCustomTimer(parseInt(e.target.value))}
                className="flex-1 accent-brand-maroon cursor-pointer h-2 bg-slate-800 rounded-lg"
              />
              <span className="text-lg font-mono font-black text-white bg-slate-950 border border-white/10 px-3 py-1.5 rounded-xl shrink-0">
                {customTimer} ث
              </span>
            </div>
          </section>
        )}

        <button
          onClick={startGame}
          disabled={entities.filter((e) => e.name.trim() !== "").length < minEntities}
          className="w-full py-4 bg-brand-maroon hover:bg-brand-maroon-hover border border-brand-bronze/40 text-brand-cream rounded-2xl font-black text-lg shadow-xl active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none transition-all cursor-pointer min-h-[48px]"
        >
          {t("startGame")}
        </button>
      </div>
    </div>
  );
}
