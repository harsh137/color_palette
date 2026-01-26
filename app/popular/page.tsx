import PaletteGrid from '../../components/PaletteGrid';
import { PALETTES } from '../../data/palettes';

function getPopularPalettes() {
    return [...PALETTES].sort((a, b) => b.likes - a.likes);
}

export default function PopularPage() {
    const palettes = getPopularPalettes();
    return <PaletteGrid palettes={palettes} />;
}
