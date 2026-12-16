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

const MAX_RANGE_CHUNK = 8 * 1024 * 1024; // 8 MB — stays well under Cloud Run's 32 MB HTTP/1.1 response limit
const DIRECT_SEND_LIMIT = 28 * 1024 * 1024; // 28 MB

function renderChunkedDownloadScript() {
  return `<script>
async function chunkedDownload(filename, totalBytes, btnEl, statusEl) {
  if (btnEl) { btnEl.disabled = true; btnEl.dataset.orig = btnEl.textContent; btnEl.textContent = 'Preparing...'; }
  try {
    const url = '/__capture/' + encodeURIComponent(filename);
    const CHUNK = ${MAX_RANGE_CHUNK};
    const parts = [];
    let offset = 0;
    let total = totalBytes;
    while (true) {
      const end = total ? Math.min(offset + CHUNK - 1, total - 1) : offset + CHUNK - 1;
      const res = await fetch(url, {
        headers: { Range: 'bytes=' + offset + '-' + end },
        cache: 'no-store'
      });
      if (res.status !== 206 && res.status !== 200) {
        throw new Error('HTTP ' + res.status);
      }
      const cr = res.headers.get('Content-Range');
      if (cr) {
        const m = /\\/(\\d+)$/.exec(cr);
        if (m) total = Number(m[1]);
      }
      const buf = await res.arrayBuffer();
      parts.push(buf);
      offset += buf.byteLength;
      const pct = total ? Math.min(100, Math.round((offset / total) * 100)) : 100;
      const mbDone = (offset / (1024 * 1024)).toFixed(1);
      const mbTotal = total ? (total / (1024 * 1024)).toFixed(1) : mbDone;
      if (btnEl) btnEl.textContent = pct + '% (' + mbDone + ' / ' + mbTotal + ' MB)';
      if (statusEl) statusEl.textContent = 'ダウンロード中: ' + pct + '% (' + mbDone + ' / ' + mbTotal + ' MB)';
      if (res.status === 200 || !total || offset >= total || buf.byteLength === 0) break;
    }
    const blob = new Blob(parts, { type: 'video/mp4' });
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
    if (btnEl) btnEl.textContent = 'Downloaded ✓';
    if (statusEl) statusEl.textContent = 'ダウンロードを開始しました（' + (blob.size / (1024 * 1024)).toFixed(2) + ' MB）。ブラウザのダウンロード欄をご確認ください。';
    setTimeout(() => {
      if (btnEl) { btnEl.disabled = false; btnEl.textContent = btnEl.dataset.orig || 'Download MP4'; }
    }, 2500);
  } catch (err) {
    if (btnEl) { btnEl.disabled = false; btnEl.textContent = 'Retry Download'; }
    if (statusEl) statusEl.textContent = 'ダウンロードに失敗しました: ' + (err && err.message ? err.message : err);
  }
}
</script>`;
}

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
      return { name, sizeBytes: stat.size, sizeMB: (stat.size / (1024 * 1024)).toFixed(2), mtime: stat.mtime.toISOString() };
    })
    .sort((a, b) => b.mtime.localeCompare(a.mtime));

  const itemsHtml = files
    .map((f) => {
      const enc = encodeURIComponent(f.name);
      const safe = escapeHtml(f.name);
      const jsName = JSON.stringify(f.name).replace(/</g, '\\u003c');
      return `<article class="card">
        <div class="row">
          <div>
            <h2>${safe}</h2>
            <p class="meta">${f.sizeMB} MB</p>
          </div>
          <button type="button" class="btn" onclick="chunkedDownload(${escapeHtml(jsName)}, ${f.sizeBytes}, this, this.closest('.card').querySelector('.dl-status'))">Download MP4</button>
        </div>
        <p class="dl-status"></p>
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
  .row { display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; margin-bottom: 10px; }
  h2 { font-size: 16px; margin: 0; word-break: break-all; }
  .meta { font-size: 13px; color: #94a3b8; margin: 4px 0 0; }
  .dl-status { font-size: 13px; color: #fcd34d; margin: 0 0 10px; min-height: 1em; }
  .btn { display: inline-block; background: #f59e0b; color: #111827; font-weight: 700; font-size: 14px; border: 0; cursor: pointer; text-decoration: none; padding: 10px 18px; border-radius: 8px; }
  .btn:hover:not(:disabled) { background: #fbbf24; }
  .btn:disabled { opacity: 0.7; cursor: wait; }
  video { width: 100%; max-height: 540px; background: #000; border-radius: 8px; }
</style>
</head>
<body>
<main>
  <h1>Captured Videos (${files.length})</h1>
  ${itemsHtml || '<p>No MP4 files found.</p>'}
</main>
${renderChunkedDownloadScript()}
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

  const stat = fs.statSync(fullPath);
  const fileSize = stat.size;
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Accept-Ranges', 'bytes');

  // Direct ?download=1 for files > 28 MB: serve lightweight auto-chunked downloader page
  // to stay within Cloud Run's 32 MB HTTP/1.1 response size limit without losing video quality.
  if (req.query.download === '1' && fileSize > DIRECT_SEND_LIMIT && !req.headers.range) {
    const safe = escapeHtml(filename);
    const jsName = JSON.stringify(filename).replace(/</g, '\\u003c');
    const sizeMB = (fileSize / (1024 * 1024)).toFixed(2);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.send(`<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Downloading ${safe}</title>
<style>
  body { margin: 0; font-family: system-ui, -apple-system, sans-serif; background: #0f1722; color: #f1f5f9; display: grid; place-items: center; min-height: 100vh; padding: 24px; }
  .box { max-width: 560px; width: 100%; background: #182334; border: 1px solid #2b3c55; border-radius: 14px; padding: 24px; }
  h1 { font-size: 18px; margin: 0 0 8px; word-break: break-all; }
  p { color: #cbd5e1; font-size: 14px; margin: 0 0 16px; }
  .status { color: #fcd34d; font-weight: 600; min-height: 1.4em; }
  .actions { display: flex; gap: 12px; flex-wrap: wrap; align-items: center; }
  .btn { background: #f59e0b; color: #111827; font-weight: 700; font-size: 14px; border: 0; cursor: pointer; padding: 10px 18px; border-radius: 8px; text-decoration: none; }
  .btn:disabled { opacity: 0.7; cursor: wait; }
  .link { color: #93c5fd; font-size: 14px; }
</style>
</head>
<body>
<div class="box">
  <h1>${safe}</h1>
  <p>ファイルサイズ: ${sizeMB} MB（自動分割転送で高画質のまま保存します）</p>
  <p class="status" id="st">ダウンロードを開始しています...</p>
  <div class="actions">
    <button type="button" class="btn" id="dlBtn">Download MP4</button>
    <a class="link" href="/__capture/">動画一覧へ戻る</a>
  </div>
</div>
${renderChunkedDownloadScript()}
<script>
const btn = document.getElementById('dlBtn');
const st = document.getElementById('st');
btn.addEventListener('click', () => chunkedDownload(${jsName}, ${fileSize}, btn, st));
chunkedDownload(${jsName}, ${fileSize}, btn, st);
</script>
</body>
</html>`);
  }

  // Handle Range requests with a strict 8 MB per-response cap so <video> and chunked downloads work on Cloud Run
  const rangeHeader = req.headers.range;
  if (rangeHeader) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(String(rangeHeader).trim());
    if (!match) {
      res.setHeader('Content-Range', `bytes */${fileSize}`);
      return res.status(416).end();
    }
    let start = match[1] ? Number(match[1]) : 0;
    let end = match[2] ? Number(match[2]) : fileSize - 1;
    if (!match[1] && match[2]) {
      const suffix = Number(match[2]);
      start = Math.max(0, fileSize - suffix);
      end = fileSize - 1;
    }
    if (Number.isNaN(start) || Number.isNaN(end) || start >= fileSize || start > end) {
      res.setHeader('Content-Range', `bytes */${fileSize}`);
      return res.status(416).end();
    }
    end = Math.min(end, fileSize - 1, start + MAX_RANGE_CHUNK - 1);
    const chunkSize = end - start + 1;

    res.status(206);
    res.setHeader('Content-Type', 'video/mp4');
    res.setHeader('Content-Range', `bytes ${start}-${end}/${fileSize}`);
    res.setHeader('Content-Length', String(chunkSize));
    if (req.method === 'HEAD') return res.end();
    const stream = fs.createReadStream(fullPath, { start, end });
    stream.on('error', () => res.destroy());
    return stream.pipe(res);
  }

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
