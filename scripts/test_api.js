const https = require('https');
const fs = require('fs');

function post(url, data) {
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
            fs.writeFileSync('scripts/api_response.json', body);
        });
    });

    req.on('error', (e) => {
        fs.writeFileSync('scripts/api_response.json', 'Error: ' + e.message);
    });
    req.write(dataString);
    req.end();
}

post('https://colorhunt.co/php/feed.php', {
    step: 0,
    sort: 'new',
    tags: ''
});
