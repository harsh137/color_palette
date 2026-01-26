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

    // CASE 1: Standard Palette -> /palette/[id]
    if (slug.length === 1) {
        const id = slug[0];
        const palette = PALETTES.find(p => p.id === id);

        if (!palette) {
            return <div className="p-10 text-center">Palette not found</div>;
        }

        return <PaletteDetail palette={palette} />;
    }

    // CASE 2: Custom Palette -> /palette/[userId]/[paletteId]
    if (slug.length >= 2) {
        const userId = slug[0];
        const paletteId = slug[1];

        return <CustomPaletteWrapper userId={userId} paletteId={paletteId} />;
    }

    return <div className="p-10 text-center">Invalid URL</div>;
}
