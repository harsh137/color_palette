import { PALETTES } from '../../../data/palettes';
import PaletteDetail from '../../../components/PaletteDetail';
import CustomPaletteWrapper from '../CustomPaletteWrapper';
import { Metadata } from 'next';

interface Props {
    params: Promise<{ slug: string[] }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;

    // Standard Palette Case
    if (slug.length === 1) {
        const id = slug[0];
        const palette = PALETTES.find(p => p.id === id);

        if (!palette) return { title: 'Palette Not Found' };

        return {
            title: `Color Palette ${palette.id} - ColorHunt Clone`,
            description: `Color palette with hex codes: ${palette.colors.join(', ')}. Tags: ${palette.tags.join(', ')}`,
        };
    }

    // Custom Palette Case
    if (slug.length >= 2) {
        return {
            title: 'Custom Palette - ColorHunt Clone',
            description: 'A custom color palette created by a user.',
        };
    }

    return { title: 'Not Found' };
}

export default async function PalettePage({ params }: Props) {
    const { slug } = await params;

    // Get the palette ID (first slug segment)
    const id = slug[0];

    // CASE 1: Try to find in standard palettes
    const palette = PALETTES.find(p => p.id === id);

    if (palette) {
        return <PaletteDetail palette={palette} />;
    }

    // CASE 2: Not found in standard palettes, try custom palettes
    // This handles custom palettes with just /palette/[id]
    return <CustomPaletteWrapper userId="" paletteId={id} />;
}
