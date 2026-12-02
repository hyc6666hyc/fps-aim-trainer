'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = parseInt(process.env.PORT || '8765', 10);
const ROOT_DIR = __dirname;
const DATA_DIR = path.join(ROOT_DIR, 'data');
const DB_PATH = path.join(DATA_DIR, 'leaderboard.json');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

function ensureDb() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    const init = { speed100: [], timed30: [] };
    fs.writeFileSync(DB_PATH, JSON.stringify(init, null, 2), 'utf8');
  }
}

function readDb() {
  ensureDb();
  try {
    const raw = fs.readFileSync(DB_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      speed100: Array.isArray(parsed.speed100) ? parsed.speed100 : [],
      timed30: Array.isArray(parsed.timed30) ? parsed.timed30 : [],
    };
  } catch (_) {
    return { speed100: [], timed30: [] };
  }
}

function writeDb(db) {
  ensureDb();
  const tmp = `${DB_PATH}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2), 'utf8');
  fs.renameSync(tmp, DB_PATH);
}

function sortEntries(mode, list) {
  if (mode === 'speed100') {
    return list.sort((a, b) => {
      if (a.timeMs !== b.timeMs) return a.timeMs - b.timeMs;
      if (b.headshots !== a.headshots) return b.headshots - a.headshots;
      return b.accuracy - a.accuracy;
    });
  }
  return list.sort((a, b) => {
    if (b.kills !== a.kills) return b.kills - a.kills;
    if (b.headshots !== a.headshots) return b.headshots - a.headshots;
    return b.accuracy - a.accuracy;
  });
}

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 16 * 1024) {
        reject(new Error('Payload too large'));
        req.destroy();
      }
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(raw || '{}'));
      } catch (err) {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = urlObj.pathname;

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    return res.end();
  }

  // ==================== 排行榜 REST API ====================
  if (pathname === '/api/leaderboard' && req.method === 'GET') {
    const mode = urlObj.searchParams.get('mode');
    const db = readDb();
    if (mode === 'speed100' || mode === 'timed30') {
      const list = sortEntries(mode, [...db[mode]]).slice(0, 50);
      return sendJson(res, 200, { ok: true, mode, entries: list });
    }
    return sendJson(res, 200, {
      ok: true,
      speed100: sortEntries('speed100', [...db.speed100]).slice(0, 50),
      timed30: sortEntries('timed30', [...db.timed30]).slice(0, 50),
    });
  }

  if (pathname === '/api/leaderboard' && req.method === 'POST') {
    try {
      const body = await parseBody(req);
      const mode = body.mode;
      if (mode !== 'speed100' && mode !== 'timed30') {
        return sendJson(res, 400, { ok: false, error: '无效的模式' });
      }

      const rawName = String(body.name || '').trim().replace(/[<>]/g, '');
      const name = (rawName || '匿名特工').slice(0, 16);
      const accuracy = Math.max(0, Math.min(100, Math.round(Number(body.accuracy) || 0)));
      const headshots = Math.max(0, Math.min(100, Math.round(Number(body.headshots) || 0)));

      const entry = {
        id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
        name,
        accuracy,
        headshots,
        createdAt: new Date().toISOString(),
      };

      if (mode === 'speed100') {
        const timeMs = Math.round(Number(body.timeMs) || 0);
        // 基础防作弊校验：100 个 Bot 至少需 10 秒，最多 1 小时
        if (timeMs < 10000 || timeMs > 3600000) {
          return sendJson(res, 400, { ok: false, error: '成绩时间异常，无法提交' });
        }
        entry.timeMs = timeMs;
        entry.kills = 100;
      } else {
        const kills = Math.round(Number(body.kills) || 0);
        if (kills < 0 || kills > 30) {
          return sendJson(res, 400, { ok: false, error: '击杀数异常，无法提交' });
        }
        entry.kills = kills;
        entry.total = 30;
      }

      const db = readDb();
      db[mode].push(entry);
      sortEntries(mode, db[mode]);
      if (db[mode].length > 200) {
        db[mode] = db[mode].slice(0, 200);
      }
      writeDb(db);

      const rank = db[mode].findIndex((e) => e.id === entry.id) + 1;
      return sendJson(res, 200, {
        ok: true,
        rank,
        entry,
        entries: db[mode].slice(0, 50),
      });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message || '提交失败' });
    }
  }

  // ==================== 静态文件服务 ====================
  let relPath = pathname === '/' ? '/index.html' : pathname;
  try {
    relPath = decodeURIComponent(relPath);
  } catch (_) {
    res.writeHead(400);
    return res.end('Bad Request');
  }

  const safePath = path.normalize(relPath).replace(/^(\.\.[/\\])+/, '');
  const fullPath = path.join(ROOT_DIR, safePath);
  if (!fullPath.startsWith(ROOT_DIR) || safePath.startsWith('data') || safePath === 'server.js') {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  fs.stat(fullPath, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404);
      return res.end('Not Found');
    }
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
    });
    fs.createReadStream(fullPath).pipe(res);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`FPS Aim Trainer server running at http://127.0.0.1:${PORT}/`);
});
