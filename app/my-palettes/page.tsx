"use client";

import PaletteGrid from '../../components/PaletteGrid';
import { useSession } from 'next-auth/react';
import { useAuthContext } from '../../context/AuthContext';
import { useEffect, useState } from 'react';

export default function MyPalettesPage() {
    const { data: session, status } = useSession();
    const { setShowLoginModal } = useAuthContext();
    const [customPalettes, setCustomPalettes] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUserPalettes = async () => {
            if (!session?.user?.email) {
                setLoading(false);
                return;
            }

            try {
                const timestamp = new Date().getTime();
                const res = await fetch(`/api/palettes/user?email=${encodeURIComponent(session.user.email)}&t=${timestamp}`);
                if (res.ok) {
                    const data = await res.json();
                    setCustomPalettes(data);
                }
            } catch (error) {
                console.error('Failed to fetch user palettes:', error);
            } finally {
                setLoading(false);
            }
        };

        if (status === 'authenticated') {
            fetchUserPalettes();
        } else if (status === 'unauthenticated') {
            setLoading(false);
        }
    }, [session?.user?.email, status]);

    if (status === 'loading' || loading) {
        return <div className="text-center py-20">Loading...</div>;
    }

    if (status === 'unauthenticated' || !session) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center min-h-[60vh]">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                    <span className="text-4xl">🎨</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Login to see your palettes</h3>
                <p className="text-gray-500 max-w-md mb-8">
                    Create and manage your custom color palettes.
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

    if (customPalettes.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center min-h-[60vh]">
                <div className="w-24 h-24 bg-purple-50 rounded-full flex items-center justify-center mb-6">
                    <span className="text-4xl">✨</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">No custom palettes yet</h3>
                <p className="text-gray-500 max-w-md mb-8">
                    Start creating your own unique color palettes!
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

    return <PaletteGrid palettes={customPalettes} />;
}
