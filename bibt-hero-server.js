const fs = require('fs');
const path = require('path');
const http = require('http');

const PORT = 8000;
const rootPath = __dirname;

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.ico': 'image/x-icon',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2'
};

const server = http.createServer((req, res) => {
    const urlPath = decodeURIComponent(req.url.split('?')[0]);

    // Browsers request this automatically; answer quietly.
    if (urlPath === '/favicon.ico') {
        res.writeHead(204);
        return res.end();
    }

    let filePath = path.normalize(path.join(rootPath, urlPath));

    // Keep requests inside the project directory.
    if (!filePath.startsWith(rootPath)) {
        res.writeHead(403, { 'Content-Type': 'text/plain' });
        return res.end('403 - Forbidden');
    }

    // "/" serves the site's home page.
    if (urlPath === '/') {
        filePath = path.join(rootPath, 'bibt-hero-section.html');
    }

    try {
        // Directory requested? Serve its index.html.
        if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
            filePath = path.join(filePath, 'index.html');
        }

        if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            return res.end('404 - File not found');
        }

        const ext = path.extname(filePath).toLowerCase();
        const content = fs.readFileSync(filePath);

        res.writeHead(200, {
            'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
            'Cache-Control': 'no-cache'
        });
        res.end(content);
    } catch (err) {
        console.error('Error serving', urlPath, '-', err.message);
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('500 - Internal server error');
    }
});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`BIBT site running at http://localhost:${PORT}`);
});
