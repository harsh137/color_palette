import PaletteGrid from '../../components/PaletteGrid';
import { PALETTES } from '../../data/palettes';


function getNewPalettes() {
    // Randomize the palettes array
    return [...PALETTES].sort(() => Math.random() - 0.5);
}

export default function NewPage() {
    const palettes = getNewPalettes();
    return <PaletteGrid palettes={palettes} />;
}

