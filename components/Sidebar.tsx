'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sparkles, Trophy, Shuffle, Bookmark, UserCheck, Tag, Plus, X } from 'lucide-react';
import { useUI } from '../context/UIContext';
import { useEffect } from 'react';

const NAV_ITEMS = [
    { label: 'New', href: '/', icon: Sparkles },
    { label: 'Popular', href: '/popular', icon: Trophy },
    { label: 'Create', href: '/create', icon: Plus },
    { label: 'Random', href: '/random', icon: Shuffle },
    { label: 'Collection', href: '/collection', icon: Bookmark },
    { label: 'Following', href: '/following', icon: UserCheck },
];

const TAGS = ['Pastel', 'Vintage', 'Retro', 'Neon', 'Gold', 'Light', 'Cold', 'Warm', 'Summer', 'Spring'];

export default function Sidebar() {
    const pathname = usePathname();
    const { isSidebarOpen, closeSidebar } = useUI();

    // Close sidebar on route change (mobile)
    useEffect(() => {
        closeSidebar();
    }, [pathname, closeSidebar]);

    return (
        <>
            {/* Mobile Backdrop */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/20 z-40 lg:hidden backdrop-blur-sm"
                    onClick={closeSidebar}
                />
            )}

            <aside className={`
                fixed top-0 left-0 bottom-0 w-64 bg-white z-50 
                transform transition-transform duration-300 ease-in-out
                lg:translate-x-0 lg:top-16 lg:bg-transparent lg:z-0
                ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
                overflow-y-auto p-6 scrollbar-hide border-r border-gray-100 lg:border-none shadow-xl lg:shadow-none
            `}>
                {/* Mobile Header */}
                <div className="flex items-center justify-between mb-8 lg:hidden">
                    <span className="text-xl font-bold tracking-tight text-gray-800">Color Palette</span>
                    <button
                        onClick={closeSidebar}
                        className="p-2 -mr-2 hover:bg-gray-100 rounded-full text-gray-500"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <nav className="space-y-1 mb-8">
                    {NAV_ITEMS.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href || (item.href === '/' && pathname === '/following');

                        return (
                            <Link
                                key={item.label}
                                href={item.href}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-[15px] ${isActive
                                    ? 'bg-blue-50 text-blue-600'
                                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                                    }`}
                            >
                                <Icon className={`w-5 h-5 ${isActive ? 'text-blue-500' : 'text-gray-400'}`} />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                <div className="mb-4 px-4">
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Tags</h3>
                    <div className="flex flex-col gap-2">
                        {TAGS.map(tag => (
                            <Link key={tag} href={`/tag/${tag.toLowerCase()}`} className="text-sm text-gray-600 hover:text-blue-600 hover:underline block py-1">
                                {tag}
                            </Link>
                        ))}
                    </div>
                </div>
            </aside>
        </>
    );
}
