import PaletteGrid from '../../components/PaletteGrid';
import { PALETTES } from '../../data/palettes';

function getNewPalettes() {
    // Mock sort: simple reverse or assuming the bottom of the list is newer
    // For this clone, let's just reverse the list to show "different" data than Home
    return [...PALETTES].reverse();
}

export default function NewPage() {
    const palettes = getNewPalettes();
    return <PaletteGrid palettes={palettes} />;
}
