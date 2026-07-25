"use client";

import { useState } from "react";
import AppSplash from "@/components/AppSplash";
import GameGrid from "@/components/GameGrid";
import Footer from "@/components/Footer";
import { BookOpen, PlusCircle, Sparkles } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import Link from "next/link";

export default function DashboardClient({ games }: { games: any[] }) {
  const [splashComplete, setSplashComplete] = useState(false);
  const { t } = useLanguage();

  return (
    <>
      {!splashComplete && <AppSplash onComplete={() => setSplashComplete(true)} />}
      
      <main className={`flex-1 flex flex-col items-center pt-8 sm:pt-14 transition-opacity duration-700 ${splashComplete ? 'opacity-100' : 'opacity-0'}`}>
        {/* Header Hero Section */}
        <div className="text-center mb-10 px-4 flex flex-col items-center max-w-3xl">
          <div className="relative w-36 h-36 sm:w-44 sm:h-44 mb-4 hover:scale-105 transition-transform duration-300">
            <div className="absolute inset-0 bg-brand-bronze/10 rounded-full blur-2xl pointer-events-none" />
            <img src="/dasta.png" alt="Dastet Al3ab Logo" className="relative w-full h-full object-contain drop-shadow-xl" />
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-black mb-3 leading-tight text-white tracking-tight">
            {t("dashboardTitle")}
          </h1>
          <p className="text-brand-bronze text-lg sm:text-xl font-bold tracking-wide mb-6">
            {t("dashboardSubtitle")}
          </p>

          <Link 
            href="/creator" 
            className="inline-flex items-center gap-2.5 px-8 py-4 bg-brand-maroon hover:bg-brand-maroon-hover text-brand-cream border border-brand-bronze/40 font-black text-lg rounded-2xl shadow-xl hover:scale-[1.02] active:scale-[0.97] transition-all duration-200 cursor-pointer min-h-[48px]"
          >
            <PlusCircle className="w-5 h-5 text-brand-bronze" />
            {t("createGame")}
          </Link>
        </div>

        {/* Games Section */}
        <GameGrid games={games} />

        {/* Instructions Section */}
        <section className="w-full max-w-5xl mx-auto px-4 py-12">
          <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-6 sm:p-10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-72 bg-brand-maroon/10 rounded-full blur-3xl pointer-events-none -z-10" />

            <h2 className="text-2xl sm:text-3xl font-black text-white mb-8 flex items-center justify-center gap-3">
              <BookOpen className="w-7 h-7 text-brand-bronze" /> {t("guideTitle")}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col items-center text-center p-6 bg-slate-950/60 rounded-3xl border border-white/5 hover:border-brand-bronze/30 transition-all">
                <div className="w-14 h-14 rounded-2xl bg-brand-bronze/10 flex items-center justify-center text-brand-bronze mb-4 border border-brand-bronze/20 shadow-md">
                  <span className="text-2xl font-black">١</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{t("step1Title")}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {t("step1Desc")}
                </p>
              </div>

              <div className="flex flex-col items-center text-center p-6 bg-slate-950/60 rounded-3xl border border-white/5 hover:border-brand-bronze/30 transition-all">
                <div className="w-14 h-14 rounded-2xl bg-brand-bronze/10 flex items-center justify-center text-brand-bronze mb-4 border border-brand-bronze/20 shadow-md">
                  <span className="text-2xl font-black">٢</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{t("step2Title")}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {t("step2Desc")}
                </p>
              </div>

              <div className="flex flex-col items-center text-center p-6 bg-slate-950/60 rounded-3xl border border-white/5 hover:border-brand-bronze/30 transition-all">
                <div className="w-14 h-14 rounded-2xl bg-brand-bronze/10 flex items-center justify-center text-brand-bronze mb-4 border border-brand-bronze/20 shadow-md">
                  <span className="text-2xl font-black">٣</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{t("step3Title")}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {t("step3Desc")}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {splashComplete && <Footer />}
    </>
  );
}
