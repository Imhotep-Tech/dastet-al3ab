import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/i18n/LanguageContext";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
});

export const metadata: Metadata = {
  title: "Dastet Al3ab - لعبة الحفلات",
  description: "منصة Dastet Al3ab المفتوحة المصدر لألعاب الحفلات والتجمعات من تطوير Imhotep Tech",
  manifest: "/manifest.json",
  verification: {
    google: "5VWhaKmsV5Wzrdko3_Si5vVnmNsMDttsJFA04mFxrsE",
  },
};

import Link from "next/link";
import SyncButton from "@/components/SyncButton";
import InstallBanner from "@/components/InstallBanner";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#02020f] text-slate-50 font-cairo overflow-x-hidden selection:bg-indigo-500/30">
        <LanguageProvider>
          <div className="flex-1 flex flex-col w-full">
          {children}
        </div>
        <InstallBanner />
        <ServiceWorkerRegister />
        <footer className="w-full bg-[#02020f] border-t border-slate-900 py-6 mt-auto">
          <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4 text-slate-500 text-sm">
              <p>© 2026 Imhotep Tech. جميع الحقوق محفوظة.</p>
              <span>•</span>
              <Link href="/privacy" className="hover:text-indigo-400 transition-colors underline">
                سياسة الخصوصية (Privacy Policy)
              </Link>
            </div>
            <SyncButton />
          </div>
          </footer>
        </LanguageProvider>
      </body>
    </html>
  );
}
