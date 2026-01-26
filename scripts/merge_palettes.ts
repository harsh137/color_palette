
import fs from 'fs';
import path from 'path';
import { PALETTES } from '../data/palettes';

// Define the type to match the existing file
interface Palette {
    id: string;
    colors: string[];
    likes: number;
    date: string;
    tags: string[];
}

const COLOUR_JSON_PATH = path.join(__dirname, '../colour.json');
const TARGET_PATH = path.join(__dirname, '../data/palettes.ts');

async function merge() {
    console.log(`Loading existing palettes: ${PALETTES.length}`);

    let newPalettes: Palette[] = [];
    try {
        const fileContent = fs.readFileSync(COLOUR_JSON_PATH, 'utf8');
        newPalettes = JSON.parse(fileContent);
        console.log(`Loaded scraped palettes: ${newPalettes.length}`);
    } catch (e: any) {
        console.error(`Error reading colour.json: ${e.message}`);
        process.exit(1);
    }

    // Create a Set of existing signatures to check duplicates
    // Signature: colors joined by ',' (case insensitive just in case)
    const existingSignatures = new Set<string>();

    PALETTES.forEach(p => {
        existingSignatures.add(p.colors.map(c => c.toUpperCase()).join(','));
    });

    const mergedList = [...PALETTES];
    let addedCount = 0;
    let duplicateCount = 0;

    // Start ID counter for NEW items from the last existing ID
    // Assuming existing IDs are numeric strings
    let nextId = 1;
    if (PALETTES.length > 0) {
        const maxId = Math.max(...PALETTES.map(p => parseInt(p.id, 10) || 0));
        nextId = maxId + 1;
    }

    for (const p of newPalettes) {
        const signature = p.colors.map(c => c.toUpperCase()).join(',');

        if (existingSignatures.has(signature)) {
            duplicateCount++;
            continue;
        }

        // It's unique!
        existingSignatures.add(signature);

        // Assign new sequential ID
        const newPalette = {
            ...p,
            id: nextId.toString()
        };

        mergedList.push(newPalette);
        addedCount++;
        nextId++;
    }

    console.log(`Merged stats:`);
    console.log(`- Existing: ${PALETTES.length}`);
    console.log(`- Scraped: ${newPalettes.length}`);
    console.log(`- Added: ${addedCount}`);
    console.log(`- Duplicates skipped: ${duplicateCount}`);
    console.log(`- Total: ${mergedList.length}`);

    // Generate output file content
    // We recreate the file structure manually to preserve the Interface definition

    const fileContent = `export interface Palette {
    id: string;
    colors: string[]; // [top, mid-top, mid-bottom, bottom(base)]
    likes: number;
    date: string;
    tags: string[];
}

export const PALETTES: Palette[] = ${JSON.stringify(mergedList, null, 4)};
`;

    // Determine if we want to try to unquote keys to look like the original?
    // Regex replace to unquote keys "key": value -> key: value
    // Only for known keys to be safe: id, colors, likes, date, tags

    const formattedContent = fileContent.replace(/"(id|colors|likes|date|tags)":/g, '$1:');

    fs.writeFileSync(TARGET_PATH, formattedContent);
    console.log(`Successfully wrote to ${TARGET_PATH}`);
}

merge();
