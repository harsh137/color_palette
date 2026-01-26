import PaletteGrid from '../components/PaletteGrid';
import { PALETTES } from '../data/palettes';

export default async function Home({
    searchParams,
}: {
    searchParams: Promise<{ q?: string }>;
}) {
    // Await params for Next.js 15 compatibility
    // Await params for Next.js 15 compatibility
    const params = await searchParams;
    const query = params.q?.toLowerCase() || '';

    // Split query into individual tags
    const searchTags = query.split(',').map(t => t.trim()).filter(Boolean);

    const filteredPalettes = searchTags.length > 0
        ? PALETTES.filter(p => {
            // Check if palette matches ALL search tags
            return searchTags.every(searchTag => {
                const isHex = searchTag.match(/^[0-9a-f]{3,6}$/i);
                if (isHex) {
                    return p.colors.some(c => c.toLowerCase().includes(searchTag));
                }
                // Match Tags or Color names in tags
                return p.tags.some(t => t.toLowerCase() === searchTag) ||
                    p.tags.some(t => t.toLowerCase().includes(searchTag));
            });
        }).reverse() // Reverse even when searching to show newest matches first
        : [...PALETTES].reverse(); // Reverse default view for "Newest First"

    return (
        <div className="flex flex-col gap-6">
            {searchTags.length > 0 && (
                <div className="text-xl font-bold text-gray-800 px-1">
                    Search results for <span className="text-blue-600">"{searchTags.join(', ')}"</span>
                </div>
            )}
            <PaletteGrid palettes={filteredPalettes} />
        </div>
    );
}

export const dynamic = 'force-dynamic';
