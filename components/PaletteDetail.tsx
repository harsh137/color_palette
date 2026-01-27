"use client";

import { Heart, Share2, Download, Link as LinkIcon, Check, Loader2 } from 'lucide-react';
import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { useAuthContext } from '../context/AuthContext';
import { Palette } from '../data/palettes';
import { fetchColorData, ColorData } from '../lib/colorApi';

export default function PaletteDetail({ palette }: { palette: Palette }) {
    const [copiedHex, setCopiedHex] = useState<string | null>(null);

    // Authentication & Likes
    const { data: session, status, update } = useSession();
    const { setShowLoginModal } = useAuthContext();
    const [liked, setLiked] = useState(false);
    const [likesCount, setLikesCount] = useState(palette.likes);
    const [linkCopied, setLinkCopied] = useState(false);

    // Color API Data
    const [activeColor, setActiveColor] = useState<string | null>(null);
    const [colorDetails, setColorDetails] = useState<Record<string, ColorData>>({});
    const [loadingColor, setLoadingColor] = useState(false);

    // Sync initial state
    useEffect(() => {
        setLikesCount(palette.likes);
    }, [palette.likes]);

    useEffect(() => {
        if (session?.user) {
            // @ts-ignore
            const userLikes = session.user.likedPalettes || [];
            if (userLikes.includes(palette.id)) {
                setLiked(true);
            } else {
                setLiked(false);
            }
        }
    }, [session, palette.id]);

    const handleCopy = (text: string) => {
        navigator.clipboard.writeText(text);
        setCopiedHex(text);
        setTimeout(() => setCopiedHex(null), 1500);
    };

    const handleLink = () => {
        if (typeof window !== 'undefined') {
            navigator.clipboard.writeText(window.location.href);
            setLinkCopied(true);
            setTimeout(() => setLinkCopied(false), 2000);
        }
    };

    const handleDownload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 600;
        canvas.height = 800;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const getBrightness = (hex: string) => {
            const r = parseInt(hex.slice(1, 3), 16);
            const g = parseInt(hex.slice(3, 5), 16);
            const b = parseInt(hex.slice(5, 7), 16);
            return ((r * 299) + (g * 587) + (b * 114)) / 1000;
        };
        const sortedColors = [...palette.colors].sort((a, b) => getBrightness(a) - getBrightness(b));

        const heights = [0.4, 0.3, 0.15, 0.15];
        let currentY = 0;

        sortedColors.forEach((color, index) => {
            const h = 800 * heights[index];
            ctx.fillStyle = color;
            ctx.fillRect(0, currentY, 600, h);
            currentY += h;
        });

        const link = document.createElement('a');
        link.download = `palette-${palette.id}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
    };

    const toggleLike = async () => {
        if (status !== 'authenticated') {
            setShowLoginModal(true);
            return;
        }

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
                setLiked(!newLikedState);
                setLikesCount(prev => !newLikedState ? prev + 1 : prev - 1);
            } else {
                await update();
            }
        } catch (error) {
            console.error(error);
            setLiked(!newLikedState);
            setLikesCount(prev => !newLikedState ? prev + 1 : prev - 1);
        }
    };

    const fetchColorInfo = useCallback(async (hex: string) => {
        if (colorDetails[hex]) return; // Already fetched

        setLoadingColor(true);
        const data = await fetchColorData(hex);
        if (data) {
            setColorDetails(prev => ({ ...prev, [hex]: data }));
        }
        setLoadingColor(false);
    }, [colorDetails]);

    // Format helpers
    const getBrightness = (hex: string) => {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        return ((r * 299) + (g * 587) + (b * 114)) / 1000;
    };
    const sortedColors = [...palette.colors].sort((a, b) => getBrightness(a) - getBrightness(b));

    return (
        <div className="max-w-[1600px] mx-auto pt-6 px-4">

            <div className="flex flex-col lg:flex-row gap-8">

                {/* Main Content (Center) */}
                <div className="flex-1 w-full max-w-2xl mx-auto">

                    {/* Top Ad Placeholder */}
                    <div className="w-full h-[90px] bg-gray-100 rounded-xl mb-6 flex items-center justify-center border border-dashed border-gray-300">
                        <span className="text-gray-400 font-medium">Sponsored Ad (Top)</span>
                    </div>

                    {/* Palette Visualization */}
                    <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 mb-8">
                        {/* Large Color Stack */}
                        <div className="h-[400px] flex flex-col" onMouseLeave={() => setActiveColor(null)}>
                            {sortedColors.map((color, index) => (
                                <div
                                    key={index}
                                    className="relative group flex-1 w-full"
                                    style={{ backgroundColor: color, height: index === 0 ? '40%' : index === 1 ? '30%' : index === 2 ? '15%' : '15%' }}
                                    onMouseEnter={() => {
                                        setActiveColor(color);
                                        fetchColorInfo(color);
                                    }}
                                >
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/10 cursor-pointer"
                                        onClick={() => handleCopy(color)}
                                    >
                                        <span className="text-white font-mono font-bold text-lg">
                                            {copiedHex === color ? "COPIED" : color}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Color Details Info Panel */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8 min-h-[120px]">
                        {activeColor ? (
                            <div className="animate-in fade-in slide-in-from-top-2 duration-200">
                                <div className="flex items-center gap-4 mb-2">
                                    <div className="w-12 h-12 rounded-lg shadow-sm" style={{ backgroundColor: activeColor }}></div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800">
                                            {colorDetails[activeColor]?.name.value || <span className="animate-pulse bg-gray-200 rounded text-transparent">Loading Name</span>}
                                        </h3>
                                        <p className="text-gray-500 text-sm font-mono">{activeColor}</p>
                                    </div>
                                </div>
                                {colorDetails[activeColor] && (
                                    <div className="grid grid-cols-3 gap-4 mt-4 text-xs font-mono text-gray-600">
                                        <div className="bg-gray-50 p-2 rounded">
                                            <span className="block text-gray-400 mb-1">RGB</span>
                                            {colorDetails[activeColor].rgb.value}
                                        </div>
                                        <div className="bg-gray-50 p-2 rounded">
                                            <span className="block text-gray-400 mb-1">HSL</span>
                                            {colorDetails[activeColor].hsl.value}
                                        </div>
                                        <div className="bg-gray-50 p-2 rounded">
                                            <span className="block text-gray-400 mb-1">CMYK</span>
                                            {colorDetails[activeColor].cmyk.value}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="animate-in fade-in duration-200">
                                <h3 className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wider">Palette Colors</h3>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    {palette.colors.map((color) => (
                                        <div key={color} className="flex items-center gap-2 group cursor-pointer" onClick={() => handleCopy(color)}>
                                            <div className="w-8 h-8 rounded-lg shadow-sm border border-gray-100" style={{ backgroundColor: color }} />
                                            <span className="font-mono text-gray-600 text-sm group-hover:text-gray-900">{color}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Action Bar & Info */}
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">

                        {/* Actions */}
                        <div className="grid grid-cols-3 gap-2 w-full md:w-auto md:flex md:gap-4">
                            <button
                                onClick={toggleLike}
                                className={`flex items-center justify-center gap-2 px-3 md:px-6 py-3 rounded-xl border transition-all font-medium shadow-sm ${liked
                                    ? 'border-red-200 bg-red-50 text-red-600'
                                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-700'
                                    }`}
                            >
                                <Heart className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
                                <span className="text-sm md:text-base">{likesCount}</span>
                            </button>
                            <button
                                onClick={handleDownload}
                                className="flex items-center justify-center gap-2 px-3 md:px-6 py-3 rounded-xl border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all font-medium text-gray-700 shadow-sm"
                            >
                                <Download className="w-5 h-5" />
                                <span className="text-sm md:text-base">Image</span>
                            </button>
                            <button
                                onClick={handleLink}
                                className="flex items-center justify-center gap-2 px-3 md:px-6 py-3 rounded-xl border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all font-medium text-gray-700 shadow-sm"
                            >
                                {linkCopied ? <Check className="w-5 h-5 text-green-600" /> : <LinkIcon className="w-5 h-5" />}
                                <span className="text-sm md:text-base">{linkCopied ? 'Linked!' : 'Link'}</span>
                            </button>
                        </div>

                        {/* Date */}
                        <span className="text-gray-400 font-medium">{palette.date}</span>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap justify-center gap-2 mb-12">
                        {palette.tags.map(tag => (
                            <Link
                                key={tag}
                                href={`/tag/${tag}`}
                                className="px-4 py-2 rounded-full bg-gray-100 text-gray-600 font-medium text-sm hover:bg-gray-200 transition-colors"
                            >
                                {tag}
                            </Link>
                        ))}
                    </div>

                </div>

                {/* Sidebar (Right) - Ads & Sponsored Removed */}
                {/* <div className="hidden"></div> */}

            </div>
        </div>
    );
}
