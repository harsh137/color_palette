"use client";

import PaletteGrid from '../../components/PaletteGrid';
import { useEffect, useState } from 'react';

export default function CommunityPage() {
    const [palettes, setPalettes] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCommunityPalettes = async () => {
            try {
                const res = await fetch('/api/palettes/all');
                if (res.ok) {
                    const data = await res.json();
                    setPalettes(data);
                }
            } catch (error) {
                console.error('Failed to fetch community palettes:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchCommunityPalettes();
    }, []);

    if (loading) {
        return <div className="text-center py-20">Loading community palettes...</div>;
    }

    if (palettes.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center min-h-[60vh]">
                <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-6">
                    <span className="text-4xl">🌍</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">No community palettes yet</h3>
                <p className="text-gray-500 max-w-md mb-8">
                    Be the first to create and share a custom palette with the community!
                </p>
                <a
                    href="/create"
                    className="px-6 py-2 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition"
                >
                    Create Palette
                </a>
            </div>
        );
    }

    return (
        <div>
            <div className="mb-6 px-4 md:px-6">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Community Palettes</h1>
                <p className="text-gray-500">
                    Discover and save custom palettes created by our community
                </p>
            </div>
            <PaletteGrid palettes={palettes} />
        </div>
    );
}
