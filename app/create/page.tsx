"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Save, RotateCcw } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useAuthContext } from '../../context/AuthContext';

export default function CreatePalettePage() {
    const router = useRouter();
    const { data: session, status } = useSession();
    const { setShowLoginModal } = useAuthContext();

    const [colors, setColors] = useState<string[]>(['#ffffff', '#e0e0e0', '#bdbdbd', '#757575']);
    const [activeColorIndex, setActiveColorIndex] = useState<number>(0);

    // Protect route
    if (status === 'loading') {
        return <div className="text-center py-20">Loading...</div>;
    }

    if (status === 'unauthenticated' || !session) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center min-h-[60vh] max-w-4xl mx-auto px-4">
                <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-6">
                    <span className="text-4xl">🎨</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Login to create palettes</h3>
                <p className="text-gray-500 max-w-md mb-8">
                    Join the community to create, save, and share your own custom color palettes.
                </p>
                <button
                    onClick={() => setShowLoginModal(true)}
                    className="px-6 py-2 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition"
                >
                    Login to Create
                </button>
            </div>
        );
    }

    const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newColors = [...colors];
        newColors[activeColorIndex] = e.target.value;
        setColors(newColors);
    };

    const handleHexChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        // Simple validation or just let them type. 
        // Best to just update if it looks kinda valid or let color input handle sync
        if (val.startsWith('#') && val.length <= 7) {
            const newColors = [...colors];
            newColors[activeColorIndex] = val;
            setColors(newColors);
        }
    };

    const generateRandom = () => {
        const randomColor = () => '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
        setColors([randomColor(), randomColor(), randomColor(), randomColor()]);
    };

    const savePalette = async () => {
        // Mock ID generation
        const paletteId = 'custom-' + Date.now();
        // Since we are protected, session.user.email is guaranteed to exist (or we use fallback but logic holds)
        const userId = session?.user?.email;

        if (!userId) {
            setShowLoginModal(true);
            return;
        }

        const newPalette = {
            id: paletteId,
            colors: colors,
            creatorId: userId,
            tags: ['Custom'],
        };

        try {
            const res = await fetch('/api/palettes/create', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newPalette)
            });

            if (res.ok) {
                router.push(`/palette/${encodeURIComponent(userId)}/${paletteId}`);
            } else {
                alert('Failed to save palette');
            }
        } catch (e) {
            console.error(e);
            alert('Error saving palette');
        }
    };

    return (
        <div className="max-w-4xl mx-auto py-6 md:py-10 px-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 md:mb-8">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Create Palette</h1>
                <div className="flex gap-3">
                    <button
                        onClick={generateRandom}
                        className="flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 rounded-lg text-gray-700 hover:bg-gray-200 font-medium transition-colors text-sm md:text-base"
                    >
                        <RotateCcw className="w-4 h-4" />
                        Random
                    </button>
                    <button
                        onClick={savePalette}
                        className="flex items-center justify-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-md transition-colors text-sm md:text-base"
                    >
                        <Save className="w-4 h-4" />
                        Save
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {/* Preview Block */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col gap-4 h-[500px]">
                    {colors.map((color, index) => (
                        <div
                            key={index}
                            onClick={() => setActiveColorIndex(index)}
                            className={`flex-1 rounded-xl cursor-pointer transition-all duration-200 relative group ${activeColorIndex === index ? 'ring-4 ring-blue-500/20 scale-[1.02]' : 'hover:scale-[1.01]'}`}
                            style={{ backgroundColor: color }}
                        >
                            <span className="absolute bottom-2 left-4 text-xs font-mono uppercase bg-black/20 text-white px-2 py-1 rounded backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                                {color}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Editor Controls */}
                <div className="flex flex-col gap-6">
                    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                        <h3 className="text-lg font-semibold mb-4 text-gray-700">Edit Color {activeColorIndex + 1}</h3>

                        <div className="flex items-center gap-4 mb-6">
                            <div
                                className="w-20 h-20 rounded-xl shadow-inner border border-gray-200"
                                style={{ backgroundColor: colors[activeColorIndex] }}
                            />
                            <div className="flex-1">
                                <label className="block text-sm font-medium text-gray-500 mb-1">Color Picker</label>
                                <input
                                    type="color"
                                    value={colors[activeColorIndex]}
                                    onChange={handleColorChange}
                                    className="w-full h-10 rounded cursor-pointer"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-500 mb-1">Hex Code</label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">#</span>
                                <input
                                    type="text"
                                    value={colors[activeColorIndex].replace('#', '')}
                                    onChange={(e) => handleHexChange({ target: { value: '#' + e.target.value.replace('#', '') } } as any)}
                                    className="w-full pl-8 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono uppercase"
                                    maxLength={7}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="bg-blue-50 rounded-xl p-4 text-sm text-blue-700">
                        <p>💡 Tip: Click on any color bar on the left to select it for editing.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
