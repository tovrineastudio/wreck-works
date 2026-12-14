import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.disable('x-powered-by');

app.use('/assets', express.static(path.join(__dirname, 'assets'), { dotfiles: 'ignore' }));
app.use('/game-art', express.static(path.join(__dirname, 'game-art'), { dotfiles: 'ignore' }));
app.use('/story', express.static(path.join(__dirname, 'story'), { dotfiles: 'ignore' }));

app.get('/sw.js', (_req, res) => {
  res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.sendFile(path.join(__dirname, 'sw.js'));
});

app.get('/manifest.webmanifest', (_req, res) => {
  res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(path.join(__dirname, 'manifest.webmanifest'));
});

app.get('/pwa-version.json', (_req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.sendFile(path.join(__dirname, 'pwa-version.json'));
});

const captureOutputDir = path.resolve(__dirname, 'capture', 'output');
const SAFE_MP4_NAME = /^[A-Za-z0-9._-]+\.mp4$/;
const escapeHtml = (str) =>
  String(str).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

app.get('/__capture/', (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!fs.existsSync(captureOutputDir)) {
    return res.status(404).send('No captured videos found.');
  }
  const files = fs
    .readdirSync(captureOutputDir)
    .filter((name) => SAFE_MP4_NAME.test(name))
    .map((name) => {
      const stat = fs.statSync(path.join(captureOutputDir, name));
      return { name, sizeMB: (stat.size / (1024 * 1024)).toFixed(2), mtime: stat.mtime.toISOString() };
    })
    .sort((a, b) => b.mtime.localeCompare(a.mtime));

  const itemsHtml = files
    .map((f) => {
      const enc = encodeURIComponent(f.name);
      const safe = escapeHtml(f.name);
      return `<article class="card">
        <div class="row">
          <div>
            <h2>${safe}</h2>
            <p class="meta">${f.sizeMB} MB</p>
          </div>
          <a class="btn" href="/__capture/${enc}?download=1" download="${safe}">Download MP4</a>
        </div>
        <video controls preload="metadata" src="/__capture/${enc}"></video>
      </article>`;
    })
    .join('\n');

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(`<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>WRECK WORKS — Captured Videos</title>
<style>
  body { margin: 0; font-family: system-ui, -apple-system, sans-serif; background: #0f1722; color: #f1f5f9; padding: 28px; }
  main { max-width: 980px; margin: 0 auto; }
  h1 { font-size: 22px; margin: 0 0 18px; }
  .card { background: #182334; border: 1px solid #2b3c55; border-radius: 12px; padding: 18px; margin-bottom: 20px; }
  .row { display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; margin-bottom: 12px; }
  h2 { font-size: 16px; margin: 0; word-break: break-all; }
  .meta { font-size: 13px; color: #94a3b8; margin: 4px 0 0; }
  .btn { display: inline-block; background: #f59e0b; color: #111827; font-weight: 700; text-decoration: none; padding: 10px 18px; border-radius: 8px; }
  .btn:hover { background: #fbbf24; }
  video { width: 100%; max-height: 540px; background: #000; border-radius: 8px; }
</style>
</head>
<body>
<main>
  <h1>Captured Videos (${files.length})</h1>
  ${itemsHtml || '<p>No MP4 files found.</p>'}
</main>
</body>
</html>`);
});

app.get('/__capture/:filename', (req, res) => {
  const filename = req.params.filename;
  if (!SAFE_MP4_NAME.test(filename)) {
    return res.status(400).send('Invalid filename');
  }
  const fullPath = path.resolve(captureOutputDir, filename);
  if (!fullPath.startsWith(captureOutputDir + path.sep) || !fs.existsSync(fullPath)) {
    return res.status(404).send('Not Found');
  }
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'video/mp4');
  if (req.query.download === '1') {
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  }
  res.sendFile(fullPath);
});

app.get('/', (_req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/index.html', (_req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.use((_req, res) => {
  res.status(404).send('Not Found');
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
