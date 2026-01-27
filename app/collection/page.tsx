"use client";

import PaletteGrid from '../../components/PaletteGrid';
import { useSession } from 'next-auth/react';
import { PALETTES } from '../../data/palettes';
import { useAuthContext } from '../../context/AuthContext';
import { useEffect, useState, useRef } from 'react';

export default function CollectionPage() {
    const { data: session, status, update } = useSession();
    const { setShowLoginModal } = useAuthContext();
    const hasSyncSession = useRef(false);

    // Sync session on mount to ensure we have latest likes
    useEffect(() => {
        if (status === 'authenticated' && !hasSyncSession.current) {
            update();
            hasSyncSession.current = true;
        }
    }, [status, update]);

    // Load custom palettes from localStorage
    const [customPalettes, setCustomPalettes] = useState<any[]>([]);

    // Find IDs that are NOT in global (must be custom)
    //@ts-ignore
    const userLikes = (session?.user?.likedPalettes as string[]) || [];

    useEffect(() => {
        const fetchCustom = async () => {
            if (!session?.user?.email) return;

            // 1. Fetch created by user
            const createdRes = await fetch(`/api/palettes/user?email=${encodeURIComponent(session.user.email)}`);
            const createdData = createdRes.ok ? await createdRes.json() : [];

            // 2. Fetch liked custom IDs (that might not be created by user)
            const customLikedIds = userLikes.filter(id => !PALETTES.find(p => p.id === id));

            // Prevent duplicate fetching if custom ID is already in "createdData"
            const idsToFetch = customLikedIds.filter(id => !createdData.find((p: any) => p.id === id));

            let likedCustomData: any[] = [];
            if (idsToFetch.length > 0) {
                const batchRes = await fetch(`/api/palettes/batch?ids=${idsToFetch.join(',')}`);
                likedCustomData = batchRes.ok ? await batchRes.json() : [];
            }

            // Merge unique
            const merged = new Map();
            [...createdData, ...likedCustomData].forEach(p => merged.set(p.id, p));

            setCustomPalettes(Array.from(merged.values()));
        };

        if (session?.user) {
            fetchCustom();
        }
    }, [session?.user?.email, userLikes.join(',')]);

    useEffect(() => {
        if (status === 'unauthenticated') {
            // Optional: redirect or show login
        }
    }, [status]);

    if (status === 'loading') {
        return <div className="text-center py-20">Loading...</div>;
    }

    if (status === 'unauthenticated' || !session) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center min-h-[60vh]">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                    <span className="text-4xl">🔒</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Login to see your collection</h3>
                <p className="text-gray-500 max-w-md mb-8">
                    Save your favorite palettes and access them here anytime.
                </p>
                <button
                    onClick={() => setShowLoginModal(true)}
                    className="px-6 py-2 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition"
                >
                    Login
                </button>
            </div>
        );
    }



    // Filter global palettes by liked IDs
    const globalLiked = PALETTES.filter(p => userLikes.includes(p.id));

    // customPalettes is already loaded via hook at top
    const likedPalettes = [...customPalettes, ...globalLiked];

    if (likedPalettes.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center min-h-[60vh]">
                <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-6">
                    <span className="text-4xl">📂</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Your collection is empty</h3>
                <p className="text-gray-500 max-w-md">
                    Start liking palettes to add them to your collection.
                </p>
            </div>
        );
    }

    return <PaletteGrid palettes={likedPalettes} />;
}
