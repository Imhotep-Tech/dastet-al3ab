"use client";

import Link from "next/link";
import { Users, User, UsersRound, Bomb, ChevronLeft } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function GameGrid({ games }: { games: any[] }) {
  const { t } = useLanguage();

  const renderLogo = (logo: string) => {
    switch (logo) {
      case "individual": return <User className="w-9 h-9" />;
      case "two-team": return <Users className="w-9 h-9" />;
      case "multi-team": return <UsersRound className="w-9 h-9" />;
      case "bomb": return <Bomb className="w-9 h-9" />;
      default: return <span className="text-3xl font-bold">{logo || "🎮"}</span>;
    }
  };

  const handleVibrate = () => {
    if (typeof window !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate(25);
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl mx-auto px-4 pb-20">
      {games.map((game, index) => (
        <Link
          key={game.id}
          href={`/${game.id}`}
          onClick={handleVibrate}
          className="group relative overflow-hidden rounded-[2rem] bg-slate-900/70 backdrop-blur-xl border border-white/10 p-7 flex flex-col items-center justify-between min-h-[260px] gap-4 transition-all duration-300 hover:scale-[1.02] active:scale-[0.97] hover:border-white/25 hover:shadow-2xl shadow-xl cursor-pointer"
          style={{ animationDelay: `${index * 80}ms` }}
        >
          {/* Ambient Glow using game themeColor */}
          <div 
            className="absolute top-0 right-0 w-36 h-36 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none"
            style={{ backgroundColor: game.themeColor || "#6366f1" }}
          />

          <div className="w-full flex justify-between items-center">
            <span className="text-xs font-black tracking-wider uppercase px-3 py-1 rounded-full bg-slate-950/70 border border-white/10 text-slate-400">
              {game.mode === "two-team" ? "فريقين" : game.mode === "multi-team" ? "عدة فرق" : "فردي"}
            </span>
            <div className="w-8 h-8 rounded-full bg-slate-800/80 flex items-center justify-center text-slate-400 group-hover:text-white group-hover:bg-brand-maroon transition-colors">
              <ChevronLeft className="w-5 h-5 rtl:rotate-0 rotate-180" />
            </div>
          </div>

          <div className="flex flex-col items-center gap-3 my-auto">
            <div 
              className="relative w-20 h-20 rounded-2xl flex items-center justify-center text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
              style={{ backgroundColor: game.themeColor || "#801c27" }}
            >
              <div className="absolute inset-0 rounded-2xl border-2 border-white/20 scale-105"></div>
              {renderLogo(game.logo)}
            </div>
            
            <h2 className="text-2xl font-black text-slate-100 tracking-tight group-hover:text-brand-bronze transition-colors text-center">
              {game.title}
            </h2>
          </div>

          <div className="flex gap-2.5 text-xs font-bold w-full justify-center pt-2 border-t border-white/5">
            <span className="px-3.5 py-1.5 rounded-xl border border-white/5 bg-slate-950/60 text-slate-300 flex items-center gap-1">
              {game.hasTimer ? `⏳ ${t("timer")}` : `✨ ${t("noTimer")}`}
            </span>
            <span className="px-3.5 py-1.5 rounded-xl border border-white/5 bg-slate-950/60 text-slate-300 flex items-center gap-1">
              {game.allowElimination ? `⚔️ ${t("elimination")}` : `🛡️ ${t("protection")}`}
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
