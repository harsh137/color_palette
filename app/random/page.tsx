"use client"; // Client component to avoid hydration mismatch on random

import PaletteGrid from '../../components/PaletteGrid';
import { PALETTES } from '../../data/palettes';
import { useEffect, useState } from 'react';
import { Palette } from '../../data/palettes';

export default function RandomPage() {
    const [palettes, setPalettes] = useState<Palette[]>([]);

    useEffect(() => {
        // Shuffle on mount
        const shuffled = [...PALETTES].sort(() => 0.5 - Math.random());
        setPalettes(shuffled);
    }, []);

    return <PaletteGrid palettes={palettes} />;
}
