import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Script from 'next/script';

import { AuthProvider } from '../context/AuthContext';
import { Providers } from './Providers';
import LoginModal from '../components/LoginModal';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Color Palette - Color Hunt Clone',
  description: 'Hand-picked color palettes for your inspiration.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className="scrollbar-hide">
      <head>
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4241028884516312"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </head>
      <body className={`${inter.className} scrollbar-hide`}>
        <Providers>
          <AuthProvider>
            <Header />
            <div className="flex pt-16 min-h-screen bg-[#f7f7f7]">
              <Sidebar />

              <div className="flex flex-1 lg:ml-64 max-w-[1600px] mx-auto w-full">
                {/* Main Content Area - 75% on large screens */}
                <main className="flex-1 p-4 md:p-6 lg:p-3 w-full lg:w-[75%]">
                  {children}
                </main>

                {/* Ad Sidebar - 25% on large screens */}
                <aside className="hidden xl:flex w-[25%] flex-col gap-6 p-4 border-l border-gray-200 bg-white/50 shrink-0 min-h-[calc(100vh-64px)]">
                  <div className="bg-gray-100/50 rounded-2xl h-[600px] flex flex-col items-center justify-center text-gray-400 border-2 border-dashed border-gray-200 sticky top-20">
                    <span className="font-medium uppercase tracking-wider text-sm mb-2">Long Ad Space</span>
                    <span className="text-xs text-gray-300">Vertical Banner (Skyscraper)</span>
                  </div>
                </aside>
              </div>
            </div>
            <LoginModal />
          </AuthProvider>
        </Providers>
      </body>
    </html>
  );
}
