"use client";

import { Search, Heart, User, LogOut, Menu, X, Info } from 'lucide-react';
import { useUI } from '../context/UIContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { useAuthContext } from '../context/AuthContext';
import { useState, useRef, useEffect, Suspense } from 'react';
import SearchBar from './SearchBar';

export default function Header() {
    const { data: session } = useSession();
    const { setShowLoginModal } = useAuthContext();
    const { toggleSidebar } = useUI();
    const router = useRouter();
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <header className="fixed top-0 left-0 w-full h-16 bg-white border-b border-gray-100 z-50 flex items-center justify-between px-4 md:px-6">
            <div className="flex items-center gap-4 md:gap-8 flex-1">
                <div className="flex items-center gap-4">
                    <Link
                        href="/"
                        className="flex items-center gap-2 group relative"
                        onMouseMove={(e) => {
                            const rect = e.currentTarget.getBoundingClientRect();
                            const x = e.clientX - rect.left;
                            const y = e.clientY - rect.top;
                            e.currentTarget.style.setProperty('--x', `${x}px`);
                            e.currentTarget.style.setProperty('--y', `${y}px`);
                        }}
                    >
                        <img src="/logo.png" alt="Color Palette" className="h-16 w-auto block transition-transform duration-300 group-hover:rotate-12" />
                        <span
                            className="text-2xl font-black tracking-normal uppercase text-transparent font-righteous drop-shadow-sm transition-all duration-75"
                            style={{
                                backgroundImage: 'radial-gradient(circle at var(--x, 50%) var(--y, 50%), #2563eb, #9333ea, #db2777)',
                                backgroundClip: 'text',
                                WebkitBackgroundClip: 'text',
                                backgroundSize: '150% 150%'
                            }}
                        >
                            Color Palette
                        </span>
                    </Link>
                </div>

                {/* Search Bar - Hidden on small mobile, visible on md+ */}
                <div className="hidden md:flex flex-1 justify-center max-w-2xl">
                    <Suspense fallback={<div className="w-full h-10 bg-gray-100 rounded-full animate-pulse" />}>
                        <SearchBar />
                    </Suspense>
                </div>
            </div>

            {/* Mobile Search Overlay */}
            {isSearchOpen && (
                <div className="fixed inset-0 bg-white z-[60] flex flex-col md:hidden overflow-y-auto">
                    <div className="flex items-start p-4 bg-white sticky top-0 z-10 border-b border-gray-100">
                        <div className="flex-1 mr-4 min-w-0">
                            <SearchBar />
                        </div>
                        <button
                            onClick={() => setIsSearchOpen(false)}
                            className="p-2 -mr-2 text-gray-500 hover:bg-gray-100 rounded-full shrink-0"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            )}

            {/* Right Actions */}
            <div className="flex items-center gap-2 md:gap-4">
                {/* Mobile Search Icon */}
                <button
                    onClick={() => setIsSearchOpen(true)}
                    className="md:hidden p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                    <Search className="w-5 h-5 text-gray-600" />
                </button>

                <Link href="/about" className="p-2 hover:bg-gray-100 rounded-full transition-colors hidden sm:block group" title="About">
                    <Info className="w-6 h-6 text-gray-600 group-hover:text-blue-600 transition-colors" />
                </Link>

                <Link href="/collection" className="p-2 hover:bg-gray-100 rounded-full transition-colors hidden sm:block group">
                    <Heart className="w-6 h-6 text-gray-600 group-hover:text-red-500 transition-colors" />
                </Link>

                {/* Profile/User */}
                {session?.user ? (
                    <div className="relative" ref={dropdownRef}>
                        <button
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                            title="Profile"
                        >
                            <img
                                src={session.user.image || "https://ui-avatars.com/api/?name=" + session.user.name}
                                alt="Profile"
                                className="w-8 h-8 rounded-full border border-gray-200"
                            />
                        </button>

                        {/* Dropdown Menu */}
                        {isDropdownOpen && (
                            <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-1 animate-fade-in-up">
                                <div className="px-4 py-3 border-b border-gray-100">
                                    <p className="text-sm font-semibold text-gray-800 truncate">{session.user.name}</p>
                                    <p className="text-xs text-gray-500 truncate">{session.user.email}</p>
                                </div>
                                <button
                                    onClick={() => signOut()}
                                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                                >
                                    <LogOut className="w-4 h-4" />
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                ) : (
                    <button
                        onClick={() => setShowLoginModal(true)}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                        title="Login"
                    >
                        <User className="w-6 h-6 text-gray-600" />
                    </button>
                )}
            </div>
        </header>
    );
}
