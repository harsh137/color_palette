export interface ColorData {
    hex: { value: string; clean: string };
    rgb: { value: string; r: number; g: number; b: number };
    hsl: { value: string; h: number; s: number; l: number };
    cmyk: { value: string; c: number; m: number; y: number; k: number };
    name: { value: string; closest_named_hex: string; exact_match_name: boolean; distance: number };
    image: { bare: string; named: string };
}

export async function fetchColorData(hex: string): Promise<ColorData | null> {
    const cleanHex = hex.replace('#', '');
    try {
        const res = await fetch(`https://www.thecolorapi.com/id?hex=${cleanHex}`, {
            next: { revalidate: 86400 } // Cache for 24 hours
        });
        if (!res.ok) return null;
        return await res.json();
    } catch (error) {
        console.error("Error fetching color data:", error);
        return null;
    }
}
