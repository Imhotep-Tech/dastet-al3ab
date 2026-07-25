"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/i18n/LanguageContext";
import { Sparkles, Globe, Zap, Users, Smartphone, Loader2 } from "lucide-react";
import Footer from "@/components/Footer";

export default function LandingPage() {
  const { t } = useLanguage();
  const router = useRouter();
  const [isRedirecting, setIsRedirecting] = useState(false);

  useEffect(() => {
    // Check if accessing from a mobile device or TWA/standalone PWA
    const isStandalone = 
      window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: twa)').matches ||
      (window.navigator as any).standalone === true ||
      document.referrer.includes('android-app');

    const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    const urlParams = new URLSearchParams(window.location.search);
    const forcedTwa = urlParams.get('twa') === 'true' || urlParams.get('redirect') === 'true';

    if (isStandalone || isMobileDevice || forcedTwa) {
      setIsRedirecting(true);
      router.replace("/play");
    }
  }, [router]);

  if (isRedirecting) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#070a12] text-white p-4">
        <div className="relative w-28 h-28 mb-6 animate-pulse">
          <img src="/dasta.png" alt="Dastet Al3ab Logo" className="w-full h-full object-contain" />
        </div>
        <div className="flex items-center gap-3 bg-slate-900/80 border border-slate-800 px-6 py-3 rounded-full backdrop-blur-md shadow-xl">
          <Loader2 className="w-5 h-5 text-brand-bronze animate-spin" />
          <span className="text-slate-200 font-bold text-lg">جاري الانتقال للعبة...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-transparent overflow-hidden relative selection:bg-brand-maroon/40 selection:text-white">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-gradient-to-b from-indigo-600/10 via-brand-maroon/10 to-transparent blur-3xl pointer-events-none -z-10" />

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 pt-28 pb-20 relative z-10">
        <div className="w-52 h-52 md:w-64 md:h-64 mb-8 relative animate-in fade-in zoom-in duration-700 hover:scale-105 transition-transform cursor-pointer">
          <div className="absolute inset-0 bg-brand-bronze/10 rounded-full blur-2xl -z-10" />
          <img src="/dasta.png" alt="Dastet Al3ab Logo" className="w-full h-full object-contain drop-shadow-2xl" />
        </div>
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-brand-bronze text-sm font-bold mb-6 shadow-md backdrop-blur-md">
          <Smartphone className="w-4 h-4" /> تطبيق ألعاب مصري للموبايل والتجميعات 🏖️
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-8xl font-black mb-6 leading-tight text-white tracking-tight drop-shadow-sm">
          {t("heroTitle")}
        </h1>
        <p className="text-2xl md:text-3xl font-bold text-brand-bronze mb-4 tracking-wide">
          {t("heroSubtitle")}
        </p>
        <p className="text-base md:text-xl text-slate-350 max-w-2xl mx-auto mb-10 leading-relaxed">
          {t("heroDesc")}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center mb-20 w-full max-w-md sm:max-w-none px-4">
          <Link href="/play" className="w-full sm:w-auto px-10 py-4.5 bg-brand-maroon hover:bg-brand-maroon-hover text-brand-cream border border-brand-bronze/40 font-black text-xl rounded-2xl shadow-xl hover:shadow-brand-maroon/20 hover:scale-[1.02] active:scale-[0.97] transition-all duration-200 ease-out flex items-center justify-center gap-3 cursor-pointer">
            <Sparkles className="w-6 h-6 text-brand-bronze" /> {t("playNow")}
          </Link>
          <a href="https://github.com/Imhotep-Tech/dastet-al3ab" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-10 py-4.5 bg-slate-900/80 backdrop-blur-md border border-slate-800 text-slate-300 font-bold text-xl rounded-2xl hover:bg-slate-800 hover:text-white hover:border-slate-700 hover:scale-[1.02] active:scale-[0.97] transition-all duration-200 ease-out flex items-center justify-center gap-3 cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path></svg> {t("exploreCode")}
          </a>
        </div>

        {/* Features Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto w-full text-right">
          <div className="p-8 bg-slate-900/60 backdrop-blur-xl rounded-3xl border border-white/10 hover:border-brand-bronze/40 transition-all duration-300 group hover:scale-[1.02] shadow-xl">
            <div className="w-14 h-14 rounded-2xl bg-brand-bronze/10 border border-brand-bronze/20 flex items-center justify-center text-brand-bronze mb-6 group-hover:scale-110 transition-transform">
              <Globe className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">{t("offlineTitle")}</h3>
            <p className="text-slate-400 leading-relaxed text-sm">{t("offlineDesc")}</p>
          </div>

          <div className="p-8 bg-slate-900/60 backdrop-blur-xl rounded-3xl border border-white/10 hover:border-brand-bronze/40 transition-all duration-300 group hover:scale-[1.02] shadow-xl">
            <div className="w-14 h-14 rounded-2xl bg-brand-bronze/10 border border-brand-bronze/20 flex items-center justify-center text-brand-bronze mb-6 group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path></svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-3">{t("cmsTitle")}</h3>
            <p className="text-slate-400 leading-relaxed text-sm">{t("cmsDesc")}</p>
          </div>

          <div className="p-8 bg-slate-900/60 backdrop-blur-xl rounded-3xl border border-white/10 hover:border-brand-bronze/40 transition-all duration-300 group hover:scale-[1.02] shadow-xl">
            <div className="w-14 h-14 rounded-2xl bg-brand-bronze/10 border border-brand-bronze/20 flex items-center justify-center text-brand-bronze mb-6 group-hover:scale-110 transition-transform">
              <Zap className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">{t("enginesTitle")}</h3>
            <p className="text-slate-400 leading-relaxed text-sm">{t("enginesDesc")}</p>
          </div>

          <div className="p-8 bg-slate-900/60 backdrop-blur-xl rounded-3xl border border-white/10 hover:border-brand-bronze/40 transition-all duration-300 group hover:scale-[1.02] shadow-xl">
            <div className="w-14 h-14 rounded-2xl bg-brand-bronze/10 border border-brand-bronze/20 flex items-center justify-center text-brand-bronze mb-6 group-hover:scale-110 transition-transform">
              <Users className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">{t("teamsTitle")}</h3>
            <p className="text-slate-400 leading-relaxed text-sm">{t("teamsDesc")}</p>
          </div>
        </div>

        {/* Developer Callout Section */}
        <div className="mt-20 max-w-4xl mx-auto w-full p-0.5 bg-gradient-to-r from-brand-maroon/40 via-slate-800 to-indigo-500/30 rounded-3xl shadow-2xl">
          <div className="bg-slate-900/90 backdrop-blur-2xl p-8 md:p-12 rounded-[22px] text-center relative overflow-hidden group">
            <svg className="w-12 h-12 mx-auto text-brand-bronze mb-6" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            
            <h2 className="text-2xl md:text-3xl font-black text-white mb-4">إنت مبرمج؟ شارك معانا على GitHub!</h2>
            <p className="text-slate-400 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
              لو بتعرف تتعامل مع ملفات JSON والـ Pull Requests، بننصحك جداً تضيف ألعابك أو بطاقاتك علطول في الكود بتاعنا. هتاخد تحكم كامل 100%، وتعديلاتك هتتراجع بسرعة، وهتبقى مساهم (Contributor) رسمي في منصة Dastet Al3ab!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://github.com/Imhotep-Tech/dastet-al3ab/tree/main/docs/CONTRIBUTING-GAMES.md" target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-brand-maroon hover:bg-brand-maroon-hover text-brand-cream border border-brand-bronze/30 font-black rounded-xl hover:scale-[1.02] active:scale-[0.97] transition-all flex items-center justify-center gap-2 cursor-pointer">
                اقرأ التوثيق (Docs)
              </a>
              <Link href="/creator" className="px-8 py-4 bg-slate-900 border border-slate-800 text-white font-bold rounded-xl hover:bg-slate-800 hover:border-slate-700 hover:scale-[1.02] active:scale-[0.97] transition-all flex items-center justify-center gap-2 cursor-pointer">
                دليل عمل وإضافة الألعاب
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
