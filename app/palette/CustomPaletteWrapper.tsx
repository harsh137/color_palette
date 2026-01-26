"use client";

import { useEffect, useState } from 'react';
import PaletteDetail from '../../components/PaletteDetail';
import { Palette } from '../../data/palettes';

interface Props {
    userId: string;
    paletteId: string;
}

export default function CustomPaletteWrapper({ userId, paletteId }: Props) {
    const [palette, setPalette] = useState<Palette | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPalette = async () => {
            try {
                const res = await fetch(`/api/palettes/${paletteId}`);
                if (res.ok) {
                    const data = await res.json();
                    setPalette(data);
                } else {
                    setPalette(null);
                }
            } catch (e) {
                console.error("Failed to fetch palette", e);
            } finally {
                setLoading(false);
            }
        };

        if (paletteId) {
            fetchPalette();
        }
    }, [paletteId]);

    if (loading) return <div className="text-center py-20">Loading...</div>;

    if (!palette) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center">
                <h3 className="text-xl font-bold text-gray-800 mb-2">Palette not found</h3>
                <p className="text-gray-500">This custom palette may have been deleted or does not exist.</p>
            </div>
        );
    }

    return (
        <div className="max-w-[1200px] mx-auto pb-20">
            <div className="mb-6 flex items-center gap-2 text-sm text-gray-500">
                <span>User</span>
                <span>/</span>
                <span className="text-gray-900 font-medium">{decodeURIComponent(userId)}</span>
                <span>/</span>
                <span>Custom Palette</span>
            </div>

            <PaletteDetail palette={palette} />
        </div>
    );
}
