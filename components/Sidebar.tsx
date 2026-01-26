"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sparkles, Trophy, Shuffle, Bookmark, UserCheck, Tag, Plus } from 'lucide-react';

const NAV_ITEMS = [
    { label: 'New', href: '/', icon: Sparkles }, // New is now Home
    { label: 'Popular', href: '/popular', icon: Trophy },
    { label: 'Create', href: '/create', icon: Plus }, // Custom Builder
    { label: 'Random', href: '/random', icon: Shuffle },
    { label: 'Collection', href: '/collection', icon: Bookmark },
    { label: 'Following', href: '/following', icon: UserCheck },
];

const TAGS = ['Pastel', 'Vintage', 'Retro', 'Neon', 'Gold', 'Light', 'Cold', 'Warm', 'Summer', 'Spring'];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="hidden lg:block w-64 fixed left-0 top-16 bottom-0 overflow-y-auto p-6 scrollbar-hide">
            <nav className="space-y-1 mb-8">
                {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href || (item.href === '/' && pathname === '/following'); // Handle root/following logic

                    return (
                        <Link
                            key={item.label}
                            href={item.href}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-[15px] ${isActive
                                ? 'bg-white shadow-sm text-blue-600'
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
    );
}
