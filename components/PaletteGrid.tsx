"use client";

import { useState, useEffect, useRef, useCallback } from 'react';
import PaletteCard from './PaletteCard';
import { Palette } from '../data/palettes';
import { Loader2 } from 'lucide-react';

const INITIAL_LOAD = 30;
const LOAD_MORE_COUNT = 30;

export default function PaletteGrid({ palettes }: { palettes: Palette[] }) {
    const [visibleCount, setVisibleCount] = useState(INITIAL_LOAD);
    const observerRef = useRef<IntersectionObserver | null>(null);
    const loadMoreRef = useRef<HTMLDivElement>(null);

    const visiblePalettes = palettes.slice(0, visibleCount);
    const hasMore = visibleCount < palettes.length;

    const handleObserver = useCallback((entries: IntersectionObserverEntry[]) => {
        const target = entries[0];
        if (target.isIntersecting && hasMore) {
            setVisibleCount((prev) => Math.min(prev + LOAD_MORE_COUNT, palettes.length));
        }
    }, [hasMore, palettes.length]);

    useEffect(() => {
        const option = {
            root: null,
            rootMargin: "20px",
            threshold: 0
        };
        const observer = new IntersectionObserver(handleObserver, option);
        observerRef.current = observer;

        if (loadMoreRef.current) {
            observer.observe(loadMoreRef.current);
        }

        return () => {
            if (observerRef.current) observerRef.current.disconnect();
        }
    }, [handleObserver]);

    if (palettes.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="text-6xl mb-4">🎨</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">No palettes found</h3>
                <p className="text-gray-500 max-w-sm">
                    Try adjusting your filters or check back later for new inspiration.
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-8 pb-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
                {visiblePalettes.map((palette) => (
                    <PaletteCard key={palette.id} palette={palette} />
                ))}
            </div>

            {hasMore && (
                <div ref={loadMoreRef} className="flex justify-center py-4">
                    <Loader2 className="w-6 h-6 animate-spin text-gray-400" />
                </div>
            )}
        </div>
    );
}
