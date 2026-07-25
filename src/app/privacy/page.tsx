"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PortalNav from "@/components/PortalNav";
import { useLanguage } from "@/i18n/LanguageContext";

export default function PrivacyPolicyPage() {
  const { t, language } = useLanguage();
  const isAr = language === "ar";

  return (
    <>
      <PortalNav />
      <main className="max-w-4xl mx-auto p-4 sm:p-8 my-4 flex-1">
        <div className="mb-6 flex justify-start">
          <Link
            href="/play"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/90 hover:bg-slate-800 border border-slate-800 text-slate-200 hover:text-white text-sm font-bold transition-all shadow-md active:scale-95 cursor-pointer"
          >
            <ArrowRight className="w-4 h-4 rtl:rotate-0 ltr:rotate-180 text-brand-bronze" />
            <span>{t("backToHome")}</span>
          </Link>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 blur-[80px] rounded-full pointer-events-none"></div>

          {/* Header */}
          <div className="mb-8 pb-6 border-b border-slate-800">
            <h1 className="text-3xl sm:text-4xl font-black text-slate-100 mb-2">
              {isAr ? "سياسة الخصوصية — Dastet Al3ab" : "Privacy Policy — Dastet Al3ab"}
            </h1>
            <p className="text-slate-400 text-sm">
              {isAr
                ? "تاريخ التحديث: يوليو 2026 | تطبيق أوفلاين بالكامل 100% بدون جمع أي بيانات"
                : "Last Updated: July 2026 | 100% Offline App — Zero Data Collection"}
            </p>
          </div>

          {/* Key Highlight Banner */}
          <div className="bg-indigo-950/40 border border-indigo-800/50 rounded-2xl p-6 mb-8 text-indigo-200">
            <h2 className="text-xl font-bold mb-2 flex items-center gap-2">
              🔒 {isAr ? "تعهد عدم جمع البيانات" : "Zero Data Tracking Guarantee"}
            </h2>
            <p className="leading-relaxed text-sm sm:text-base text-indigo-300">
              {isAr
                ? "تطبيق Dastet Al3ab (دستة ألعاب) يعمل بالكامل على جهازك دون الحاجة لاتصال بالإنترنت، ولا يقوم بجمع، أو تخزين، أو تتبع، أو مشاركة، أو بيع أي بيانات شخصية، أو معرفات أجهزة، أو تحليلات استخدامه لأي طرف ثالث على الإطلاق."
                : "Dastet Al3ab operates 100% client-side on your device. We do not collect, store, track, transmit, share, or sell any personal data, device identifiers, usage analytics, or location info to any servers or third parties whatsoever."}
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-8 text-slate-300 leading-relaxed">
            {/* Section 1 */}
            <section className="bg-slate-950/60 p-6 rounded-2xl border border-slate-850">
              <h3 className="text-xl font-bold text-white mb-3">
                1. {isAr ? "البيانات والمعلومات الشخصية" : "Personal Data & Information"}
              </h3>
              <p>
                {isAr
                  ? "نحن لا نطلب منك إنشاء حساب، أو إدخال بريد إلكتروني، أو اسم شخصي، أو رقم هاتف لاستخدام التطبيق. كل ما تقوم بإدخاله داخل اللعبة (مثل أسماء اللاعبين أو الفرق) يُحفظ مؤقتاً داخل ذاكرة جهازك فقط لغرض الجولة الحالية ويروح بمجرد إغلاق اللعبة."
                  : "We do not require account creation, registration, emails, names, or phone numbers to use the app. Any player or team names entered during game setup are held purely in transient local memory on your device for the duration of the play session and are never transmitted anywhere."}
              </p>
            </section>

            {/* Section 2 */}
            <section className="bg-slate-950/60 p-6 rounded-2xl border border-slate-850">
              <h3 className="text-xl font-bold text-white mb-3">
                2. {isAr ? "التخزين المحلي (Local Storage)" : "Local Device Storage"}
              </h3>
              <p>
                {isAr
                  ? "يستخدم التطبيق الذاكرة المحلية لمتصفحك (localStorage) فقط لحفظ تفضيلاتك الشخصية مثل اللغة المختارة (العربية أو الإنجليزية). هذه التفضيلات تبقي على جهازك فقط ولا يتم إرسالها إلى أي سيرفرات."
                  : "The application uses local browser storage (localStorage) strictly to remember your interface preferences, such as your selected language (Arabic or English). This preference stays strictly on your local browser."}
              </p>
            </section>

            {/* Section 3 */}
            <section className="bg-slate-950/60 p-6 rounded-2xl border border-slate-850">
              <h3 className="text-xl font-bold text-white mb-3">
                3. {isAr ? "ملفات الخدمة والعمل دون اتصال (PWA & Service Worker)" : "Service Worker & Offline Functionality"}
              </h3>
              <p>
                {isAr
                  ? "نقوم بتخزين ملفات اللعبة البرمجية (HTML/JS/CSS) والأسئلة محلياً عبر Service Worker لتمكينك من تشغيل الألعاب في المصايف ورحلات الطريق بدون شبكة إنترنت. هذا التخزين مخصص للأداء والتأكد من فتح التطبيق بدون نت فقط."
                  : "We utilize Service Worker caching to store static application assets and JSON game cards locally on your device. This is solely to enable full offline play functionality during travel or in remote areas with low network coverage."}
              </p>
            </section>

            {/* Section 4 */}
            <section className="bg-slate-950/60 p-6 rounded-2xl border border-slate-850">
              <h3 className="text-xl font-bold text-white mb-3">
                4. {isAr ? "أدوات التتبع والإعلانات" : "Analytics, Advertising & Cookies"}
              </h3>
              <p>
                {isAr
                  ? "Dastet Al3ab لا يحتوي على أي كوكيز تتبع (Tracking Cookies)، ولا إعلانات تجارية، ولا أدوات تحليلات طرف ثالث (مثل Google Analytics أو Facebook Pixel). تجربة اللعب خالية تماماً من التتبع والمضايقات."
                  : "Dastet Al3ab does not use tracking cookies, third-party analytics (such as Google Analytics or Facebook Pixel), or advertising networks. Your gaming experience is completely clean and untracked."}
              </p>
            </section>

            {/* Section 5 */}
            <section className="bg-slate-950/60 p-6 rounded-2xl border border-slate-850">
              <h3 className="text-xl font-bold text-white mb-3">
                5. {isAr ? "التواصل والدعم" : "Contact & Support"}
              </h3>
              <p>
                {isAr
                  ? "إذا كان لديك أي استفسار حول سياسة الخصوصية أو التطبيق، يمكنك التواصل مع فريق التطوير عبر الإيميل الرسمى:"
                  : "If you have any questions regarding this Privacy Policy or the app, feel free to reach out to our development team at:"}
              </p>
              <div className="mt-3">
                <a
                  href="mailto:imhoteptech@outlook.com"
                  className="text-indigo-400 font-bold hover:underline"
                >
                  imhoteptech@outlook.com
                </a>
              </div>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
