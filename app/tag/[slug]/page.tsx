import { PALETTES } from '../../../data/palettes';
import PaletteGrid from '../../../components/PaletteGrid';

// Fix for Next.js 15 App Router dynamic params
export default async function TagPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const tag = slug.toLowerCase();

    // Filter palettes that include the tag
    const filteredPalettes = PALETTES.filter(p =>
        p.tags.some(t => t.toLowerCase() === tag)
    );

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800 capitalize mb-2">{tag} Color Palettes</h1>
                <p className="text-gray-500">Curated color palettes tagged with {tag}.</p>
            </div>
            <PaletteGrid palettes={filteredPalettes} />
        </div>
    );
}
