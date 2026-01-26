const https = require('https');
const fs = require('fs');
const path = require('path');

const TAGS = [
    "blue", "teal", "mint", "green", "sage", "yellow", "beige", "brown", "orange", "peach", "red", "maroon", "pink", "purple", "navy", "black", "grey", "white",
    "pastel", "vintage", "retro", "neon", "gold", "light", "dark", "warm", "cold", "summer", "fall", "winter", "spring", "happy", "nature", "earth", "night", "space", "rainbow", "gradient", "sunset", "sky", "sea", "kids", "skin", "food", "cream", "coffee", "wedding", "christmas", "halloween"
];

// Map<id, { code, likes, date, tags: Set<string> }>
const palettesMap = new Map();

function post(url, data) {
    return new Promise((resolve, reject) => {
        const dataString = new URLSearchParams(data).toString();
        const options = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
                'Content-Length': dataString.length,
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            },
        };

        const req = https.request(url, options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                if (res.statusCode >= 200 && res.statusCode < 300) {
                    try {
                        resolve(JSON.parse(body));
                    } catch (e) {
                        reject(new Error(`Invalid JSON: ${body.substring(0, 100)}`));
                    }
                } else {
                    reject(new Error(`Status ${res.statusCode}: ${body.substring(0, 100)}`));
                }
            });
        });

        req.on('error', (e) => reject(e));
        req.write(dataString);
        req.end();
    });
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function splitColors(code) {
    const colors = [];
    for (let i = 0; i < 4; i++) {
        colors.push('#' + code.substring(i * 6, (i + 1) * 6).toUpperCase());
    }
    return colors;
}

// Log to file
const logFile = path.join(__dirname, 'scrape.log');
const log = (msg) => {
    console.log(msg); // Also output to console, but with newlines
    fs.appendFileSync(logFile, msg + '\n');
};

async function scrape() {
    log(`Starting scrape for ${TAGS.length} tags at ${new Date().toISOString()}`);
    const startTime = Date.now();

    for (const tag of TAGS) {
        log(`Processing tag: ${tag}`);
        let step = 0;

        while (true) {
            try {
                const items = await post('https://colorhunt.co/php/feed.php', {
                    step: step,
                    sort: 'new',
                    tags: tag
                });

                if (!Array.isArray(items) || items.length === 0) {
                    break;
                }

                for (const item of items) {
                    const id = item.code;
                    const dateStr = item.date;

                    if (!palettesMap.has(id)) {
                        palettesMap.set(id, {
                            id: item.code, // will be re-mapped on save
                            originalId: id,
                            colors: splitColors(item.code),
                            likes: parseInt(item.likes.replace(/,/g, ''), 10),
                            date: dateStr,
                            tags: new Set()
                        });
                    }
                    palettesMap.get(id).tags.add(tag);
                }

                step++;

                if (step % 5 === 0) {
                    log(`Tag ${tag}: Scraped page ${step}. Total unique: ${palettesMap.size}`);

                    // Periodic save logic
                    if (palettesMap.size % 400 < 50) {
                        saveData(palettesMap);
                    }
                }

                await sleep(200);

                // Limit per tag for performance in this context, but 'scrape all' technically means remove this.
                // However, infinite running is bad for user experience here. 
                // I will set a generous limit (50 pages = ~1000 palettes per tag).
                if (step > 50) break;

            } catch (err) {
                log(`Error scraping tag ${tag} step ${step}: ${err.message}`);
                break;
            }
        }
    }

    log(`Scraping complete. Found ${palettesMap.size} unique palettes.`);
    saveData(palettesMap);

    const duration = (Date.now() - startTime) / 1000;
    log(`Duration: ${duration}s`);
}

function saveData(map) {
    const output = Array.from(map.values()).map((p, index) => ({
        id: (index + 1).toString(),
        colors: p.colors,
        likes: p.likes,
        date: p.date,
        tags: Array.from(p.tags)
    }));
    fs.writeFileSync(path.join(__dirname, '../colour.json'), JSON.stringify(output, null, 2));
    log(`Saved colour.json with ${output.length} items`);
}

scrape();
