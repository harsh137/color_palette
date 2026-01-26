"use client";

import { Heart, Check } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Palette } from '../data/palettes';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { useAuthContext } from '../context/AuthContext';

export default function PaletteCard({ palette }: { palette: Palette }) {
    const { data: session, status, update } = useSession();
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
        setLikesCount(prev => newLikedState ? prev + 1 : prev - 1);

        try {
            const res = await fetch('/api/palettes/like', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ paletteId: palette.id }),
            });

            if (!res.ok) {
                // Revert if error
                setLiked(!newLikedState);
                setLikesCount(prev => !newLikedState ? prev + 1 : prev - 1);
            } else {
                // Force session update to reflect changes in Collection page
                await update();
            }
        } catch (error) {
            console.error(error);
            setLiked(!newLikedState);
            setLikesCount(prev => !newLikedState ? prev + 1 : prev - 1);
        }
    };


    // Basic type extension check (runtime safe)
    const isCustom = (palette as any).isCustom;
    const creatorId = (palette as any).creatorId;

    const href = isCustom && creatorId
        ? `/palette/${encodeURIComponent(creatorId)}/${palette.id}`
        : `/palette/${palette.id}`;

    return (
        <div className="group relative flex flex-col pt-2 ">
            {/* The visual card container - rounded with overflow hidden */}
            <Link href={href} className="block rounded-[12px] overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 bg-white border border-gray-100/50 relative">

                {/* Custom Badge */}
                {isCustom && (
                    <div className="absolute top-2 right-2 z-10 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center shadow-md border-2 border-white">
                        <span className="text-white text-[10px] font-bold">C</span>
                    </div>
                )}

                {/* Colors Container - Stacked */}
                <div className="flex flex-col h-[180px] w-full cursor-pointer relative">

                    {/* Prepare sorted colors (Deep/Dark to Light) */}
                    {(() => {
                        // Brightness Helper
                        const getBrightness = (hex: string) => {
                            const r = parseInt(hex.substr(1, 2), 16);
                            const g = parseInt(hex.substr(3, 2), 16);
                            const b = parseInt(hex.substr(5, 2), 16);
                            return ((r * 299) + (g * 587) + (b * 114)) / 1000;
                        };

                        // Sort Dark -> Light
                        const sortedColors = [...palette.colors].sort((a, b) => getBrightness(a) - getBrightness(b));

                        // Ratios: 35% - 30% - 20% - 15%
                        return (
                            <>
                                {/* Color 1 (Top - 35%) */}
                                <div
                                    className="h-[35%] relative group/color"
                                    style={{ backgroundColor: sortedColors[0] }}
                                    onClick={(e) => { e.preventDefault(); handleCopy(sortedColors[0]); }}
                                >
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/color:opacity-100 transition-opacity bg-black/10">
                                        <span className="text-white text-xs font-semibold uppercase tracking-wider font-mono">
                                            {copiedColor === sortedColors[0] ? <Check className="w-4 h-4" /> : sortedColors[0]}
                                        </span>
                                    </div>
                                </div>

                                {/* Color 2 (30%) */}
                                <div
                                    className="h-[30%] relative group/color"
                                    style={{ backgroundColor: sortedColors[1] }}
                                    onClick={(e) => { e.preventDefault(); handleCopy(sortedColors[1]); }}
                                >
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/color:opacity-100 transition-opacity bg-black/10">
                                        <span className="text-white text-xs font-semibold uppercase tracking-wider font-mono">
                                            {copiedColor === sortedColors[1] ? <Check className="w-4 h-4" /> : sortedColors[1]}
                                        </span>
                                    </div>
                                </div>

                                {/* Color 3 (20%) */}
                                <div
                                    className="h-[20%] relative group/color"
                                    style={{ backgroundColor: sortedColors[2] }}
                                    onClick={(e) => { e.preventDefault(); handleCopy(sortedColors[2]); }}
                                >
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/color:opacity-100 transition-opacity bg-black/10">
                                        <span className="text-white text-xs font-semibold uppercase tracking-wider font-mono">
                                            {copiedColor === sortedColors[2] ? <Check className="w-4 h-4" /> : sortedColors[2]}
                                        </span>
                                    </div>
                                </div>

                                {/* Color 4 (Bottom - 15%) */}
                                <div
                                    className="h-[15%] relative group/color"
                                    style={{ backgroundColor: sortedColors[3] }}
                                    onClick={(e) => { e.preventDefault(); handleCopy(sortedColors[3]); }}
                                >
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/color:opacity-100 transition-opacity bg-black/10">
                                        <span className="text-white text-[10px] font-semibold uppercase tracking-wider font-mono">
                                            {copiedColor === sortedColors[3] ? <Check className="w-3 h-3" /> : sortedColors[3]}
                                        </span>
                                    </div>
                                </div>
                            </>
                        );
                    })()}
                </div>

                {/* Meta Data Bar (White background, below colors) */}
                <div className="h-12 bg-white flex items-center justify-between px-3">
                    <button
                        onClick={(e) => { e.preventDefault(); toggleLike(e); }}
                        className={`flex items-center gap-1.5 px-2 py-1 rounded-md border border-gray-200/50 shadow-sm transition-all
                            ${liked ? 'text-red-500 border-red-100 bg-red-50/50' : 'text-gray-500 hover:text-gray-900'}
                        `}
                    >
                        <Heart className={`w-3.5 h-3.5 ${liked ? 'fill-current' : ''}`} />
                        <span className="text-xs font-semibold">{likesCount}</span>
                    </button>

                    <span className="text-gray-400 text-[10px] font-medium">{palette.date}</span>
                </div>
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
