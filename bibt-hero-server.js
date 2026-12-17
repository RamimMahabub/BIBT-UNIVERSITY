const fs = require('fs');
const path = require('path');
const http = require('http');
const crypto = require('crypto');

const PORT = 8000;
const rootPath = __dirname;
const dataDir = path.join(rootPath, 'data');
const uploadDir = path.join(rootPath, 'assets', 'uploads');
const contentFile = path.join(dataDir, 'site-content.json');
const localAuthFile = path.join(dataDir, 'admin-local.json');

fs.mkdirSync(dataDir, { recursive: true });
fs.mkdirSync(uploadDir, { recursive: true });

const sessions = new Map();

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
    '.webmanifest': 'application/manifest+json; charset=utf-8',
    '.xml': 'application/xml; charset=utf-8',
    '.txt': 'text/plain; charset=utf-8',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2'
};

function hashPassword(password, salt) {
    const useSalt = salt || crypto.randomBytes(16).toString('hex');
    const derived = crypto.scryptSync(password, useSalt, 32).toString('hex');
    return `${useSalt}:${derived}`;
}

function verifyPassword(password, stored) {
    const [salt, key] = String(stored || '').split(':');
    if (!salt || !key) return false;
    const derived = crypto.scryptSync(password, salt, 32).toString('hex');
    return crypto.timingSafeEqual(Buffer.from(key, 'hex'), Buffer.from(derived, 'hex'));
}

function getLocalAuth() {
    if (fs.existsSync(localAuthFile)) {
        try {
            const parsed = JSON.parse(fs.readFileSync(localAuthFile, 'utf8'));
            if (parsed.username && parsed.passwordHash) return parsed;
        } catch (e) { /* regenerate below */ }
    }
    const def = {
        username: 'admin',
        passwordHash: hashPassword('bibt2027'),
        isDefault: true
    };
    fs.writeFileSync(localAuthFile, JSON.stringify(def, null, 2));
    return def;
}

function sendJson(res, payload, status = 200, extraHeaders = {}) {
    res.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
        ...extraHeaders
    });
    res.end(JSON.stringify(payload));
}

function getSessionUser(req) {
    const cookie = req.headers.cookie || '';
    const match = cookie.match(/bibt_sid=([a-f0-9]+)/);
    if (!match) return null;
    return sessions.get(match[1]) || null;
}

function readBody(req) {
    return new Promise((resolve, reject) => {
        const chunks = [];
        let total = 0;
        req.on('data', chunk => {
            total += chunk.length;
            if (total > 15 * 1024 * 1024) {
                reject(new Error('Payload too large'));
                req.destroy();
                return;
            }
            chunks.push(chunk);
        });
        req.on('end', () => {
            try {
                const raw = Buffer.concat(chunks).toString('utf8');
                resolve(raw ? JSON.parse(raw) : {});
            } catch (err) {
                resolve({});
            }
        });
        req.on('error', reject);
    });
}

