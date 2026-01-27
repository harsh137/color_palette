"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sparkles, Trophy, Plus, Bookmark, Shuffle } from 'lucide-react';

const NAV_ITEMS = [
    { label: 'New', href: '/', icon: Sparkles },
    { label: 'Popular', href: '/popular', icon: Trophy },
    { label: 'Create', href: '/create', icon: Plus },
    { label: 'Collection', href: '/collection', icon: Bookmark },
];

export default function BottomNav() {
    const pathname = usePathname();


    return (
        <div className="fixed bottom-4 left-4 right-4 z-[100] lg:hidden flex items-end justify-center">

            <div className="flex w-full max-w-lg items-end filter drop-shadow-lg">

                {/* Left Side */}
                <div className="flex-1 bg-white h-16 rounded-l-[2rem] flex items-center justify-between pl-5 pr-2 min-[400px]:pl-8 min-[400px]:pr-6 mr-[-1px]">
                    <Link href="/" className={`flex flex-col items-center gap-0.5 group ${pathname === '/' ? 'text-blue-600' : 'text-gray-400'}`}>
                        <Sparkles className={`w-6 h-6 transition-colors ${pathname === '/' ? 'fill-current' : 'group-hover:text-gray-600'}`} />
                        <span className="text-[10px] font-medium">New</span>
                    </Link>
                    <Link href="/popular" className={`flex flex-col items-center gap-0.5 group ${pathname === '/popular' ? 'text-blue-600' : 'text-gray-400'}`}>
                        <Trophy className={`w-6 h-6 transition-colors ${pathname === '/popular' ? 'fill-current' : 'group-hover:text-gray-600'}`} />
                        <span className="text-[10px] font-medium">Popular</span>
                    </Link>
                </div>

                {/* Center Notch Area */}
                <div className="w-[100px] h-16 relative shrink-0 z-10 text-white">
                    <svg
                        viewBox="0 0 100 64"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="absolute inset-0 w-full h-full"
                        preserveAspectRatio="none"
                    >
                        <path
                            d="M0 0H12C16.9048 0 21.0526 2.8092 24.2386 6.55146C29.6231 12.875 37.609 17 46.5 17H53.5C62.391 17 70.3769 12.875 75.7614 6.55146C78.9474 2.8092 83.0952 0 88 0H100V64H0V0Z"
                            fill="currentColor"
                        />
                    </svg>

                    {/* FAB */}
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                        <Link
                            href="/create"
                            className="flex items-center justify-center w-14 h-14 rounded-full bg-blue-600 text-white shadow-xl shadow-blue-600/40 hover:bg-blue-700 active:scale-95 transition-all transform hover:-translate-y-1"
                        >
                            <Plus className="w-7 h-7" />
                        </Link>
                    </div>
                </div>

                {/* Right Side */}
                <div className="flex-1 bg-white h-16 rounded-r-[2rem] flex items-center justify-between pl-2 pr-5 min-[400px]:pl-6 min-[400px]:pr-8 ml-[-1px]">
                    <Link href="/random" className={`flex flex-col items-center gap-0.5 group ${pathname === '/random' ? 'text-blue-600' : 'text-gray-400'}`}>
                        <Shuffle className={`w-6 h-6 transition-colors ${pathname === '/random' ? 'fill-current' : 'group-hover:text-gray-600'}`} />
                        <span className="text-[10px] font-medium">Random</span>
                    </Link>
                    <Link href="/collection" className={`flex flex-col items-center gap-0.5 group ${pathname === '/collection' ? 'text-blue-600' : 'text-gray-400'}`}>
                        <Bookmark className={`w-6 h-6 transition-colors ${pathname === '/collection' ? 'fill-current' : 'group-hover:text-gray-600'}`} />
                        <span className="text-[10px] font-medium">Saved</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}
