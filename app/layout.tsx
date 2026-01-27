import './globals.css';
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Script from 'next/script';

import { AuthProvider } from '../context/AuthContext';
import { Providers } from './Providers';
import LoginModal from '../components/LoginModal';
import GoogleAd from '../components/GoogleAd';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Color Palette - Color Hunt Clone',
  description: 'Hand-picked color palettes for your inspiration.',
  icons: {
    icon: '/logo.png',
  },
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
        <SpeedInsights />
        <Analytics />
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
                <aside className="hidden xl:flex w-[25%] flex-col gap-6 p-4 shrink-0 min-h-[calc(100vh-64px)]">
                  <GoogleAd />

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
