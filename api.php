<?php
/**
 * BIBT Admin Panel Backend API (cPanel PHP 7.4+/8.x)
 * Handles session login, content JSON read/write, and image uploads.
 */

declare(strict_types=1);

session_start();

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

$rootDir    = __DIR__;
$dataDir    = $rootDir . '/data';
$uploadDir  = $rootDir . '/assets/uploads';
$contentFile = $dataDir . '/site-content.json';
$configFile  = $dataDir . '/admin-config.json';

if (!is_dir($dataDir)) {
    @mkdir($dataDir, 0755, true);
}
if (!is_dir($uploadDir)) {
    @mkdir($uploadDir, 0755, true);
}

function sendJson(array $payload, int $status = 200): void {
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT);
    exit;
}

function getAdminConfig(string $configFile): array {
    if (file_exists($configFile)) {
        $raw = file_get_contents($configFile);
        $decoded = json_decode($raw ?: '', true);
        if (is_array($decoded) && !empty($decoded['username']) && !empty($decoded['passwordHash'])) {
            return $decoded;
        }
    }
    $default = [
        'username'     => 'admin',
        'passwordHash' => password_hash('bibt2027', PASSWORD_DEFAULT),
        'isDefault'    => true
    ];
    @file_put_contents($configFile, json_encode($default, JSON_PRETTY_PRINT));
    return $default;
}

function requireAuth(): void {
    if (empty($_SESSION['bibt_admin_auth'])) {
        sendJson(['ok' => false, 'error' => 'Unauthorized. Please log in.'], 401);
    }
}

function readJsonBody(): array {
    $raw = file_get_contents('php://input');
    if (!$raw) return [];
    $data = json_decode($raw, true);
    return is_array($data) ? $data : [];
}

$action = $_GET['action'] ?? '';
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($action === 'status') {
    $cfg = getAdminConfig($configFile);
    sendJson([
        'ok'            => true,
        'authenticated' => !empty($_SESSION['bibt_admin_auth']),
        'username'      => $_SESSION['bibt_admin_user'] ?? null,
        'isDefault'     => !empty($cfg['isDefault'])
    ]);
}

if ($action === 'login' && $method === 'POST') {
    $body = readJsonBody();
    $user = trim((string)($body['username'] ?? ''));
    $pass = (string)($body['password'] ?? '');
    $cfg  = getAdminConfig($configFile);

    if ($user === $cfg['username'] && password_verify($pass, $cfg['passwordHash'])) {
        session_regenerate_id(true);
        $_SESSION['bibt_admin_auth'] = true;
        $_SESSION['bibt_admin_user'] = $cfg['username'];
        sendJson([
            'ok'        => true,
            'username'  => $cfg['username'],
            'isDefault' => !empty($cfg['isDefault'])
        ]);
    }
    sendJson(['ok' => false, 'error' => 'Invalid username or password.'], 401);
}

if ($action === 'logout' && $method === 'POST') {
    $_SESSION = [];
    session_destroy();
    sendJson(['ok' => true]);
}

if ($action === 'get') {
    if (!file_exists($contentFile)) {
        sendJson(['ok' => false, 'error' => 'Content file not found.'], 404);
    }
    $raw = file_get_contents($contentFile);
    $data = json_decode($raw ?: '', true);
    if (!is_array($data)) {
        sendJson(['ok' => false, 'error' => 'Invalid content JSON.'], 500);
    }
    sendJson(['ok' => true, 'data' => $data]);
}

if ($action === 'save' && $method === 'POST') {
    requireAuth();
    $body = readJsonBody();
    $data = $body['data'] ?? $body;
    if (!is_array($data) || empty($data['general'])) {
        sendJson(['ok' => false, 'error' => 'Invalid content payload.'], 400);
    }
    $encoded = json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT);
    $tmpFile = $contentFile . '.tmp';
    if (file_put_contents($tmpFile, $encoded) === false || !rename($tmpFile, $contentFile)) {
        sendJson(['ok' => false, 'error' => 'Could not write site-content.json. Check folder permissions (data/ must be writable).'], 500);
    }
    sendJson(['ok' => true, 'savedAt' => date('c')]);
}

if ($action === 'upload' && $method === 'POST') {
    requireAuth();
    $body = readJsonBody();
    $dataUrl  = (string)($body['dataUrl'] ?? '');
    $origName = (string)($body['filename'] ?? 'image.jpg');

    if (!preg_match('/^data:image\/(jpeg|jpg|png|webp);base64,(.+)$/i', $dataUrl, $m)) {
        sendJson(['ok' => false, 'error' => 'Only JPG, PNG, and WebP images are supported.'], 400);
    }

    $ext = strtolower($m[1]) === 'jpeg' ? 'jpg' : strtolower($m[1]);
    $bin = base64_decode($m[2], true);
    if ($bin === false) {
        sendJson(['ok' => false, 'error' => 'Invalid image data.'], 400);
    }
    if (strlen($bin) > 8 * 1024 * 1024) {
        sendJson(['ok' => false, 'error' => 'Image exceeds 8 MB limit.'], 400);
    }

    $base = preg_replace('/[^a-zA-Z0-9_-]+/', '-', pathinfo($origName, PATHINFO_FILENAME));
    $base = trim((string)$base, '-') ?: 'photo';
    $base = substr($base, 0, 32);
    $fileName = $base . '-' . date('Ymd-His') . '-' . substr(bin2hex(random_bytes(3)), 0, 6) . '.' . $ext;
    $destPath = $uploadDir . '/' . $fileName;

    if (file_put_contents($destPath, $bin) === false) {
        sendJson(['ok' => false, 'error' => 'Failed to save uploaded image. Check assets/uploads/ permissions.'], 500);
    }

    sendJson(['ok' => true, 'url' => 'assets/uploads/' . $fileName]);
}

if ($action === 'change-password' && $method === 'POST') {
    requireAuth();
    $body = readJsonBody();
    $current = (string)($body['currentPassword'] ?? '');
    $next    = (string)($body['newPassword'] ?? '');
    $newUser = trim((string)($body['username'] ?? ''));

    $cfg = getAdminConfig($configFile);
    if (!password_verify($current, $cfg['passwordHash'])) {
        sendJson(['ok' => false, 'error' => 'Current password is incorrect.'], 400);
    }
    if (strlen($next) < 6) {
        sendJson(['ok' => false, 'error' => 'New password must be at least 6 characters.'], 400);
    }

    $cfg['username']     = $newUser !== '' ? $newUser : $cfg['username'];
    $cfg['passwordHash'] = password_hash($next, PASSWORD_DEFAULT);
    $cfg['isDefault']    = false;

    if (file_put_contents($configFile, json_encode($cfg, JSON_PRETTY_PRINT)) === false) {
        sendJson(['ok' => false, 'error' => 'Could not update admin-config.json.'], 500);
    }

    $_SESSION['bibt_admin_user'] = $cfg['username'];
    sendJson(['ok' => true, 'username' => $cfg['username']]);
}

sendJson(['ok' => false, 'error' => 'Unknown action.'], 400);