async function handleApi(req, res, parsedUrl) {
    const action = parsedUrl.searchParams.get('action') || '';
    const method = req.method || 'GET';
    const user = getSessionUser(req);

    if (action === 'status') {
        const cfg = getLocalAuth();
        return sendJson(res, {
            ok: true,
            authenticated: Boolean(user),
            username: user || null,
            isDefault: Boolean(cfg.isDefault)
        });
    }

    if (action === 'login' && method === 'POST') {
        const body = await readBody(req);
        const cfg = getLocalAuth();
        if (String(body.username || '').trim() === cfg.username && verifyPassword(String(body.password || ''), cfg.passwordHash)) {
            const sid = crypto.randomBytes(24).toString('hex');
            sessions.set(sid, cfg.username);
            return sendJson(res, { ok: true, username: cfg.username, isDefault: Boolean(cfg.isDefault) }, 200, {
                'Set-Cookie': `bibt_sid=${sid}; HttpOnly; Path=/; SameSite=Lax`
            });
        }
        return sendJson(res, { ok: false, error: 'Invalid username or password.' }, 401);
    }

    if (action === 'logout' && method === 'POST') {
        const cookie = req.headers.cookie || '';
        const match = cookie.match(/bibt_sid=([a-f0-9]+)/);
        if (match) sessions.delete(match[1]);
        return sendJson(res, { ok: true }, 200, {
            'Set-Cookie': 'bibt_sid=; HttpOnly; Path=/; Max-Age=0'
        });
    }

    if (action === 'get') {
        if (!fs.existsSync(contentFile)) {
            return sendJson(res, { ok: false, error: 'Content file not found.' }, 404);
        }
        const data = JSON.parse(fs.readFileSync(contentFile, 'utf8'));
        return sendJson(res, { ok: true, data });
    }

    if (action === 'save' && method === 'POST') {
        if (!user) return sendJson(res, { ok: false, error: 'Unauthorized. Please log in.' }, 401);
        const body = await readBody(req);
        const data = body.data || body;
        if (!data || !data.general) return sendJson(res, { ok: false, error: 'Invalid content payload.' }, 400);
        fs.writeFileSync(contentFile, JSON.stringify(data, null, 2), 'utf8');
        return sendJson(res, { ok: true, savedAt: new Date().toISOString() });
    }

    if (action === 'upload' && method === 'POST') {
        if (!user) return sendJson(res, { ok: false, error: 'Unauthorized. Please log in.' }, 401);
        const body = await readBody(req);
        const match = String(body.dataUrl || '').match(/^data:image\/(jpeg|jpg|png|webp);base64,(.+)$/i);
        if (!match) return sendJson(res, { ok: false, error: 'Only JPG, PNG, and WebP images are supported.' }, 400);
        const ext = match[1].toLowerCase() === 'jpeg' ? 'jpg' : match[1].toLowerCase();
        const buf = Buffer.from(match[2], 'base64');
        if (buf.length > 8 * 1024 * 1024) return sendJson(res, { ok: false, error: 'Image exceeds 8 MB limit.' }, 400);

        const rawBase = path.parse(String(body.filename || 'photo')).name.replace(/[^a-zA-Z0-9_-]+/g, '-').replace(/^-|-$/g, '') || 'photo';
        const stamp = new Date().toISOString().replace(/[-:T]/g, '').slice(0, 14);
        const rand = crypto.randomBytes(3).toString('hex');
        const fileName = `${rawBase.slice(0, 32)}-${stamp}-${rand}.${ext}`;
        fs.writeFileSync(path.join(uploadDir, fileName), buf);
        return sendJson(res, { ok: true, url: `assets/uploads/${fileName}` });
    }

    if (action === 'change-password' && method === 'POST') {
        if (!user) return sendJson(res, { ok: false, error: 'Unauthorized. Please log in.' }, 401);
        const body = await readBody(req);
        const cfg = getLocalAuth();
        if (!verifyPassword(String(body.currentPassword || ''), cfg.passwordHash)) {
            return sendJson(res, { ok: false, error: 'Current password is incorrect.' }, 400);
        }
        const nextPass = String(body.newPassword || '');
        if (nextPass.length < 6) {
            return sendJson(res, { ok: false, error: 'New password must be at least 6 characters.' }, 400);
        }
        cfg.username = String(body.username || '').trim() || cfg.username;
        cfg.passwordHash = hashPassword(nextPass);
        cfg.isDefault = false;
        fs.writeFileSync(localAuthFile, JSON.stringify(cfg, null, 2));
        return sendJson(res, { ok: true, username: cfg.username });
    }

    return sendJson(res, { ok: false, error: 'Unknown action.' }, 400);
}

const server = http.createServer(async (req, res) => {
    const parsedUrl = new URL(req.url, `http://localhost:${PORT}`);
    const urlPath = decodeURIComponent(parsedUrl.pathname);

    if (urlPath === '/api.php') {
        try {
            return await handleApi(req, res, parsedUrl);
        } catch (err) {
            return sendJson(res, { ok: false, error: err.message }, 500);
        }
    }

    // Protect admin config files locally too
    if (urlPath.includes('admin-config.json') || urlPath.includes('admin-local.json')) {
        res.writeHead(403, { 'Content-Type': 'text/plain' });
        return res.end('403 - Forbidden');
    }

    let filePath = path.normalize(path.join(rootPath, urlPath));

    if (!filePath.startsWith(rootPath)) {
        res.writeHead(403, { 'Content-Type': 'text/plain' });
        return res.end('403 - Forbidden');
    }

    if (urlPath === '/') {
        filePath = path.join(rootPath, 'bibt-hero-section.html');
    } else if (urlPath === '/admin' || urlPath === '/admin/') {
        filePath = path.join(rootPath, 'admin.html');
    }

    try {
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
