(() => {
  'use strict';

  const LOCAL_KEY = 'fps_aim_trainer_leaderboard_v1';
  const API_BASE = window.LEADERBOARD_API_URL || '/api/leaderboard';
  let usingRemote = window.location.protocol.startsWith('http');

  function readLocal() {
    try {
      const raw = localStorage.getItem(LOCAL_KEY);
      if (!raw) return { speed100: [], timed30: [] };
      const parsed = JSON.parse(raw);
      return {
        speed100: Array.isArray(parsed.speed100) ? parsed.speed100 : [],
        timed30: Array.isArray(parsed.timed30) ? parsed.timed30 : [],
      };
    } catch (_) {
      return { speed100: [], timed30: [] };
    }
  }

  function writeLocal(db) {
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(db));
    } catch (_) {}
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

  async function fetchLeaderboard(mode) {
    if (usingRemote) {
      try {
        const res = await fetch(`${API_BASE}?mode=${encodeURIComponent(mode)}`, { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          if (data && data.ok && Array.isArray(data.entries)) {
            return { entries: data.entries, source: 'remote' };
          }
        }
      } catch (_) {
        usingRemote = false;
      }
    }
    const db = readLocal();
    return { entries: sortEntries(mode, [...db[mode]]).slice(0, 50), source: 'local' };
  }

  async function submitScore(payload) {
    if (usingRemote) {
      try {
        const res = await fetch(API_BASE, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (res.ok && data && data.ok) {
          return { ok: true, rank: data.rank, entries: data.entries, source: 'remote' };
        }
        return { ok: false, error: (data && data.error) || '提交失败', source: 'remote' };
      } catch (_) {
        usingRemote = false;
      }
    }

    // 离线 / file:// 本地排行榜降级
    const mode = payload.mode;
    const db = readLocal();
    const entry = {
      id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      name: (String(payload.name || '').trim() || '匿名特工').slice(0, 16),
      accuracy: Math.max(0, Math.min(100, Math.round(Number(payload.accuracy) || 0))),
      headshots: Math.max(0, Math.min(100, Math.round(Number(payload.headshots) || 0))),
      createdAt: new Date().toISOString(),
    };
    if (mode === 'speed100') {
      entry.timeMs = Math.round(Number(payload.timeMs) || 0);
      entry.kills = 100;
    } else {
      entry.kills = Math.round(Number(payload.kills) || 0);
      entry.total = 30;
    }
    db[mode].push(entry);
    sortEntries(mode, db[mode]);
    if (db[mode].length > 100) db[mode] = db[mode].slice(0, 100);
    writeLocal(db);
    const rank = db[mode].findIndex((e) => e.id === entry.id) + 1;
    return { ok: true, rank, entries: db[mode].slice(0, 50), source: 'local' };
  }

  window.LeaderboardAPI = {
    fetchLeaderboard,
    submitScore,
    isRemote: () => usingRemote,
  };
})();
