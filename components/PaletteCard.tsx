"use client";

import { useRouter } from 'next/navigation';
import { Heart, Check, Trash2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Palette } from '../data/palettes';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { useAuthContext } from '../context/AuthContext';

export default function PaletteCard({ palette }: { palette: Palette }) {
    const router = useRouter();
    const { data: session, status, update } = useSession();
    // ... rest of component

    const [liked, setLiked] = useState(false);
    const [likesCount, setLikesCount] = useState(palette.likes);
    const [copiedColor, setCopiedColor] = useState<string | null>(null);

    // We need a way to trigger the Global Login Modal.
    // I will assume I'll update AuthContext to expose `setShowLoginModal`.
    const { setShowLoginModal } = useAuthContext();

    useEffect(() => {
        // Sync with session data
        if (session?.user) {
            //@ts-ignore
            const userLikes = session.user.likedPalettes || [];
            if (userLikes.includes(palette.id)) {
                setLiked(true);
                // Fix: If user likes it but count is 0, bump it to 1 to reflect reality
                setLikesCount(prev => prev === 0 ? 1 : prev);
            }
        }
    }, [session, palette.id]);

    const handleCopy = (color: string) => {
        navigator.clipboard.writeText(color);
        setCopiedColor(color);
        setTimeout(() => setCopiedColor(null), 1500);
    };

    const toggleLike = async (e: React.MouseEvent) => {
        e.stopPropagation();

        if (status !== 'authenticated') {
            setShowLoginModal(true);
            return;
        }

        // Optimistic update
        const newLikedState = !liked;
        setLiked(newLikedState);
        // Prevent negative likes
        setLikesCount(prev => newLikedState ? prev + 1 : Math.max(0, prev - 1));

        try {
            const res = await fetch('/api/palettes/like', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ paletteId: palette.id }),
            });

            if (!res.ok) {
                // Revert if error
                setLiked(!newLikedState);
                setLikesCount(prev => !newLikedState ? prev + 1 : Math.max(0, prev - 1));
            } else {
                // await update(); // Removed to prevent full page refresh/flicker
            }
        } catch (error) {
            console.error(error);
            setLiked(!newLikedState);
            setLikesCount(prev => !newLikedState ? prev + 1 : Math.max(0, prev - 1));
        }
    };


    // Basic type extension check (runtime safe)
    const isCustom = (palette as any).isCustom;
    const creatorId = (palette as any).creatorId;

    // All palettes (custom and regular) use the same URL format
    const href = `/palette/${palette.id}`;

    return (
        <div className="group relative flex flex-col pt-2 ">
            <div className="block rounded-t-[12px] overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 bg-white border border-gray-100/50 border-b-0 relative">
                {/* Custom Badge */}
                {isCustom && (
                    <div className="absolute top-2 right-2 z-10 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center shadow-md border-2 border-white">
                        <span className="text-white text-[10px] font-bold">C</span>
                    </div>
                )}

                {/* Colors Container - Stacked */}
                <div className="flex flex-col h-[180px] w-full cursor-pointer relative">
                    {(() => {
                        const getBrightness = (hex: string) => {
                            const r = parseInt(hex.substr(1, 2), 16);
                            const g = parseInt(hex.substr(3, 2), 16);
                            const b = parseInt(hex.substr(5, 2), 16);
                            return ((r * 299) + (g * 587) + (b * 114)) / 1000;
                        };
                        const sortedColors = [...palette.colors].sort((a, b) => getBrightness(a) - getBrightness(b));

                        return (
                            <>
                                {sortedColors.map((color, idx) => {
                                    const heightClass = idx === 0 ? "h-[35%]" : idx === 1 ? "h-[30%]" : idx === 2 ? "h-[20%]" : "h-[15%]";
                                    return (
                                        <div
                                            key={idx}
                                            className={`${heightClass} relative group/color`}
                                            style={{ backgroundColor: color }}
                                            onClick={(e) => { e.stopPropagation(); handleCopy(color); }}
                                        >
                                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/color:opacity-100 transition-opacity bg-black/10">
                                                <span className="text-white text-xs font-semibold uppercase tracking-wider font-mono">
                                                    {copiedColor === color ? <Check className="w-4 h-4" /> : color}
                                                </span>
                                            </div>
                                        </div>
                                    )
                                })}
                            </>
                        );
                    })()}
                </div>
            </div>

            {/* Meta Data Bar - Wrapped in Link for navigation */}
            <Link href={href} className="h-12 bg-white flex items-center justify-between px-3 rounded-b-[12px] border border-gray-100/50 border-t-0 shadow-sm hover:bg-gray-50 transition-colors">
                <button
                    onClick={(e) => { e.preventDefault(); toggleLike(e); }}
                    className={`flex items-center gap-1.5 px-2 py-1 rounded-md border border-gray-200/50 shadow-sm transition-all
                        ${liked ? 'text-red-500 border-red-100 bg-red-50/50' : 'text-gray-500 hover:text-gray-900'}
                    `}
                >
                    <Heart className={`w-3.5 h-3.5 ${liked ? 'fill-current' : ''}`} />
                    <span className="text-xs font-semibold">{likesCount}</span>
                </button>

                {/* Show Delete if Creator, else Date */}
                {/* Show Delete if Creator, else show Creator Name or Date */}
                {isCustom && session?.user?.email === creatorId ? (
                    <button
                        onClick={async (e) => {
                            e.preventDefault();
                            if (!confirm('Delete this palette?')) return;
                            try {
                                const res = await fetch(`/api/palettes/${palette.id}`, { method: 'DELETE' });
                                if (!res.ok) throw new Error('Failed to delete');
                                window.location.reload();
                            } catch (err) {
                                console.error(err);
                                alert("Failed to delete palette");
                            }
                        }}
                        className="p-1.5 text-gray-400 hover:text-red-600 transition-colors"
                        title="Delete Palette"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                ) : isCustom && creatorId ? (
                    <span className="text-gray-600 text-[10px] font-medium flex items-center gap-1">
                        <span className="text-gray-400">by</span>
                        <span className="text-gray-700 font-semibold">{creatorId.split('@')[0]}</span>
                    </span>
                ) : (
                    <span className="text-gray-400 text-[10px] font-medium">{palette.date}</span>
                )}
            </Link>

            {/* Tags overlay (Absolute to the whole card container) */}
            <div className="absolute top-4 left-0 -translate-y-full opacity-0 group-hover:opacity-100 group-hover:translate-y-[-4px] transition-all duration-300 pointer-events-none px-1">
                {/* Positioned above the card on hover */}
                {palette.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="inline-block bg-gray-600/90 text-white px-2 py-1 rounded-[4px] text-[10px] font-bold uppercase tracking-wider mr-1 shadow-sm backdrop-blur-sm">
                        {tag}
                    </span>
                ))}
            </div>
        </div >
    );
}
