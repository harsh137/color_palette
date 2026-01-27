'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sparkles, Trophy, Shuffle, Bookmark, UserCheck, Plus, Search, LogOut, Moon, Sun } from 'lucide-react';
import { useUI } from '../context/UIContext';
import { useEffect, useState } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { useAuthContext } from '../context/AuthContext';

const NAV_ITEMS = [
    { label: 'New', href: '/', icon: Sparkles },
    { label: 'Popular', href: '/popular', icon: Trophy },
    { label: 'Community', href: '/community', icon: UserCheck },
    { label: 'Create', href: '/create', icon: Plus },
    { label: 'Random', href: '/random', icon: Shuffle },
    { label: 'Collection', href: '/collection', icon: Bookmark },
    { label: 'My Palettes', href: '/my-palettes', icon: UserCheck },
];

const TAGS = ['Pastel', 'Vintage', 'Retro', 'Neon', 'Gold', 'Light', 'Cold', 'Warm', 'Summer', 'Spring'];

export default function Sidebar() {
    const pathname = usePathname();
    const { closeSidebar } = useUI();
    const { data: session } = useSession();
    const { setShowLoginModal } = useAuthContext();
    // Removed darkMode state

    // Close sidebar on route change (mobile mostly, ensuring cleanliness)
    useEffect(() => {
        closeSidebar();
    }, [pathname, closeSidebar]);

    return (
        <aside className="hidden lg:flex fixed top-16 left-0 bottom-0 w-[280px] bg-white border-r border-gray-100 flex-col py-6 px-4 z-40 transition-all overflow-y-auto scrollbar-hide">

            {/* 1. Profile / Brand Section */}
            <div className="mb-8 px-2">
                {session?.user ? (
                    <div className="flex items-center gap-3 bg-blue-50/50 p-3 rounded-2xl border border-blue-100">
                        <img
                            src={session.user.image || `https://ui-avatars.com/api/?name=${session.user.name}`}
                            alt="Profile"
                            className="w-10 h-10 rounded-full bg-white shadow-sm"
                        />
                        <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-gray-800 text-sm truncate">{session.user.name}</h4>
                            <p className="text-xs text-gray-500 truncate">{session.user.email}</p>
                        </div>
                    </div>
                ) : (
                    <div
                        onClick={() => setShowLoginModal(true)}
                        className="flex items-center gap-3 p-3 rounded-2xl border border-dashed border-gray-300 cursor-pointer hover:border-blue-300 hover:bg-blue-50 transition-colors"
                        title="Login to Access Features"
                    >
                        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                            <UserCheck className="w-5 h-5" />
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-700 text-sm">Guest User</h4>
                            <p className="text-xs text-blue-600 font-bold">Tap to Login</p>
                        </div>
                    </div>
                )}
            </div>

            {/* 2. Search - REMOVED */}

            {/* 3. Navigation */}
            <nav className="flex-1 space-y-2 px-1 mb-6">
                <h3 className="text-xs font-black text-gray-300 uppercase tracking-wider px-3 mb-3">Menu</h3>
                {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href || (item.href === '/' && pathname === '/following');
                    return (
                        <Link
                            key={item.label}
                            href={item.href}
                            className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-200 font-semibold text-[15px] group relative overflow-hidden ${isActive
                                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20 translate-x-1'
                                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                                }`}
                        >
                            <Icon className={`w-5 h-5 transition-colors relative z-10 ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-600'}`} />
                            <span className="relative z-10">{item.label}</span>

                            {/* Active decoration */}
                            {isActive && <div className="absolute right-0 top-0 bottom-0 w-1 bg-white/10" />}
                        </Link>
                    )
                })}
            </nav>

            {/* 4. Tags Section - RESTORED */}
            <div className="mb-6 px-3">
                <h3 className="text-xs font-black text-gray-300 uppercase tracking-wider mb-4">Tags</h3>
                <div className="flex flex-wrap gap-2">
                    {TAGS.map(tag => (
                        <Link
                            key={tag}
                            href={`/tag/${tag.toLowerCase()}`}
                            className="text-xs font-medium px-3 py-1.5 bg-gray-50 text-gray-600 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-colors"
                        >
                            #{tag}
                        </Link>
                    ))}
                </div>
            </div>

            {/* 5. Footer items */}
            <div className="mt-auto px-2 space-y-2 pt-6 border-t border-gray-100">
                {/* Dark Mode Toggle - REMOVED */}

                {session && (
                    <button
                        onClick={() => signOut()}
                        className="flex items-center gap-3 w-full px-4 py-3 rounded-2xl text-gray-500 hover:bg-red-50 hover:text-red-600 transition-colors group mt-2"
                    >
                        <div className="w-8 h-8 rounded-full bg-gray-100 group-hover:bg-red-100 flex items-center justify-center transition-colors">
                            <LogOut className="w-4 h-4 text-gray-400 group-hover:text-red-500" />
                        </div>
                        <span className="font-semibold text-sm">Logout</span>
                    </button>
                )}
            </div>
        </aside>
    );
}
