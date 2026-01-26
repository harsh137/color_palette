const fs = require('fs');
const https = require('https');
const path = require('path');

const COLOUR_FILE = path.join(__dirname, '../colour.json');
const CACHE_FILE = path.join(__dirname, 'color_name_cache.json');

// Load palettes
let palettes = [];
try {
    palettes = JSON.parse(fs.readFileSync(COLOUR_FILE, 'utf8'));
} catch (e) {
    console.error("Could not load colour.json:", e.message);
    process.exit(1);
}

// Load cache
let colorCache = {};
if (fs.existsSync(CACHE_FILE)) {
    try {
        colorCache = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8'));
    } catch (e) {
        console.error("Invalid cache file, starting fresh.");
    }
}

function fetchColorName(hex) {
    return new Promise((resolve, reject) => {
        const cleanHex = hex.replace('#', '');
        const url = `https://www.thecolorapi.com/id?hex=${cleanHex}`;

        const req = https.get(url, (res) => {
            let body = '';
            res.on('data', chunk => body += chunk);
            res.on('end', () => {
                if (res.statusCode === 200) {
                    try {
                        const data = JSON.parse(body);
                        resolve(data.name.value); // "Red", "Blue", etc. or "Cerulean"
                    } catch (e) {
                        resolve(null);
                    }
                } else {
                    resolve(null); // Fail gracefully
                }
            });
        });

        req.on('error', (e) => resolve(null));
    });
}

function save() {
    fs.writeFileSync(COLOUR_FILE, JSON.stringify(palettes, null, 2));
    fs.writeFileSync(CACHE_FILE, JSON.stringify(colorCache, null, 2));
    console.log(`Saved progress. Processed ${count} palettes.`);
}

let count = 0;

async function processPalettes() {
    console.log(`Processing ${palettes.length} palettes...`);

    // Collect all unique hex codes
    const uniqueColors = new Set();
    palettes.forEach(p => p.colors.forEach(c => uniqueColors.add(c)));
    console.log(`Found ${uniqueColors.size} unique colors.`);

    // We iterate palettes, but we use cache to avoid refetching
    // To go faster, we fetch missing colors logic could be better, 
    // but iterating palettes is fine if we check cache first.

    const startTime = Date.now();

    for (let i = 0; i < palettes.length; i++) {
        const palette = palettes[i];
        let changed = false;

        // Ensure tags is array
        if (!Array.isArray(palette.tags)) palette.tags = [];
        const currentTags = new Set(palette.tags.map(t => t.toLowerCase()));

        for (const color of palette.colors) {
            let name = colorCache[color];

            if (!name) {
                // Fetch
                // Rate limit handling: thecolorapi not specified but let's be kind
                await new Promise(r => setTimeout(r, 50)); // 20 req/s roughly
                name = await fetchColorName(color);

                if (name) {
                    colorCache[color] = name;
                    process.stdout.write(`\rFetched ${color} -> ${name}   `);
                } else {
                    // If failed, maybe skip or retry? 
                    // process.stdout.write(`\rFailed ${color}   `);
                }
            }

            if (name) {
                // Add to tags if not present
                // Cleaning name: "Blue Ribbon" -> "Blue Ribbon"? 
                // User said "give the colour name... and add the tags"
                // Usually tags are single words or short phrases.
                // Should we lowercase it? The existing tags are lowercase.
                const tagName = name.toLowerCase();
                if (!currentTags.has(tagName)) {
                    palette.tags.push(tagName);
                    currentTags.add(tagName);
                    changed = true;
                }
            }
        }

        if (changed) {
            count++;
        }

        if (i % 20 === 0) {
            process.stdout.write(`\rProgress: ${i}/${palettes.length} - Updated: ${count}`);
            if (i % 100 === 0) save();
        }
    }

    save();
    console.log(`\nDone. Enriched ${count} palettes.`);
}

processPalettes();
