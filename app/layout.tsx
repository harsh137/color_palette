import './globals.css';
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import type { Metadata } from 'next';
import { Inter, Righteous } from 'next/font/google';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Script from 'next/script';

import { AuthProvider } from '../context/AuthContext';
import { Providers } from './Providers';
import LoginModal from '../components/LoginModal';
import GoogleAd from '../components/GoogleAd';

const inter = Inter({ subsets: ['latin'] });
const righteous = Righteous({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-righteous',
});

export const metadata: Metadata = {
  title: 'Color Palette - Discover & Create Stunning Color Schemes',
  description: 'The ultimate color palette generator and library for designers and artists. Discover thousands of trendy, hand-picked color schemes. Create, save, and export beautiful palettes for web design, branding, and digital art with ease.',
  keywords: [
    'color palette', 'color schemes', 'color combinations', 'hex codes', 'rgb values', 'cmyk colors', 'hsl values', 'web design colors', 'ui design palettes', 'graphic design resources',
    'design inspiration', 'color theory', 'color wheel', 'brand identity colors', 'visual identity', 'mood board colors', 'aesthetic colors', 'creative color ideas',
    'pastel color palettes', 'neon colors', 'vintage color schemes', 'retro color palettes', 'dark mode colors', 'light mode themes', 'monochromatic palettes', 'analogous colors', 'complementary colors', 'split complementary',
    'triadic color schemes', 'tetradic colors', 'warm color palettes', 'cool color tones', 'earth tones', 'neutral color palettes', 'muted colors', 'bright color schemes', 'saturated colors', 'desaturated tones',
    'high contrast colors', 'grayscale palettes', 'black and white themes', 'gradient colors', 'minimalist colors', 'modern color schemes', 'boho color palettes', 'cyberpunk colors', 'vaporwave aesthetic', 'material design colors',
    'flat design colors', 'nature inspired colors', 'ocean color schemes', 'sunset palettes', 'forest colors', 'desert tones', 'autumn color palettes', 'spring color trends', 'summer color themes', 'winter colors',
    'christmas color palettes', 'halloween colors', 'valentine\'s day colors', 'wedding color schemes', 'holiday colors', 'website background colors', 'app interface colors', 'logo color ideas', 'branding palettes', 'interior design colors',
    'fashion color trends', 'digital art colors', 'illustration palettes', 'instagram feed colors', 'pinterest color trends', 'presentation colors', 'printing colors', 'corporate colors', 'startup brand colors', 'professional color schemes',
    'luxury colors', 'kids color palettes', 'masculine colors', 'feminine colors', 'accessibility safe colors', 'color blindness friendly', 'color palette generator', 'random color generator', 'color picker tool', 'hex to rgb converter',
    'save color palettes', 'share color schemes', 'export palette image', 'download color palette', 'copy hex codes', 'css color variables', 'tailwind css colors', 'color visualization', 'color matching tool', 'free color resources'
  ],
  openGraph: {
    title: 'Color Palette - Discover & Create Stunning Color Schemes',
    description: 'The ultimate color palette generator and library for designers and artists. Discover thousands of hand-picked color schemes for your next project.',
    type: 'website',
    url: 'https://colorspalette.in/',
    siteName: 'Color Palette',
    images: [
      {
        url: 'http://colorspalette.in/logo.png',
        width: 1200,
        height: 630,
        alt: 'Color Palette - Design Inspiration',
      },
    ],
  },
  icons: {
    icon: 'http://colorspalette.in/logo.png',
  },
};

import BottomNav from '../components/BottomNav';

// ... (imports remain)

// ...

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
        />
      </head>
      <body className={`${inter.className} ${righteous.variable} scrollbar-hide`}>
        <SpeedInsights />
        <Analytics />
        <Providers>
          <AuthProvider>
            <Header />
            <div className="flex pt-16 min-h-screen bg-[#f7f7f7] pb-20 lg:pb-0">
              <Sidebar />

              <div className="flex flex-1 lg:ml-[280px] max-w-[1600px] mx-auto w-full">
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
            <BottomNav />
            <LoginModal />
          </AuthProvider>
        </Providers>
      </body>
    </html>
  );
}
