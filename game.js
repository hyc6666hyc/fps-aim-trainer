(() => {
  'use strict';

  // ==================== 无畏契约风格参数配置 ====================
  const CONFIG = {
    standEyeHeight: 1.62,     // 站立视线高度（与敌人头部中心 1.62m 齐平，标准爆头线）
    crouchEyeHeight: 1.08,    // 下蹲视线高度
    runSpeed: 4.4,            // 持步枪奔跑速度（无畏契约 Vandal 节奏）
    walkSpeed: 2.35,          // Shift 静步速度
    crouchSpeed: 1.85,        // Ctrl/C 蹲走速度
    moveAccel: 26.0,
    stopFriction: 28.0,       // 高急停阻尼，松键急停干脆
    deadzoneSpeed: 0.72,      // 速度低于此值首枪 100% 精准
    maxMoveSpreadRad: 0.115,  // 满速移动射击最大散布（约 6.6 度）
    playerBounds: { minX: -8.2, maxX: 8.2, minZ: 3.2, maxZ: 11.2 },
    spawnArea: { minX: -9.8, maxX: 9.8, minZ: -18.5, maxZ: -5.0 },
    minTargetSpacing: 2.4,
    fireRateMs: 105,
    bodyDamage: 50,
    headDamage: 160,
    speed100Goal: 100,
    timed30Total: 30,
    timed30IntervalSec: 1.0,
  };

  const WEAPONS = {
    vandal: {
      id: 'vandal',
      name: 'VANDAL-X 战术步枪',
      ammoHtml: '∞ <span>/ 无限弹药</span>',
      runSpeed: 4.4,
      walkSpeed: 2.35,
      crouchSpeed: 1.85,
      fireRateMs: 105,
      bodyDamage: 50,
      headDamage: 160,
      equipTime: 0.28,
      auto: true,
    },
    operator: {
      id: 'operator',
      name: 'OPERATOR 冥驹重狙',
      ammoHtml: '∞ <span>/ 2.5x · 5.0x</span>',
      runSpeed: 3.9,
      walkSpeed: 2.05,
      crouchSpeed: 1.65,
      fireRateMs: 1350,
      bodyDamage: 150,
      headDamage: 255,
      equipTime: 0.44,
      auto: false,
    },
    knife: {
      id: 'knife',
      name: 'BUTTERFLY 蝴蝶刀',
      ammoHtml: 'MELEE <span>/ F 转刀</span>',
      runSpeed: 5.45,
      walkSpeed: 2.85,
      crouchSpeed: 2.25,
      fireRateMs: 380,
      heavyFireRateMs: 660,
      bodyDamage: 50,
      heavyDamage: 100,
      range: 2.6,
      equipTime: 0.36,
      auto: false,
    },
  };

  const WEAPON_ORDER = ['vandal', 'operator', 'knife'];

  const state = {
    mode: 'free',             // 'free' | 'speed100' | 'timed30'
    challengePhase: 'idle',   // 'idle' | 'countdown' | 'running' | 'finished'
    countdownTimer: 0,
    countdownStep: 0,
    elapsedSec: 0,            // speed100 计时
    timedSpawned: 0,          // timed30 已生成个数 (0..30)
    timedBeatTimer: 0,        // timed30 每 1 秒节拍计时器
    lastSpawnPos: null,       // 防止连续刷在同一位置
    pendingResult: null,      // 待提交成绩
    scoreSubmitted: false,

    // 武器系统状态
    weapon: 'vandal',         // 'vandal' | 'operator' | 'knife'
    prevWeapon: 'operator',   // Q 键快速切回目标
    scopeLevel: 0,            // 0 = 关镜, 1 = 2.5x, 2 = 5.0x
    currentFov: 75,
    equipTimer: 0,
    boltAnimTimer: 0,         // 冥驹拉栓动画计时
    knifeInspecting: false,   // 蝴蝶刀 F 检视转刀中
    knifeInspectTime: 0,
    knifeInspectPhase: 0,
    knifeSwingTimer: 0,
    knifeSwingHeavy: false,
    knifeComboAlt: false,     // 轻击左右交替连斩
    knifeFlipTimer: 0,        // 切刀瞬间三段式开合甩刀动画
    camRoll: 0,               // 切刀/挥刀/重狙击杀轻微镜头倾斜手感

    locked: false,
    sensitivity: 1.0,
    targetCount: 5,
    strafeEnabled: false,
    soundEnabled: true,
    shots: 0,
    hits: 0,
    headshots: 0,
    kills: 0,
    score: 0,
    streak: 0,
    yaw: 0,
    pitch: 0,
    eyeHeight: CONFIG.standEyeHeight,
    crouching: false,
    walking: false,
    velocity: new THREE.Vector3(),
    keys: Object.create(null),
    mouseDown: false,
    lastFireTime: 0,
    sprayHeat: 0,
    recoilPitch: 0,
    recoilYaw: 0,
    gunKickZ: 0,
    gunKickRotX: 0,
    walkBobTime: 0,
    muzzleFlashTimer: 0,
  };

  // ==================== DOM 引用 ====================
  const container = document.getElementById('game-container');
  const overlay = document.getElementById('overlay');
  const btnPlay = document.getElementById('btn-play');
  const btnReset = document.getElementById('btn-reset');
  const modeSelector = document.getElementById('mode-selector');
  const rowTargetCount = document.getElementById('row-target-count');

  const optSens = document.getElementById('opt-sens');
  const optSensNum = document.getElementById('opt-sens-num');
  const valSens = document.getElementById('val-sens');
  const sensToast = document.getElementById('sens-toast');
  const optCount = document.getElementById('opt-count');
  const valCount = document.getElementById('val-count');
  const optStrafe = document.getElementById('opt-strafe');
  const optSound = document.getElementById('opt-sound');
  const optColor = document.getElementById('opt-color');

  const cardMode = document.getElementById('card-mode');
  const statModeLabel = document.getElementById('stat-mode-label');
  const statModeVal = document.getElementById('stat-mode-val');
  const labelKills = document.getElementById('label-kills');
  const cardScore = document.getElementById('card-score');
  const elKills = document.getElementById('stat-kills');
  const elScore = document.getElementById('stat-score');
  const elAcc = document.getElementById('stat-acc');
  const elHs = document.getElementById('stat-hs');
  const elStreak = document.getElementById('stat-streak');
  const elCrosshair = document.getElementById('crosshair');
  const elHitmarker = document.getElementById('hitmarker');
  const sniperScope = document.getElementById('sniper-scope');
  const scopeDot = document.getElementById('scope-dot');
  const scopeZoom = document.getElementById('scope-zoom');
  const weaponSlotsEl = document.getElementById('weapon-slots');
  const hudWeaponName = document.getElementById('hud-weapon-name');
  const hudWeaponAmmo = document.getElementById('hud-weapon-ammo');
  const floatingLayer = document.getElementById('floating-layer');
  const killBanner = document.getElementById('kill-banner');
  const kbIcon = document.getElementById('kb-icon');
  const kbLabel = document.getElementById('kb-label');
  const countdownBanner = document.getElementById('countdown-banner');

  // 排行榜 & 结算弹窗 DOM
  const lbTabs = document.getElementById('lb-tabs');
  const lbTbody = document.getElementById('lb-tbody');
  const lbColMain = document.getElementById('lb-col-main');
  const lbSourceBadge = document.getElementById('lb-source-badge');
  const btnRefreshLb = document.getElementById('btn-refresh-lb');

  const resultModal = document.getElementById('result-modal');
  const resBadge = document.getElementById('res-badge');
  const resTitle = document.getElementById('res-title');
  const resHero = document.getElementById('res-hero');
  const resKills = document.getElementById('res-kills');
  const resHs = document.getElementById('res-hs');
  const resAcc = document.getElementById('res-acc');
  const submitForm = document.getElementById('submit-score-form');
  const playerNameInput = document.getElementById('player-name-input');
  const btnSubmitScore = document.getElementById('btn-submit-score');
  const submitStatus = document.getElementById('submit-status');
  const btnRetryChallenge = document.getElementById('btn-retry-challenge');
  const btnBackMenu = document.getElementById('btn-back-menu');

  let currentLbMode = 'speed100';
  let hitmarkerTimer = null;
  let sensToastTimer = null;
  let killBannerTimer = null;

  // ==================== 设置持久化 ====================
  const STORAGE_KEY = 'fps_aim_trainer_settings_v1';
  const NICK_KEY = 'fps_aim_trainer_nickname_v1';

  function saveSettings() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        sensitivity: state.sensitivity,
        targetCount: state.targetCount,
        strafeEnabled: state.strafeEnabled,
        soundEnabled: state.soundEnabled,
        crosshairColor: getComputedStyle(document.documentElement).getPropertyValue('--crosshair-color').trim(),
      }));
    } catch (_) {}
  }

  function applySensitivity(val, showToast = false) {
    const clamped = Math.round(Math.max(0.05, Math.min(5.0, val)) * 100) / 100;
    state.sensitivity = clamped;
    const text = clamped.toFixed(2);
    optSens.value = text;
    if (optSensNum) optSensNum.value = text;
    valSens.textContent = text;
    saveSettings();
    if (showToast && sensToast) {
      sensToast.textContent = `鼠标灵敏度 ${text}`;
      sensToast.classList.add('show');
      clearTimeout(sensToastTimer);
      sensToastTimer = setTimeout(() => sensToast.classList.remove('show'), 1100);
    }
  }

  function loadSettings() {
    try {
      const savedNick = localStorage.getItem(NICK_KEY);
      if (savedNick && playerNameInput) playerNameInput.value = savedNick;
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (typeof saved.sensitivity === 'number') applySensitivity(saved.sensitivity, false);
      if (typeof saved.targetCount === 'number') {
        state.targetCount = Math.max(1, Math.min(8, Math.round(saved.targetCount)));
        optCount.value = String(state.targetCount);
        valCount.textContent = state.targetCount;
      }
      if (typeof saved.strafeEnabled === 'boolean') {
        state.strafeEnabled = saved.strafeEnabled;
        if (optStrafe) optStrafe.checked = saved.strafeEnabled;
      }
      if (typeof saved.soundEnabled === 'boolean') {
        state.soundEnabled = saved.soundEnabled;
        optSound.checked = saved.soundEnabled;
      }
      if (typeof saved.crosshairColor === 'string' && saved.crosshairColor) {
        document.documentElement.style.setProperty('--crosshair-color', saved.crosshairColor);
        optColor.querySelectorAll('.swatch').forEach((s) => {
          s.classList.toggle('active', s.dataset.color === saved.crosshairColor);
        });
      }
    } catch (_) {}
  }

  // ==================== 排行榜渲染 ====================
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[c]));
  }

  function formatTime(ms) {
    return `${(ms / 1000).toFixed(2)}s`;
  }

  function renderLeaderboardRows(mode, entries, source) {
    lbColMain.textContent = mode === 'speed100' ? '用时' : '击杀';
    lbSourceBadge.textContent = source === 'remote'
      ? '● 全服实时排行榜（所有玩家共享）'
      : '● 本地排行榜（部署服务端后自动切全服）';

    if (!entries || entries.length === 0) {
      lbTbody.innerHTML = '<tr><td colspan="5" class="lb-empty">暂无记录，快来抢占榜一！</td></tr>';
      return;
    }

    lbTbody.innerHTML = entries.map((e, idx) => {
      const rank = idx + 1;
      const rankCls = rank <= 3 ? `rank-${rank}` : '';
      const medal = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : rank;
      const mainVal = mode === 'speed100' ? formatTime(e.timeMs) : `${e.kills} / 30`;
      return `<tr class="${rankCls}">
        <td>${medal}</td>
        <td>${escapeHtml(e.name)}</td>
        <td class="lb-main-val">${mainVal}</td>
        <td>${e.headshots}</td>
        <td>${e.accuracy}%</td>
      </tr>`;
    }).join('');
  }

  async function refreshLeaderboard(mode = currentLbMode) {
    currentLbMode = mode;
    lbTabs.querySelectorAll('.lb-tab').forEach((b) => {
      b.classList.toggle('active', b.dataset.lb === mode);
    });
    if (!window.LeaderboardAPI) return;
    const { entries, source } = await window.LeaderboardAPI.fetchLeaderboard(mode);
    renderLeaderboardRows(mode, entries, source);
  }

  // ==================== 无畏契约风格程序化音效 ====================
  let audioCtx = null;
  function ensureAudio() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playBeep(freq, duration = 0.09, vol = 0.2) {
    if (!state.soundEnabled) return;
    ensureAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  function playShootSound() {
    if (!state.soundEnabled) return;
    ensureAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;

    const bufLen = Math.floor(audioCtx.sampleRate * 0.095);
    const buffer = audioCtx.createBuffer(1, bufLen, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufLen * 0.24));
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1450, now);
    filter.frequency.exponentialRampToValueAtTime(280, now + 0.085);
    filter.Q.value = 0.7;

    const noiseGain = audioCtx.createGain();
    noiseGain.gain.setValueAtTime(0.36, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.092);
    noise.connect(filter).connect(noiseGain).connect(audioCtx.destination);
    noise.start(now);

    const osc = audioCtx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(185, now);
    osc.frequency.exponentialRampToValueAtTime(46, now + 0.068);
    const lp = audioCtx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 420;
    const oscGain = audioCtx.createGain();
    oscGain.gain.setValueAtTime(0.28, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.072);
    osc.connect(lp).connect(oscGain).connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.078);
  }

  function playBodyHitSound() {
    if (!state.soundEnabled) return;
    ensureAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(125, now + 0.055);
    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.065);
  }

  function playHeadshotSound(streakCount) {
    if (!state.soundEnabled) return;
    ensureAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;

    // 1. 重低音冲击
    const sub = audioCtx.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(165, now);
    sub.frequency.exponentialRampToValueAtTime(52, now + 0.11);
    const subGain = audioCtx.createGain();
    subGain.gain.setValueAtTime(0.45, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    sub.connect(subGain).connect(audioCtx.destination);
    sub.start(now);
    sub.stop(now + 0.13);

    // 2. 脆裂声
    const crunchLen = Math.floor(audioCtx.sampleRate * 0.055);
    const crunchBuf = audioCtx.createBuffer(1, crunchLen, audioCtx.sampleRate);
    const cData = crunchBuf.getChannelData(0);
    for (let i = 0; i < crunchLen; i++) {
      cData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (crunchLen * 0.2));
    }
    const crunch = audioCtx.createBufferSource();
    crunch.buffer = crunchBuf;
    const hp = audioCtx.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.value = 3800;
    hp.Q.value = 1.4;
    const cGain = audioCtx.createGain();
    cGain.gain.setValueAtTime(0.35, now);
    cGain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    crunch.connect(hp).connect(cGain).connect(audioCtx.destination);
    crunch.start(now);

    // 3. 标志性金属高音 DING
    [1920, 2880, 4120].forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.96, now + 0.19);
      const gain = audioCtx.createGain();
      const vol = idx === 0 ? 0.30 : idx === 1 ? 0.20 : 0.10;
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.20);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.21);
    });

    playKillChime(streakCount, true);
  }

  function playKillChime(streakCount, isHeadshot) {
    if (!state.soundEnabled) return;
    ensureAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime + 0.025;
    const scale = [523.25, 587.33, 659.25, 783.99, 1046.50];
    const step = Math.min(Math.max(1, streakCount), 5) - 1;
    const root = scale[step];
    const ratios = step === 4 ? [1, 1.25, 1.5, 2.0] : [1, 1.5, 2.0];

    ratios.forEach((r, idx) => {
      const osc = audioCtx.createOscillator();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      const delay = idx * 0.018;
      osc.frequency.setValueAtTime(root * r, now + delay);
      const gain = audioCtx.createGain();
      const peak = (isHeadshot ? 0.22 : 0.15) / (idx * 0.55 + 1);
      gain.gain.setValueAtTime(0.001, now + delay);
      gain.gain.linearRampToValueAtTime(peak, now + delay + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, now + delay + (step === 4 ? 0.48 : 0.30));
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + (step === 4 ? 0.50 : 0.32));
    });
  }

  function playFinishFanfare() {
    if (!state.soundEnabled) return;
    ensureAudio();
    if (!audioCtx) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      setTimeout(() => playBeep(f, 0.26, 0.22), idx * 75);
    });
  }

  // 冥驹重狙开火巨响 + 延迟拉栓机械声
  function playOperatorSound() {
    if (!state.soundEnabled) return;
    ensureAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;

    // 1. 雷鸣低频炮击感
    const sub = audioCtx.createOscillator();
    sub.type = 'sawtooth';
    sub.frequency.setValueAtTime(140, now);
    sub.frequency.exponentialRampToValueAtTime(32, now + 0.24);
    const lp = audioCtx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 340;
    const subGain = audioCtx.createGain();
    subGain.gain.setValueAtTime(0.55, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    sub.connect(lp).connect(subGain).connect(audioCtx.destination);
    sub.start(now);
    sub.stop(now + 0.30);

    // 2. 高能量音爆裂响
    const bufLen = Math.floor(audioCtx.sampleRate * 0.26);
    const buffer = audioCtx.createBuffer(1, bufLen, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufLen * 0.22));
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;
    const bp = audioCtx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1800, now);
    bp.frequency.exponentialRampToValueAtTime(220, now + 0.24);
    bp.Q.value = 0.6;
    const nGain = audioCtx.createGain();
    nGain.gain.setValueAtTime(0.52, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    noise.connect(bp).connect(nGain).connect(audioCtx.destination);
    noise.start(now);

    // 3. 延迟拉栓喀嚓声（如果玩家没立刻切刀）
    setTimeout(() => {
      if (state.weapon === 'operator' && state.soundEnabled) {
        playMetalClick(1150, 0.14);
        setTimeout(() => {
          if (state.weapon === 'operator' && state.soundEnabled) playMetalClick(1520, 0.12);
        }, 160);
      }
    }, 420);
  }

  function playScopeSound(level) {
    if (!state.soundEnabled) return;
    playBeep(level === 0 ? 440 : level === 1 ? 780 : 960, 0.045, 0.11);
  }

  // 狙击击杀专属超爽重击音效（更响、更有厚重低频 + 玻璃爆裂 + 洪亮无畏契约击杀钟鸣）
  function playSniperKillSound(streakCount, isHeadshot) {
    if (!state.soundEnabled) return;
    ensureAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;

    // 1. 强力重低音胸口冲击波 (Sub Drop)
    const sub = audioCtx.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(145, now);
    sub.frequency.exponentialRampToValueAtTime(34, now + 0.24);
    const subGain = audioCtx.createGain();
    subGain.gain.setValueAtTime(0.68, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    sub.connect(subGain).connect(audioCtx.destination);
    sub.start(now);
    sub.stop(now + 0.28);

    // 2. 高能量脆裂爆击 (Crisp Shatter)
    const cLen = Math.floor(audioCtx.sampleRate * 0.085);
    const cBuf = audioCtx.createBuffer(1, cLen, audioCtx.sampleRate);
    const cData = cBuf.getChannelData(0);
    for (let i = 0; i < cLen; i++) {
      cData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (cLen * 0.22));
    }
    const crunch = audioCtx.createBufferSource();
    crunch.buffer = cBuf;
    const bp = audioCtx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(isHeadshot ? 4200 : 3100, now);
    bp.Q.value = 1.1;
    const cGain = audioCtx.createGain();
    cGain.gain.setValueAtTime(0.52, now);
    cGain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
    crunch.connect(bp).connect(cGain).connect(audioCtx.destination);
    crunch.start(now);

    // 3. 标志性高亮金属爆裂叮声
    const pingFreqs = isHeadshot ? [2100, 3150, 4400] : [1680, 2520];
    pingFreqs.forEach((f, idx) => {
      const osc = audioCtx.createOscillator();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.exponentialRampToValueAtTime(f * 0.94, now + 0.28);
      const g = audioCtx.createGain();
      g.gain.setValueAtTime(idx === 0 ? 0.36 : 0.22, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.30);
      osc.connect(g).connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.32);
    });

    // 4. 洪亮无畏契约式连杀钟鸣和弦（随 1K->5K ACE 升调，余韵更长更爽）
    const scale = [523.25, 587.33, 659.25, 783.99, 1046.50];
    const step = Math.min(Math.max(1, streakCount), 5) - 1;
    const root = scale[step];
    const chord = step === 4 ? [0.5, 1, 1.25, 1.5, 2.0] : [0.5, 1, 1.5, 2.0];
    const startT = now + 0.015;
    chord.forEach((r, idx) => {
      const osc = audioCtx.createOscillator();
      osc.type = idx <= 1 ? 'triangle' : 'sine';
      const delay = idx * 0.014;
      osc.frequency.setValueAtTime(root * r, startT + delay);
      const gain = audioCtx.createGain();
      const peak = (isHeadshot ? 0.34 : 0.28) / (idx * 0.38 + 1);
      const decay = step === 4 ? 0.68 : 0.48;
      gain.gain.setValueAtTime(0.001, startT + delay);
      gain.gain.linearRampToValueAtTime(peak, startT + delay + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, startT + delay + decay);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(startT + delay);
      osc.stop(startT + delay + decay + 0.02);
    });
  }

  function playMetalClick(freq = 2200, vol = 0.16, ring = false) {
    if (!state.soundEnabled) return;
    ensureAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;

    // 金属柄碰撞短脉冲
    const osc = audioCtx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.58, now + 0.038);
    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.042);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.048);

    // 清脆高频钢刃泛音（类似无畏契约侦察/RGX蝴蝶刀锁死声）
    if (ring) {
      const shing = audioCtx.createOscillator();
      shing.type = 'sine';
      shing.frequency.setValueAtTime(freq * 1.92, now);
      shing.frequency.exponentialRampToValueAtTime(freq * 1.68, now + 0.14);
      const sGain = audioCtx.createGain();
      sGain.gain.setValueAtTime(vol * 0.55, now);
      sGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      shing.connect(sGain).connect(audioCtx.destination);
      shing.start(now);
      shing.stop(now + 0.16);
    }
  }

  // 无畏契约蝴蝶刀经典 4 拍切刀音效：甩出 -> 翻转双击 -> 咔哒锁死带刃鸣！
  function playButterflyEquipSound() {
    if (!state.soundEnabled) return;
    playKnifeSlashSound(false);
    playMetalClick(2150, 0.18, false);
    setTimeout(() => { if (state.weapon === 'knife') playMetalClick(2850, 0.17, false); }, 115);
    setTimeout(() => { if (state.weapon === 'knife') playMetalClick(2400, 0.19, false); }, 235);
    setTimeout(() => { if (state.weapon === 'knife') playMetalClick(3250, 0.26, true); }, 345);
  }

  function playKnifeSlashSound(heavy) {
    if (!state.soundEnabled) return;
    ensureAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const dur = heavy ? 0.16 : 0.10;
    const bufLen = Math.floor(audioCtx.sampleRate * dur);
    const buffer = audioCtx.createBuffer(1, bufLen, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      const env = Math.sin((i / bufLen) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env;
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;
    const bp = audioCtx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(heavy ? 1200 : 1900, now);
    bp.frequency.exponentialRampToValueAtTime(heavy ? 320 : 600, now + dur);
    bp.Q.value = 1.6;
    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(heavy ? 0.36 : 0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    noise.connect(bp).connect(gain).connect(audioCtx.destination);
    noise.start(now);
  }

  // ==================== Three.js 场景初始化 ====================
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x111722);
  scene.fog = new THREE.Fog(0x111722, 24, 62);

  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.05, 120);
  camera.rotation.order = 'YXZ';
  camera.position.set(0, CONFIG.standEyeHeight, 8.0);
  scene.add(camera);

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding;
  container.appendChild(renderer.domElement);

  const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.92);
  scene.add(hemiLight);

  const mainLight = new THREE.DirectionalLight(0xffffff, 0.95);
  mainLight.position.set(6, 16, 10);
  mainLight.castShadow = true;
  mainLight.shadow.mapSize.width = 2048;
  mainLight.shadow.mapSize.height = 2048;
  mainLight.shadow.camera.near = 2;
  mainLight.shadow.camera.far = 50;
  mainLight.shadow.camera.left = -18;
  mainLight.shadow.camera.right = 18;
  mainLight.shadow.camera.top = 18;
  mainLight.shadow.camera.bottom = -26;
  scene.add(mainLight);

  const fillLight = new THREE.DirectionalLight(0x7dd3fc, 0.4);
  fillLight.position.set(-10, 8, -12);
  scene.add(fillLight);

  // ==================== 靶场环境 ====================
  function createGridFloorTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#1b2230';
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.lineWidth = 2;
    for (let i = 0; i <= 512; i += 64) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(512, i); ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(0, 229, 160, 0.16)';
    ctx.lineWidth = 3;
    ctx.strokeRect(0, 0, 512, 512);
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(14, 20);
    tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    return tex;
  }

  function createWallTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#161d29';
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 3;
    for (let x = 0; x <= 512; x += 128) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 512); ctx.stroke();
    }
    for (let y = 0; y <= 512; y += 128) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(6, 2);
    return tex;
  }

  const rangeGroup = new THREE.Group();
  scene.add(rangeGroup);

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(34, 48),
    new THREE.MeshStandardMaterial({ map: createGridFloorTexture(), roughness: 0.78, metalness: 0.1 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0, -6);
  floor.receiveShadow = true;
  rangeGroup.add(floor);

  const wallMat = new THREE.MeshStandardMaterial({ map: createWallTexture(), roughness: 0.85, metalness: 0.15 });

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(34, 9, 0.6), wallMat);
  backWall.position.set(0, 4.5, -25.5);
  backWall.receiveShadow = true;
  rangeGroup.add(backWall);

  const rearWall = new THREE.Mesh(new THREE.BoxGeometry(34, 9, 0.6), wallMat);
  rearWall.position.set(0, 4.5, 13.5);
  rangeGroup.add(rearWall);

  const sideWallGeo = new THREE.BoxGeometry(0.6, 9, 40);
  const leftWall = new THREE.Mesh(sideWallGeo, wallMat);
  leftWall.position.set(-16.5, 4.5, -6);
  rangeGroup.add(leftWall);

  const rightWall = new THREE.Mesh(sideWallGeo, wallMat);
  rightWall.position.set(16.5, 4.5, -6);
  rangeGroup.add(rightWall);

  const headLineMat = new THREE.MeshBasicMaterial({ color: 0xff4655, transparent: true, opacity: 0.28 });
  const backHeadLine = new THREE.Mesh(new THREE.BoxGeometry(32, 0.03, 0.04), headLineMat);
  backHeadLine.position.set(0, 1.62, -25.18);
  rangeGroup.add(backHeadLine);

  const neonMat = new THREE.MeshBasicMaterial({ color: 0x00e5a0 });
  const backStrip = new THREE.Mesh(new THREE.BoxGeometry(30, 0.08, 0.08), neonMat);
  backStrip.position.set(0, 4.6, -25.15);
  rangeGroup.add(backStrip);

  const leftStrip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 36), neonMat);
  leftStrip.position.set(-16.15, 4.6, -6);
  rangeGroup.add(leftStrip);

  const rightStrip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 36), neonMat);
  rightStrip.position.set(16.15, 4.6, -6);
  rangeGroup.add(rightStrip);

  const lampMat = new THREE.MeshBasicMaterial({ color: 0xe2f1ff });
  for (let z = -20; z <= 8; z += 7) {
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(10, 0.12, 0.45), lampMat);
    lamp.position.set(0, 8.6, z);
    rangeGroup.add(lamp);
  }

  const barrier = new THREE.Mesh(
    new THREE.BoxGeometry(19, 0.85, 0.4),
    new THREE.MeshStandardMaterial({ color: 0x243044, roughness: 0.55, metalness: 0.4 })
  );
  barrier.position.set(0, 0.425, 2.2);
  barrier.castShadow = true;
  barrier.receiveShadow = true;
  rangeGroup.add(barrier);

  const barrierTop = new THREE.Mesh(
    new THREE.BoxGeometry(19, 0.06, 0.46),
    new THREE.MeshBasicMaterial({ color: 0x00e5a0 })
  );
  barrierTop.position.set(0, 0.87, 2.2);
  rangeGroup.add(barrierTop);

  const lineMat = new THREE.MeshBasicMaterial({ color: 0x334155 });
  [-4, -12, -20].forEach((zPos) => {
    const line = new THREE.Mesh(new THREE.PlaneGeometry(28, 0.08), lineMat);
    line.rotation.x = -Math.PI / 2;
    line.position.set(0, 0.01, zPos);
    rangeGroup.add(line);
  });

  // ==================== 第一人称三武器模型（步枪 / 冥驹重狙 / 蝴蝶刀） ====================
  const gunPivot = new THREE.Group();
  const gunRestPos = new THREE.Vector3(0.27, -0.25, -0.48);
  gunPivot.position.copy(gunRestPos);
  camera.add(gunPivot);

  const gunDarkMat = new THREE.MeshStandardMaterial({ color: 0x1c2330, roughness: 0.4, metalness: 0.72 });
  const gunAccentMat = new THREE.MeshStandardMaterial({ color: 0x2c394d, roughness: 0.35, metalness: 0.8 });
  const gunGlowMat = new THREE.MeshBasicMaterial({ color: 0x00ff9d });
  const opGoldMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  const bladeSteelMat = new THREE.MeshStandardMaterial({ color: 0xdbe7f3, roughness: 0.18, metalness: 0.94 });

  // --- 1. VANDAL-X 步枪模型 ---
  const vandalModel = new THREE.Group();
  gunPivot.add(vandalModel);

  vandalModel.add(new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.095, 0.44), gunDarkMat));

  const rail = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.02, 0.38), gunAccentMat);
  rail.position.set(0, 0.056, -0.02);
  vandalModel.add(rail);

  const handguard = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.07, 0.26), gunAccentMat);
  handguard.position.set(0, 0.005, -0.32);
  vandalModel.add(handguard);

  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.015, 0.26, 12), gunDarkMat);
  barrel.rotation.x = Math.PI / 2;
  barrel.position.set(0, 0.015, -0.52);
  vandalModel.add(barrel);

  const muzzleBrake = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.06, 10), gunAccentMat);
  muzzleBrake.rotation.x = Math.PI / 2;
  muzzleBrake.position.set(0, 0.015, -0.65);
  vandalModel.add(muzzleBrake);

  const mag = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.16, 0.085), gunDarkMat);
  mag.position.set(0, -0.11, -0.05);
  mag.rotation.x = 0.22;
  vandalModel.add(mag);

  const sightBase = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.03, 0.09), gunDarkMat);
  sightBase.position.set(0, 0.078, 0.03);
  vandalModel.add(sightBase);

  const sightDot = new THREE.Mesh(new THREE.SphereGeometry(0.004, 8, 8), gunGlowMat);
  sightDot.position.set(0, 0.102, 0.03);
  vandalModel.add(sightDot);

  const gunStripe = new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.01, 0.22), gunGlowMat);
  gunStripe.position.set(0, 0.01, -0.04);
  vandalModel.add(gunStripe);

  // --- 2. OPERATOR 冥驹重狙模型 ---
  const operatorModel = new THREE.Group();
  operatorModel.visible = false;
  gunPivot.add(operatorModel);

  const opBody = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.105, 0.56), gunDarkMat);
  opBody.position.set(0, -0.005, 0.02);
  operatorModel.add(opBody);

  const opForend = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.072, 0.36), gunAccentMat);
  opForend.position.set(0, 0.004, -0.36);
  operatorModel.add(opForend);

  const opBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.018, 0.56, 12), gunDarkMat);
  opBarrel.rotation.x = Math.PI / 2;
  opBarrel.position.set(0, 0.02, -0.74);
  operatorModel.add(opBarrel);

  const opMuzzle = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.044, 0.095), gunAccentMat);
  opMuzzle.position.set(0, 0.02, -1.03);
  operatorModel.add(opMuzzle);

  const opMag = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.12, 0.12), gunDarkMat);
  opMag.position.set(0, -0.10, -0.06);
  operatorModel.add(opMag);

  // 高架瞄准镜
  const opScopeMount1 = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.045, 0.028), gunDarkMat);
  opScopeMount1.position.set(0, 0.07, -0.06);
  operatorModel.add(opScopeMount1);
  const opScopeMount2 = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.045, 0.028), gunDarkMat);
  opScopeMount2.position.set(0, 0.07, 0.10);
  operatorModel.add(opScopeMount2);

  const opScopeTube = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.022, 0.34, 16), gunDarkMat);
  opScopeTube.rotation.x = Math.PI / 2;
  opScopeTube.position.set(0, 0.105, 0.01);
  operatorModel.add(opScopeTube);

  const opScopeFront = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.026, 0.09, 16), gunAccentMat);
  opScopeFront.rotation.x = Math.PI / 2;
  opScopeFront.position.set(0, 0.105, -0.19);
  operatorModel.add(opScopeFront);

  const opScopeLens = new THREE.Mesh(new THREE.CircleGeometry(0.028, 16), opGoldMat);
  opScopeLens.position.set(0, 0.105, -0.236);
  opScopeLens.rotation.y = Math.PI;
  operatorModel.add(opScopeLens);

  // 可动枪栓（开火后拉栓动画）
  const opBolt = new THREE.Group();
  opBolt.position.set(0.05, 0.025, 0.14);
  const boltStem = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.055, 8), bladeSteelMat);
  boltStem.rotation.z = Math.PI / 2;
  boltStem.position.x = 0.02;
  opBolt.add(boltStem);
  const boltKnob = new THREE.Mesh(new THREE.SphereGeometry(0.016, 10, 10), gunAccentMat);
  boltKnob.position.x = 0.05;
  opBolt.add(boltKnob);
  operatorModel.add(opBolt);

  const opStripe = new THREE.Mesh(new THREE.BoxGeometry(0.086, 0.012, 0.38), opGoldMat);
  opStripe.position.set(0, 0.018, -0.08);
  operatorModel.add(opStripe);

  // --- 3. BUTTERFLY 蝴蝶刀模型（3 段真实铰链：刀刃 + 安全柄 + 危险柄） ---
  const butterflyModel = new THREE.Group();
  butterflyModel.visible = false;
  butterflyModel.position.set(-0.04, -0.02, 0.06);
  gunPivot.add(butterflyModel);

  const bfSpinRoot = new THREE.Group();
  butterflyModel.add(bfSpinRoot);

  // 刀刃枢轴
  const bfBladePivot = new THREE.Group();
  bfSpinRoot.add(bfBladePivot);

  const bladeMain = new THREE.Mesh(new THREE.BoxGeometry(0.009, 0.032, 0.24), bladeSteelMat);
  bladeMain.position.set(0, 0.004, -0.12);
  bfBladePivot.add(bladeMain);

  const bladeTip = new THREE.Mesh(new THREE.ConeGeometry(0.017, 0.075, 4), bladeSteelMat);
  bladeTip.rotation.x = -Math.PI / 2;
  bladeTip.rotation.z = Math.PI / 4;
  bladeTip.scale.set(0.45, 1, 1.15);
  bladeTip.position.set(0, 0.004, -0.275);
  bfBladePivot.add(bladeTip);

  const bladeEdgeGlow = new THREE.Mesh(new THREE.BoxGeometry(0.011, 0.005, 0.25), gunGlowMat);
  bladeEdgeGlow.position.set(0, -0.012, -0.13);
  bfBladePivot.add(bladeEdgeGlow);

  // 安全柄（右侧铰链）
  const bfSafeHandle = new THREE.Group();
  bfSafeHandle.position.set(0.014, 0.012, 0.0);
  const safeBar = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.022, 0.23), gunDarkMat);
  safeBar.position.set(0, 0, 0.115);
  bfSafeHandle.add(safeBar);
  const safeTrim = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.006, 0.18), gunGlowMat);
  safeTrim.position.set(0, 0, 0.115);
  bfSafeHandle.add(safeTrim);
  bfSpinRoot.add(bfSafeHandle);

  // 危险柄（左侧铰链）
  const bfBiteHandle = new THREE.Group();
  bfBiteHandle.position.set(-0.014, -0.012, 0.0);
  const biteBar = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.022, 0.23), gunAccentMat);
  biteBar.position.set(0, 0, 0.115);
  bfBiteHandle.add(biteBar);
  const biteTrim = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.006, 0.18), opGoldMat);
  biteTrim.position.set(0, 0, 0.115);
  bfBiteHandle.add(biteTrim);
  bfSpinRoot.add(bfBiteHandle);

  // 枪口锚点与火光（步枪/狙共用）
  const muzzleAnchor = new THREE.Object3D();
  muzzleAnchor.position.set(0, 0.015, -0.69);
  gunPivot.add(muzzleAnchor);

  const muzzleFlash = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.075, 0),
    new THREE.MeshBasicMaterial({ color: 0xffe082, transparent: true, opacity: 0.95 })
  );
  muzzleFlash.visible = false;
  muzzleAnchor.add(muzzleFlash);

  const muzzleLight = new THREE.PointLight(0xffb74d, 0, 5.5);
  muzzleAnchor.add(muzzleLight);

  // ==================== 3D 人物高辨识度照片头部贴图 & 队服贴图 ====================
  // 直接将原图清晰面部区域无畸变裁剪到 512x512 贴图，直接贴在 3D 头部正面，远看也能一眼认出是谁！
  const faceCanvas = document.createElement('canvas');
  faceCanvas.width = 512;
  faceCanvas.height = 512;
  const faceCtx = faceCanvas.getContext('2d');
  faceCtx.fillStyle = '#d8a98a';
  faceCtx.fillRect(0, 0, 512, 512);

  const faceTexture = new THREE.CanvasTexture(faceCanvas);
  faceTexture.encoding = THREE.sRGBEncoding;
  faceTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();

  const portraitImg = new Image();
  portraitImg.onload = () => {
    const w = portraitImg.width;
    const h = portraitImg.height;
    // 精准裁剪完整头部（含头发、双耳、完整五官、下巴），无球面畸变直接铺满 3D 头部正面
    const sx = w * 0.305;
    const sy = h * 0.035;
    const sw = w * 0.39;
    const sh = h * 0.345;
    faceCtx.clearRect(0, 0, 512, 512);
    faceCtx.drawImage(portraitImg, sx, sy, sw, sh, 0, 0, 512, 512);
    faceTexture.needsUpdate = true;
  };
  portraitImg.src = window.TARGET_IMAGE_DATA_URL || 'assets/target.jpg';

  function createJerseyTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#f1f5f4';
    ctx.fillRect(0, 0, 512, 512);

    for (let x = 0; x < 512; x += 8) {
      const colH = 95 + ((Math.sin(x * 0.13) + 1) * 58) + ((x * 37) % 70);
      for (let y = 512; y > 512 - colH; y -= 12) {
        if (((x + y) % 19) > 3) {
          ctx.fillStyle = y > 430 ? '#065f46' : '#108962';
          ctx.fillRect(x, y - 9, 5, 9);
        }
      }
    }

    ctx.fillStyle = '#046c4e';
    ctx.fillRect(0, 0, 512, 34);
    ctx.beginPath();
    ctx.moveTo(212, 26);
    ctx.lineTo(256, 98);
    ctx.lineTo(300, 26);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#d8a98a';
    ctx.beginPath();
    ctx.moveTo(226, 26);
    ctx.lineTo(256, 78);
    ctx.lineTo(286, 26);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#047857';
    ctx.beginPath();
    ctx.arc(294, 152, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = '#0ea5e9';
    ctx.beginPath();
    ctx.arc(256, 148, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#047857';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('NEO', 256, 184);

    const tex = new THREE.CanvasTexture(canvas);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  const jerseyTexture = createJerseyTexture();

  // 共享几何体
  const geoHeadBox = new THREE.BoxGeometry(0.30, 0.34, 0.25);
  const geoEar = new THREE.SphereGeometry(0.032, 10, 10);
  const geoNeck = new THREE.CylinderGeometry(0.058, 0.068, 0.11, 14);
  const geoTorso = new THREE.CylinderGeometry(0.225, 0.185, 0.56, 20);
  const geoShoulder = new THREE.SphereGeometry(0.092, 14, 12);
  const geoSleeve = new THREE.CylinderGeometry(0.068, 0.062, 0.24, 14);
  const geoCuff = new THREE.CylinderGeometry(0.064, 0.064, 0.032, 14);
  const geoForearm = new THREE.CylinderGeometry(0.052, 0.042, 0.27, 12);
  const geoHand = new THREE.SphereGeometry(0.046, 10, 10);
  const geoPelvis = new THREE.CylinderGeometry(0.182, 0.175, 0.14, 16);
  const geoThigh = new THREE.CylinderGeometry(0.088, 0.072, 0.42, 14);
  const geoShin = new THREE.CylinderGeometry(0.068, 0.054, 0.40, 14);
  const geoShoe = new THREE.BoxGeometry(0.11, 0.085, 0.24);
  const geoSpawnRing = new THREE.RingGeometry(0.32, 0.44, 32);

  // ==================== 立体人物靶子管理 ====================
  const activeTargets = [];
  const dyingTargets = [];
  const tracers = [];
  const particles = [];

  function findSpawnPosition() {
    for (let attempt = 0; attempt < 40; attempt++) {
      const x = CONFIG.spawnArea.minX + Math.random() * (CONFIG.spawnArea.maxX - CONFIG.spawnArea.minX);
      const z = CONFIG.spawnArea.minZ + Math.random() * (CONFIG.spawnArea.maxZ - CONFIG.spawnArea.minZ);
      let ok = true;
      for (const t of activeTargets) {
        const dx = t.root.position.x - x;
        const dz = t.root.position.z - z;
        if (dx * dx + dz * dz < CONFIG.minTargetSpacing * CONFIG.minTargetSpacing) {
          ok = false;
          break;
        }
      }
      if (ok && state.lastSpawnPos && activeTargets.length === 0) {
        const dx = state.lastSpawnPos.x - x;
        const dz = state.lastSpawnPos.z - z;
        if (dx * dx + dz * dz < 9.0) ok = false; // 竞速/闪电战确保每次刷在不同方位
      }
      if (ok) {
        const p = new THREE.Vector3(x, 0, z);
        state.lastSpawnPos = p.clone();
        return p;
      }
    }
    const p = new THREE.Vector3(
      CONFIG.spawnArea.minX + Math.random() * (CONFIG.spawnArea.maxX - CONFIG.spawnArea.minX),
      0,
      CONFIG.spawnArea.minZ + Math.random() * (CONFIG.spawnArea.maxZ - CONFIG.spawnArea.minZ)
    );
    state.lastSpawnPos = p.clone();
    return p;
  }

  function createHumanoidTarget() {
    const pos = findSpawnPosition();
    const root = new THREE.Group();
    root.position.copy(pos);

    const bodyPivot = new THREE.Group();
    root.add(bodyPivot);

    // 3D 头部 6 面材质：正面(+Z)直接贴清晰照片（带轻微自发光防背光发暗），顶/背面为黑发，左右与下巴为肤色
    const faceFrontMat = new THREE.MeshStandardMaterial({
      map: faceTexture,
      emissiveMap: faceTexture,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.32,
      roughness: 0.65,
      metalness: 0.0,
    });
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x1b1716, roughness: 0.88 });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xd8a98a, roughness: 0.65 });
    const jerseyMat = new THREE.MeshStandardMaterial({ map: jerseyTexture, roughness: 0.62, metalness: 0.04 });
    const sleeveMat = new THREE.MeshStandardMaterial({ color: 0xeef3f2, roughness: 0.65 });
    const greenMat = new THREE.MeshStandardMaterial({ color: 0x047857, roughness: 0.55 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1e2530, roughness: 0.82 });
    const shoeMat = new THREE.MeshStandardMaterial({ color: 0xdce4e2, roughness: 0.55 });

    // BoxGeometry 材质顺序: [+X右, -X左, +Y顶, -Y底, +Z正面(脸), -Z背面(后脑)]
    const headMaterials = [skinMat, skinMat, hairMat, skinMat, faceFrontMat, hairMat];

    const flashableMats = [jerseyMat, sleeveMat, pantsMat, skinMat];
    const hitMeshes = [];

    function registerHitMesh(mesh, zone) {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData.hitbox = zone;
      hitMeshes.push(mesh);
      return mesh;
    }

    // --- 3D 立体照片头部（中心在 y = 1.62m，与站立准星爆头线齐平） ---
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.62, 0);
    bodyPivot.add(headGroup);

    const headBox = registerHitMesh(new THREE.Mesh(geoHeadBox, headMaterials), 'head');
    headGroup.add(headBox);

    [-0.155, 0.155].forEach((ex) => {
      const ear = registerHitMesh(new THREE.Mesh(geoEar, skinMat), 'head');
      ear.scale.set(0.55, 1.15, 0.8);
      ear.position.set(ex, -0.01, -0.02);
      headGroup.add(ear);
    });

    // --- 脖子 ---
    const neck = registerHitMesh(new THREE.Mesh(geoNeck, skinMat), 'body');
    neck.position.set(0, 1.43, 0);
    bodyPivot.add(neck);

    // --- 躯干（白绿电竞队服） ---
    const torso = registerHitMesh(new THREE.Mesh(geoTorso, jerseyMat), 'body');
    torso.scale.set(1.12, 1.0, 0.68);
    torso.position.set(0, 1.14, 0);
    torso.rotation.y = Math.PI;
    bodyPivot.add(torso);

    // --- 左右双臂 ---
    [-1, 1].forEach((side) => {
      const armGroup = new THREE.Group();
      armGroup.position.set(side * 0.295, 1.35, 0);
      armGroup.rotation.z = side * 0.12;
      bodyPivot.add(armGroup);

      armGroup.add(registerHitMesh(new THREE.Mesh(geoShoulder, sleeveMat), 'body'));

      const sleeve = registerHitMesh(new THREE.Mesh(geoSleeve, sleeveMat), 'body');
      sleeve.position.set(0, -0.12, 0);
      armGroup.add(sleeve);

      const cuff = registerHitMesh(new THREE.Mesh(geoCuff, greenMat), 'body');
      cuff.position.set(0, -0.23, 0);
      armGroup.add(cuff);

      const forearm = registerHitMesh(new THREE.Mesh(geoForearm, skinMat), 'body');
      forearm.position.set(0, -0.37, 0.03);
      forearm.rotation.x = -0.18;
      armGroup.add(forearm);

      const hand = registerHitMesh(new THREE.Mesh(geoHand, skinMat), 'body');
      hand.position.set(0, -0.51, 0.06);
      armGroup.add(hand);
    });

    // --- 骨盆与双腿 ---
    const pelvis = registerHitMesh(new THREE.Mesh(geoPelvis, pantsMat), 'body');
    pelvis.scale.set(1.08, 1.0, 0.68);
    pelvis.position.set(0, 0.82, 0);
    bodyPivot.add(pelvis);

    [-0.11, 0.11].forEach((lx) => {
      const thigh = registerHitMesh(new THREE.Mesh(geoThigh, pantsMat), 'body');
      thigh.position.set(lx, 0.58, 0);
      bodyPivot.add(thigh);

      const shin = registerHitMesh(new THREE.Mesh(geoShin, pantsMat), 'body');
      shin.position.set(lx, 0.23, -0.01);
      bodyPivot.add(shin);

      const shoe = registerHitMesh(new THREE.Mesh(geoShoe, shoeMat), 'body');
      shoe.position.set(lx, 0.042, 0.045);
      bodyPivot.add(shoe);
    });

    // 脚底能量光环
    const spawnRing = new THREE.Mesh(
      geoSpawnRing,
      new THREE.MeshBasicMaterial({ color: 0x00e5a0, side: THREE.DoubleSide, transparent: true, opacity: 0.75 })
    );
    spawnRing.rotation.x = -Math.PI / 2;
    spawnRing.position.y = 0.015;
    root.add(spawnRing);

    // 头顶血条
    const hpGroup = new THREE.Group();
    hpGroup.position.set(0, 1.98, 0);
    hpGroup.visible = false;
    bodyPivot.add(hpGroup);

    hpGroup.add(new THREE.Mesh(
      new THREE.PlaneGeometry(0.62, 0.065),
      new THREE.MeshBasicMaterial({ color: 0x0f172a, side: THREE.DoubleSide })
    ));

    const hpFill = new THREE.Mesh(
      new THREE.PlaneGeometry(0.58, 0.042),
      new THREE.MeshBasicMaterial({ color: 0xff4655, side: THREE.DoubleSide })
    );
    hpFill.position.z = 0.004;
    hpGroup.add(hpFill);

    bodyPivot.scale.set(1, 0.05, 1);
    scene.add(root);

    const target = {
      root,
      bodyPivot,
      headGroup,
      spawnRing,
      hpGroup,
      hpFill,
      hitMeshes,
      flashableMats,
      allMats: [faceFrontMat, hairMat, skinMat, jerseyMat, sleeveMat, greenMat, pantsMat, shoeMat, spawnRing.material],
      hp: 100,
      spawnScaleY: 0.05,
      spawnVel: 0,
      hitFlash: 0,
      wobble: 0,
      idlePhase: Math.random() * Math.PI * 2,
      strafeDir: Math.random() < 0.5 ? -1 : 1,
      strafeSpeed: 2.3 + Math.random() * 1.05,
      strafeTimer: 0.65 + Math.random() * 0.9,
      strafePause: 0,
      alive: true,
    };

    hitMeshes.forEach((m) => { m.userData.target = target; });
    activeTargets.push(target);
    return target;
  }

  function disposeTarget(t) {
    scene.remove(t.root);
    t.allMats.forEach((m) => m.dispose());
  }

  function clearAllTargets() {
    while (activeTargets.length > 0) disposeTarget(activeTargets.pop());
    while (dyingTargets.length > 0) disposeTarget(dyingTargets.pop().target);
  }

  function syncFreeTargets() {
    while (activeTargets.length < state.targetCount) {
      createHumanoidTarget();
    }
    while (activeTargets.length > state.targetCount) {
      disposeTarget(activeTargets.pop());
    }
  }

  // ==================== 模式切换与挑战流程 ====================
  function updateModeHudVisibility() {
    const isFree = state.mode === 'free';
    rowTargetCount.style.display = isFree ? 'flex' : 'none';
    cardMode.style.display = isFree ? 'none' : 'flex';
    cardScore.style.display = isFree ? 'flex' : 'none';

    if (state.mode === 'speed100') {
      statModeLabel.textContent = '竞速用时';
      labelKills.textContent = '进度 / 100';
    } else if (state.mode === 'timed30') {
      statModeLabel.textContent = '已出靶子';
      labelKills.textContent = '击杀 / 30';
    } else {
      labelKills.textContent = '击杀 KILLS';
    }
  }

  function selectMode(mode) {
    state.mode = mode;
    modeSelector.querySelectorAll('.mode-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.mode === mode);
    });
    if (mode === 'speed100' || mode === 'timed30') {
      refreshLeaderboard(mode);
    }
    state.challengePhase = 'idle';
    resetStats();
    clearAllTargets();
    if (mode === 'free') {
      syncFreeTargets();
    }
    updateModeHudVisibility();
    updateHud();
  }

  function startChallenge() {
    resultModal.classList.add('hidden');
    resetStats();
    clearAllTargets();
    state.elapsedSec = 0;
    state.timedSpawned = 0;
    state.timedBeatTimer = 0;
    state.pendingResult = null;
    state.scoreSubmitted = false;

    if (state.mode === 'free') {
      state.challengePhase = 'idle';
      syncFreeTargets();
      hideCountdown();
      return;
    }

    // 100 击杀竞速 / 30 秒闪电战：3-2-1 倒计时
    state.challengePhase = 'countdown';
    state.countdownTimer = 2.1; // 3 拍 × 0.7s
    state.countdownStep = 4;
    updateHud();
  }

  function showCountdown(text) {
    countdownBanner.textContent = text;
    countdownBanner.classList.add('show');
  }

  function hideCountdown() {
    countdownBanner.classList.remove('show');
  }

  function finishChallenge() {
    state.challengePhase = 'finished';
    clearAllTargets();
    hideCountdown();
    playFinishFanfare();

    const acc = state.shots > 0 ? Math.round((state.hits / state.shots) * 100) : 0;
    const timeMs = Math.round(state.elapsedSec * 1000);

    state.pendingResult = {
      mode: state.mode,
      timeMs,
      kills: state.kills,
      headshots: state.headshots,
      accuracy: acc,
    };
    state.scoreSubmitted = false;

    if (state.mode === 'speed100') {
      resBadge.textContent = '100 击杀竞速 · 完成';
      resTitle.textContent = '100 个 Bot 全部消灭！';
      resHero.textContent = formatTime(timeMs);
      resKills.textContent = '100 / 100';
    } else {
      resBadge.textContent = '30 秒闪电战 · 结束';
      resTitle.textContent = '30 个 Bot 挑战完成！';
      resHero.textContent = `${state.kills} / 30`;
      resKills.textContent = `${state.kills} / 30`;
    }
    resHs.textContent = String(state.headshots);
    resAcc.textContent = `${acc}%`;
    submitStatus.textContent = '';
    btnSubmitScore.disabled = false;
    btnSubmitScore.textContent = '提交成绩上榜';

    if (document.pointerLockElement) {
      document.exitPointerLock();
    }
    overlay.classList.add('hidden');
    resultModal.classList.remove('hidden');
  }

  // ==================== 弹道示踪线、粒子、击杀勋章 ====================
  function spawnTracer(start, end, isHeadshot) {
    const geo = new THREE.BufferGeometry().setFromPoints([start, end]);
    const mat = new THREE.LineBasicMaterial({
      color: isHeadshot ? 0xffc845 : 0x67e8f9,
      transparent: true,
      opacity: 0.85,
    });
    const line = new THREE.Line(geo, mat);
    scene.add(line);
    tracers.push({ line, life: 0.085, maxLife: 0.085 });
  }

  function spawnParticles(point, colorHex, count) {
    const geo = new THREE.BoxGeometry(0.048, 0.048, 0.048);
    const mat = new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 1 });
    for (let i = 0; i < count; i++) {
      const mesh = new THREE.Mesh(geo, mat.clone());
      mesh.position.copy(point);
      const vel = new THREE.Vector3(
        (Math.random() - 0.5) * 5.6,
        Math.random() * 4.4 + 1.0,
        (Math.random() - 0.5) * 5.6 + 1.2
      );
      scene.add(mesh);
      particles.push({ mesh, vel, life: 0.36 + Math.random() * 0.22, maxLife: 0.55 });
    }
  }

  function showFloatingText(worldPos, text, isHead) {
    const projected = worldPos.clone().project(camera);
    if (projected.z > 1) return;
    const x = (projected.x * 0.5 + 0.5) * window.innerWidth;
    const y = (-projected.y * 0.5 + 0.5) * window.innerHeight;
    const el = document.createElement('div');
    el.className = `float-tag ${isHead ? 'head' : 'body'}`;
    el.textContent = text;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    floatingLayer.appendChild(el);
    setTimeout(() => el.remove(), 680);
  }

  function triggerHitmarker(isHeadshot) {
    elHitmarker.classList.remove('show', 'headshot');
    void elHitmarker.offsetWidth;
    elHitmarker.classList.add('show');
    if (isHeadshot) elHitmarker.classList.add('headshot');
    clearTimeout(hitmarkerTimer);
    hitmarkerTimer = setTimeout(() => {
      elHitmarker.classList.remove('show', 'headshot');
    }, isHeadshot ? 210 : 120);
  }

  function triggerKillBanner(isHeadshot, streakCount) {
    if (!killBanner) return;
    killBanner.classList.remove('show', 'headshot');
    void killBanner.offsetWidth;
    if (isHeadshot) killBanner.classList.add('headshot');
    kbIcon.textContent = streakCount >= 5 ? '★' : (isHeadshot ? '✦' : '✕');
    const streakTag = streakCount >= 5 ? `ACE · ${streakCount}K` : `${streakCount}K`;
    kbLabel.textContent = isHeadshot ? `HEADSHOT · ${streakTag}` : `KILL · ${streakTag}`;
    killBanner.classList.add('show');
    clearTimeout(killBannerTimer);
    killBannerTimer = setTimeout(() => {
      killBanner.classList.remove('show');
    }, 900);
  }

  function updateHud() {
    if (state.mode === 'speed100') {
      elKills.textContent = `${state.kills} / ${CONFIG.speed100Goal}`;
      statModeVal.textContent = `${state.elapsedSec.toFixed(2)}s`;
    } else if (state.mode === 'timed30') {
      elKills.textContent = `${state.kills} / ${CONFIG.timed30Total}`;
      statModeVal.textContent = `${state.timedSpawned} / ${CONFIG.timed30Total}`;
    } else {
      elKills.textContent = state.kills;
    }
    elScore.textContent = state.score;
    const acc = state.shots > 0 ? Math.round((state.hits / state.shots) * 100) : 0;
    const hsRate = state.hits > 0 ? Math.round((state.headshots / state.hits) * 100) : 0;
    elAcc.textContent = `${acc}%`;
    elHs.textContent = `${hsRate}%`;
    elStreak.textContent = state.streak;
  }

  // ==================== 武器切换、开镜与蝴蝶刀机制 ====================
  function setScopeLevel(level) {
    if (state.weapon !== 'operator') level = 0;
    if (state.scopeLevel === level) return;
    state.scopeLevel = level;
    playScopeSound(level);

    const scoped = level > 0;
    sniperScope.classList.toggle('active', scoped);
    elCrosshair.style.opacity = scoped ? '0' : '1';
    gunPivot.visible = !scoped;
    if (scoped) {
      scopeZoom.textContent = level === 1 ? '2.5x' : '5.0x';
    }
  }

  function toggleScope() {
    if (state.weapon !== 'operator' || state.equipTimer > 0 || state.boltAnimTimer > 0) return;
    const next = (state.scopeLevel + 1) % 3; // 0 -> 1 (2.5x) -> 2 (5.0x) -> 0
    setScopeLevel(next);
  }

  function updateWeaponHud() {
    const w = WEAPONS[state.weapon];
    hudWeaponName.textContent = w.name;
    hudWeaponAmmo.innerHTML = w.ammoHtml;
    weaponSlotsEl.querySelectorAll('.w-slot').forEach((el) => {
      el.classList.toggle('active', el.dataset.slot === state.weapon);
    });
  }

  function switchWeapon(nextId) {
    if (!WEAPONS[nextId] || nextId === state.weapon) return;
    state.prevWeapon = state.weapon;
    state.weapon = nextId;
    setScopeLevel(0);
    state.mouseDown = false;
    state.sprayHeat = 0;
    state.boltAnimTimer = 0;
    state.knifeInspecting = false;
    state.knifeSwingTimer = 0;
    state.equipTimer = WEAPONS[nextId].equipTime;

    vandalModel.visible = nextId === 'vandal';
    operatorModel.visible = nextId === 'operator';
    butterflyModel.visible = nextId === 'knife';
    gunPivot.visible = true;
    elCrosshair.style.opacity = '1';

    if (nextId === 'operator') {
      muzzleAnchor.position.set(0, 0.02, -1.07);
      playMetalClick(1280, 0.14);
    } else if (nextId === 'vandal') {
      muzzleAnchor.position.set(0, 0.015, -0.69);
      playMetalClick(1620, 0.12);
    } else if (nextId === 'knife') {
      state.knifeFlipTimer = 0.50;
      state.camRoll = -0.022;
      playButterflyEquipSound();
    }

    updateWeaponHud();
  }

  // ==================== 移动失准 + 连发散布 ====================
  function getCurrentSpreadRad() {
    if (state.weapon === 'knife') return 0;

    const w = WEAPONS[state.weapon];
    const speed = Math.hypot(state.velocity.x, state.velocity.z);
    let moveErr = 0;
    if (speed > CONFIG.deadzoneSpeed) {
      const excess = (speed - CONFIG.deadzoneSpeed) / Math.max(0.5, w.runSpeed - CONFIG.deadzoneSpeed);
      const t = Math.min(1.2, Math.max(0, excess));
      moveErr = Math.pow(t, 1.15) * (state.weapon === 'operator' ? 0.145 : CONFIG.maxMoveSpreadRad);
      if (state.crouching) moveErr *= 0.48;
      else if (state.walking) moveErr *= 0.58;
    }

    if (state.weapon === 'operator') {
      // 冥驹：开镜静止 100% 激光精准；不开镜盲狙有较大随机散布！
      const hipPenalty = state.scopeLevel === 0 ? 0.085 : 0;
      return moveErr + hipPenalty;
    }

    const crouchMul = state.crouching ? 0.72 : 1.0;
    const fireErr = state.sprayHeat * 0.048 * crouchMul;
    return moveErr + fireErr;
  }

  // ==================== 开火与近战判定 ====================
  const raycaster = new THREE.Raycaster();
  const shootDir = new THREE.Vector3();

  function applyHitToTarget(hit, dmg, isHeadshot, countStats, isMelee) {
    const target = hit.object.userData.target;
    if (countStats) {
      state.hits++;
      if (isHeadshot) state.headshots++;
    }

    target.hp -= dmg;
    target.hitFlash = 0.13;
    target.wobble = isHeadshot ? -0.42 : -0.22;

    triggerHitmarker(isHeadshot);
    spawnParticles(hit.point, isHeadshot ? 0xffc845 : 0x38bdf8, isHeadshot ? 20 : 10);

    if (target.hp <= 0) {
      target.alive = false;
      state.kills++;
      state.streak++;
      const pts = isHeadshot ? 150 : 100;
      state.score += pts;

      if (state.weapon === 'operator') {
        playSniperKillSound(state.streak, isHeadshot);
        state.camRoll = (Math.random() < 0.5 ? -1 : 1) * 0.028;
      } else if (isHeadshot) {
        playHeadshotSound(state.streak);
      } else {
        playBodyHitSound();
        playKillChime(state.streak, false);
      }

      triggerKillBanner(isHeadshot, state.streak);
      showFloatingText(
        hit.point.clone().add(new THREE.Vector3(0, 0.2, 0)),
        isHeadshot ? `HEADSHOT +${pts}` : (isMelee ? `KNIFE +${pts}` : `+${pts}`),
        isHeadshot
      );

      const idx = activeTargets.indexOf(target);
      if (idx !== -1) activeTargets.splice(idx, 1);
      dyingTargets.push({
        target,
        fallSpeed: 0,
        knockDir: shootDir.clone().setY(0).normalize(),
        life: 0.36,
      });

      if (state.mode === 'free') {
        syncFreeTargets();
      } else if (state.mode === 'speed100' && state.challengePhase === 'running') {
        if (state.kills >= CONFIG.speed100Goal) {
          updateHud();
          finishChallenge();
          return true;
        }
        createHumanoidTarget();
      }
      if (state.mode === 'timed30' && state.challengePhase === 'running' && state.timedSpawned >= CONFIG.timed30Total) {
        updateHud();
        finishChallenge();
        return true;
      }
    } else {
      playBodyHitSound();
      target.hpGroup.visible = true;
      const ratio = Math.max(0, target.hp / 100);
      target.hpFill.scale.x = ratio;
      target.hpFill.position.x = -(1 - ratio) * 0.29;
      showFloatingText(hit.point.clone().add(new THREE.Vector3(0, 0.12, 0)), `${dmg}`, false);
    }
    return false;
  }

  function swingKnife(heavy) {
    const now = performance.now();
    const w = WEAPONS.knife;
    const cd = heavy ? w.heavyFireRateMs : w.fireRateMs;
    if (state.equipTimer > 0 || now - state.lastFireTime < cd) return;
    state.lastFireTime = now;
    state.knifeInspecting = false;
    state.knifeSwingTimer = heavy ? 0.36 : 0.25;
    state.knifeSwingHeavy = heavy;
    if (!heavy) state.knifeComboAlt = !state.knifeComboAlt;
    state.camRoll = heavy ? 0.032 : (state.knifeComboAlt ? -0.02 : 0.02);
    playKnifeSlashSound(heavy);

    const countStats = state.mode === 'free' || state.challengePhase === 'running';
    if (countStats) state.shots++;

    camera.getWorldDirection(shootDir);
    raycaster.set(camera.position, shootDir);
    raycaster.far = w.range;

    const allHitMeshes = [];
    for (const t of activeTargets) {
      for (const m of t.hitMeshes) allHitMeshes.push(m);
    }
    const hits = raycaster.intersectObjects(allHitMeshes, false);
    raycaster.far = Infinity;

    if (hits.length > 0) {
      const hit = hits[0];
      const isHead = hit.object.userData.hitbox === 'head';
      const dmg = heavy ? w.heavyDamage : w.bodyDamage;
      const ended = applyHitToTarget(hit, dmg, isHead && heavy, countStats, true);
      if (ended) return;
    }
    updateHud();
  }

  function fireWeapon() {
    if (state.weapon === 'knife') {
      swingKnife(false);
      return;
    }

    const now = performance.now();
    const w = WEAPONS[state.weapon];
    if (state.equipTimer > 0 || now - state.lastFireTime < w.fireRateMs) return;
    state.lastFireTime = now;

    const countStats = state.mode === 'free' || state.challengePhase === 'running';
    if (countStats) state.shots++;

    const isOp = state.weapon === 'operator';
    if (isOp) playOperatorSound();
    else playShootSound();

    const spreadRad = getCurrentSpreadRad();
    camera.getWorldDirection(shootDir);
    if (spreadRad > 0.0001) {
      const angle = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * spreadRad;
      const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
      const up = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion);
      shootDir
        .addScaledVector(right, Math.cos(angle) * Math.tan(r))
        .addScaledVector(up, Math.sin(angle) * Math.tan(r))
        .normalize();
    }

    raycaster.set(camera.position, shootDir);
    raycaster.far = Infinity;

    const allHitMeshes = [];
    for (const t of activeTargets) {
      for (const m of t.hitMeshes) allHitMeshes.push(m);
    }
    const hits = raycaster.intersectObjects(allHitMeshes, false);

    const crouchMul = state.crouching ? 0.72 : 1.0;
    if (isOp) {
      // 冥驹开火：强后坐力 + 自动关镜 + 触发拉栓动画
      setScopeLevel(0);
      state.boltAnimTimer = 0.85;
      state.gunKickZ = 0.16;
      state.gunKickRotX = 0.24;
      state.recoilPitch = Math.min(state.recoilPitch + 0.055 * crouchMul, 0.11);
      state.muzzleFlashTimer = 0.065;
      muzzleFlash.scale.setScalar(1.65);
    } else {
      state.gunKickZ = 0.082 * crouchMul;
      state.gunKickRotX = 0.105 * crouchMul;
      state.recoilPitch = Math.min(state.recoilPitch + 0.013 * crouchMul, 0.075);
      if (state.sprayHeat > 0.25) {
        state.recoilYaw += (Math.random() - 0.5) * 0.012 * crouchMul;
      }
      state.sprayHeat = Math.min(1.0, state.sprayHeat + 0.26);
      state.muzzleFlashTimer = 0.042;
      muzzleFlash.scale.setScalar(1.0);
    }

    muzzleFlash.visible = true;
    muzzleFlash.rotation.z = Math.random() * Math.PI;
    muzzleLight.intensity = isOp ? 6.5 : 4.2;

    const muzzleWorld = new THREE.Vector3();
    muzzleAnchor.getWorldPosition(muzzleWorld);

    if (hits.length > 0) {
      const hit = hits[0];
      const isHeadshot = hit.object.userData.hitbox === 'head';
      const dmg = isHeadshot ? w.headDamage : w.bodyDamage;
      spawnTracer(muzzleWorld, hit.point, isHeadshot || isOp);
      const ended = applyHitToTarget(hit, dmg, isHeadshot, countStats, false);
      if (ended) return;
    } else {
      state.streak = 0;
      const envHits = raycaster.intersectObjects([backWall, leftWall, rightWall, floor], false);
      const endPoint = envHits.length > 0
        ? envHits[0].point
        : camera.position.clone().addScaledVector(shootDir, 45);
      spawnTracer(muzzleWorld, endPoint, isOp);
      if (envHits.length > 0) {
        spawnParticles(envHits[0].point, isOp ? 0xffc845 : 0x94a3b8, isOp ? 8 : 4);
      }
    }

    updateHud();
  }

  // ==================== 输入与菜单事件 ====================
  function requestLock() {
    ensureAudio();
    // 尝试在全屏时锁定键盘（Chrome/Edge 下可防止 Ctrl+W 蹲走误关标签页）
    if (document.fullscreenElement && navigator.keyboard && typeof navigator.keyboard.lock === 'function') {
      navigator.keyboard.lock(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ControlLeft']).catch(() => {});
    }
    try {
      const result = renderer.domElement.requestPointerLock();
      if (result && typeof result.catch === 'function') {
        result.catch(() => {});
      }
    } catch (_) {}
  }

  // 防止在非全屏下按 Ctrl+W（蹲下+前进）直接关闭网页导致“闪退”
  window.addEventListener('beforeunload', (e) => {
    if (state.locked) {
      e.preventDefault();
      e.returnValue = '';
    }
  });

  document.addEventListener('pointerlockchange', () => {
    state.locked = document.pointerLockElement === renderer.domElement;
    if (state.locked) {
      overlay.classList.add('hidden');
      resultModal.classList.add('hidden');
      if (state.mode !== 'free' && (state.challengePhase === 'idle' || state.challengePhase === 'finished')) {
        startChallenge();
      }
    } else {
      state.mouseDown = false;
      state.crouching = false;
      state.walking = false;
      setScopeLevel(0);
      for (const k in state.keys) state.keys[k] = false;
      if (state.challengePhase !== 'finished') {
        btnPlay.textContent = (state.challengePhase === 'running' || state.shots > 0) ? '继续射击' : '点击开始射击';
        overlay.classList.remove('hidden');
        refreshLeaderboard(currentLbMode);
      }
    }
  });

  document.addEventListener('mousemove', (e) => {
    if (!state.locked) return;
    // 开镜时按 FOV 比例自动缩放灵敏度，狙击微调更丝滑
    const fovScale = Math.tan(THREE.MathUtils.degToRad(state.currentFov * 0.5)) / Math.tan(THREE.MathUtils.degToRad(75 * 0.5));
    const scale = 0.0021 * state.sensitivity * fovScale;
    state.yaw -= e.movementX * scale;
    state.pitch -= e.movementY * scale;
    state.pitch = Math.max(-Math.PI / 2 + 0.06, Math.min(Math.PI / 2 - 0.06, state.pitch));
  });

  // 拦截右键默认行为与网页级鼠标手势插件（捕获阶段拦截）
  function blockRightClick(e) {
    if (!state.locked) return;
    if (e.type === 'contextmenu' || e.button === 2 || (e.buttons & 2)) {
      e.preventDefault();
      e.stopPropagation();
    }
  }
  window.addEventListener('contextmenu', blockRightClick, true);
  window.addEventListener('auxclick', blockRightClick, true);
  window.addEventListener('pointerdown', blockRightClick, true);
  window.addEventListener('pointerup', blockRightClick, true);

  window.addEventListener('mousedown', (e) => {
    if (!state.locked) return;
    if (e.button === 0) {
      state.mouseDown = true;
      fireWeapon();
    } else if (e.button === 2) {
      e.preventDefault();
      e.stopPropagation();
      if (state.weapon === 'operator') {
        toggleScope();
      } else if (state.weapon === 'knife') {
        swingKnife(true);
      }
    }
  }, true);

  window.addEventListener('mouseup', (e) => {
    if (e.button === 0) state.mouseDown = false;
    if (state.locked && e.button === 2) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);

  window.addEventListener('wheel', (e) => {
    if (!state.locked) return;
    const idx = WEAPON_ORDER.indexOf(state.weapon);
    const dir = e.deltaY > 0 ? 1 : -1;
    const nextIdx = (idx + dir + WEAPON_ORDER.length) % WEAPON_ORDER.length;
    switchWeapon(WEAPON_ORDER[nextIdx]);
  }, { passive: true });

  window.addEventListener('keydown', (e) => {
    const code = e.code;
    if (state.locked && (e.ctrlKey || code === 'ControlLeft' || code === 'ControlRight')) {
      if (code === 'KeyW' || code === 'KeyA' || code === 'KeyS' || code === 'KeyD' || code === 'KeyR') {
        e.preventDefault();
      }
    }
    state.keys[code] = true;
    if (state.locked) {
      if (code === 'Digit1') switchWeapon('vandal');
      if (code === 'Digit2') switchWeapon('operator');
      if (code === 'Digit3') switchWeapon('knife');
      if (code === 'KeyQ') switchWeapon(state.prevWeapon);
      if (code === 'KeyE' && state.weapon === 'operator') toggleScope();
      if ((code === 'KeyF' || code === 'KeyY') && state.weapon === 'knife') {
        state.knifeInspecting = !state.knifeInspecting;
        state.knifeInspectTime = 0;
        state.knifeInspectPhase = 0;
        if (state.knifeInspecting) playMetalClick(2750, 0.18, true);
      }
      if (code === 'KeyR' && !e.ctrlKey) {
        if (state.mode === 'free') resetStats();
        else startChallenge();
      }
      if (code === 'BracketLeft' || code === 'Minus') applySensitivity(state.sensitivity - 0.05, true);
      if (code === 'BracketRight' || code === 'Equal') applySensitivity(state.sensitivity + 0.05, true);
    }
  });

  window.addEventListener('keyup', (e) => {
    state.keys[e.code] = false;
  });

  function resetStats() {
    state.shots = 0;
    state.hits = 0;
    state.headshots = 0;
    state.kills = 0;
    state.score = 0;
    state.streak = 0;
    updateHud();
  }

  modeSelector.addEventListener('click', (e) => {
    const btn = e.target.closest('.mode-btn');
    if (!btn) return;
    selectMode(btn.dataset.mode);
  });

  lbTabs.addEventListener('click', (e) => {
    const tab = e.target.closest('.lb-tab');
    if (!tab) return;
    refreshLeaderboard(tab.dataset.lb);
  });

  btnRefreshLb.addEventListener('click', () => refreshLeaderboard(currentLbMode));

  btnPlay.addEventListener('click', requestLock);
  btnReset.addEventListener('click', () => {
    if (state.mode === 'free') {
      resetStats();
    } else {
      state.challengePhase = 'idle';
      resetStats();
      clearAllTargets();
      btnPlay.textContent = '点击开始挑战';
    }
  });

  // 结算弹窗事件
  submitForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!state.pendingResult || state.scoreSubmitted) return;
    const name = (playerNameInput.value || '').trim() || '匿名特工';
    try { localStorage.setItem(NICK_KEY, name); } catch (_) {}

    btnSubmitScore.disabled = true;
    btnSubmitScore.textContent = '提交中…';
    submitStatus.textContent = '';

    const res = await window.LeaderboardAPI.submitScore({
      ...state.pendingResult,
      name,
    });

    if (res.ok) {
      state.scoreSubmitted = true;
      btnSubmitScore.textContent = '已上榜 ✓';
      const scope = res.source === 'remote' ? '全服' : '本地';
      submitStatus.textContent = `🎉 恭喜！你在${scope}排行榜当前位列第 #${res.rank} 名！`;
      renderLeaderboardRows(state.pendingResult.mode, res.entries, res.source);
      currentLbMode = state.pendingResult.mode;
    } else {
      btnSubmitScore.disabled = false;
      btnSubmitScore.textContent = '提交成绩上榜';
      submitStatus.textContent = `提交失败：${res.error || '请稍后重试'}`;
    }
  });

  btnRetryChallenge.addEventListener('click', () => {
    resultModal.classList.add('hidden');
    state.challengePhase = 'idle';
    requestLock();
  });

  btnBackMenu.addEventListener('click', () => {
    resultModal.classList.add('hidden');
    state.challengePhase = 'idle';
    overlay.classList.remove('hidden');
    refreshLeaderboard(state.mode === 'timed30' ? 'timed30' : 'speed100');
  });

  optSens.addEventListener('input', () => applySensitivity(parseFloat(optSens.value), false));
  if (optSensNum) {
    optSensNum.addEventListener('change', () => {
      const parsed = parseFloat(optSensNum.value);
      if (!Number.isNaN(parsed)) applySensitivity(parsed, false);
      else optSensNum.value = state.sensitivity.toFixed(2);
    });
  }

  optCount.addEventListener('input', () => {
    state.targetCount = parseInt(optCount.value, 10);
    valCount.textContent = state.targetCount;
    if (state.mode === 'free') syncFreeTargets();
    saveSettings();
  });

  if (optStrafe) {
    optStrafe.addEventListener('change', () => {
      state.strafeEnabled = optStrafe.checked;
      saveSettings();
    });
  }

  optSound.addEventListener('change', () => {
    state.soundEnabled = optSound.checked;
    saveSettings();
  });

  optColor.addEventListener('click', (e) => {
    const btn = e.target.closest('.swatch');
    if (!btn) return;
    optColor.querySelectorAll('.swatch').forEach((s) => s.classList.remove('active'));
    btn.classList.add('active');
    document.documentElement.style.setProperty('--crosshair-color', btn.dataset.color);
    saveSettings();
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // ==================== 初始化与主循环 ====================
  loadSettings();
  updateModeHudVisibility();
  updateWeaponHud();
  syncFreeTargets();
  updateHud();
  refreshLeaderboard('speed100');

  let prevTime = performance.now();
  const forwardVec = new THREE.Vector3();
  const rightVec = new THREE.Vector3();
  const wishDir = new THREE.Vector3();

  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min((now - prevTime) / 1000, 0.05);
    prevTime = now;

    // 0. 挑战模式倒计时 & 定时刷靶逻辑（仅锁定视角时推进）
    if (state.locked && state.mode !== 'free') {
      if (state.challengePhase === 'countdown') {
        state.countdownTimer -= dt;
        const step = Math.ceil(state.countdownTimer / 0.7);
        if (step !== state.countdownStep && step > 0) {
          state.countdownStep = step;
          showCountdown(String(step));
          playBeep(660, 0.09, 0.18);
        }
        if (state.countdownTimer <= 0) {
          state.challengePhase = 'running';
          showCountdown('GO!');
          playBeep(1046.5, 0.18, 0.24);
          setTimeout(hideCountdown, 420);

          if (state.mode === 'speed100') {
            createHumanoidTarget();
          } else if (state.mode === 'timed30') {
            state.timedSpawned = 1;
            state.timedBeatTimer = 0;
            createHumanoidTarget();
          }
          updateHud();
        }
      } else if (state.challengePhase === 'running') {
        if (state.mode === 'speed100') {
          state.elapsedSec += dt;
          statModeVal.textContent = `${state.elapsedSec.toFixed(2)}s`;
        } else if (state.mode === 'timed30') {
          state.timedBeatTimer += dt;
          if (state.timedBeatTimer >= CONFIG.timed30IntervalSec) {
            state.timedBeatTimer -= CONFIG.timed30IntervalSec;
            // 移除未在 1 秒内打掉的旧 Bot
            while (activeTargets.length > 0) {
              disposeTarget(activeTargets.pop());
            }
            if (state.timedSpawned >= CONFIG.timed30Total) {
              finishChallenge();
            } else {
              state.timedSpawned++;
              createHumanoidTarget();
              updateHud();
            }
          }
        }
      }
    }

    // 1. 持续开火（仅自动步枪支持按住连发）
    if (state.locked && state.mouseDown && WEAPONS[state.weapon].auto) {
      fireWeapon();
    }

    // 2. WASD 移动 + Shift 静步 + Ctrl/C 下蹲（不同武器移速不同：蝴蝶刀最快、冥驹最沉）
    const activeWep = WEAPONS[state.weapon];
    if (state.locked) {
      state.crouching = Boolean(state.keys['ControlLeft'] || state.keys['ControlRight'] || state.keys['KeyC']);
      state.walking = Boolean(state.keys['ShiftLeft'] || state.keys['ShiftRight']);

      let maxSpeed = state.crouching
        ? activeWep.crouchSpeed
        : (state.walking ? activeWep.walkSpeed : activeWep.runSpeed);
      if (state.scopeLevel > 0) maxSpeed *= 0.62; // 开镜移动更慢

      wishDir.set(0, 0, 0);
      forwardVec.set(-Math.sin(state.yaw), 0, -Math.cos(state.yaw));
      rightVec.set(Math.cos(state.yaw), 0, -Math.sin(state.yaw));

      if (state.keys['KeyW']) wishDir.add(forwardVec);
      if (state.keys['KeyS']) wishDir.sub(forwardVec);
      if (state.keys['KeyD']) wishDir.add(rightVec);
      if (state.keys['KeyA']) wishDir.sub(rightVec);

      if (wishDir.lengthSq() > 0) {
        wishDir.normalize().multiplyScalar(maxSpeed);
        state.velocity.lerp(wishDir, Math.min(1, CONFIG.moveAccel * dt));
      } else {
        state.velocity.lerp(new THREE.Vector3(0, 0, 0), Math.min(1, CONFIG.stopFriction * dt));
        if (state.velocity.lengthSq() < 0.002) state.velocity.set(0, 0, 0);
      }

      camera.position.x = THREE.MathUtils.clamp(
        camera.position.x + state.velocity.x * dt,
        CONFIG.playerBounds.minX,
        CONFIG.playerBounds.maxX
      );
      camera.position.z = THREE.MathUtils.clamp(
        camera.position.z + state.velocity.z * dt,
        CONFIG.playerBounds.minZ,
        CONFIG.playerBounds.maxZ
      );
    }

    const targetEyeY = state.crouching ? CONFIG.crouchEyeHeight : CONFIG.standEyeHeight;
    state.eyeHeight = THREE.MathUtils.lerp(state.eyeHeight, targetEyeY, Math.min(1, 16 * dt));
    camera.position.y = state.eyeHeight;

    // 冥驹开镜 FOV 平滑切换 (75° / 30° / 15°)
    const targetFov = state.scopeLevel === 2 ? 15 : (state.scopeLevel === 1 ? 30 : 75);
    if (Math.abs(state.currentFov - targetFov) > 0.05) {
      state.currentFov = THREE.MathUtils.lerp(state.currentFov, targetFov, Math.min(1, 22 * dt));
      camera.fov = state.currentFov;
      camera.updateProjectionMatrix();
    }

    // 3. 后坐力与连发散布恢复
    state.sprayHeat = Math.max(0, state.sprayHeat - dt * 1.85);
    state.recoilPitch = THREE.MathUtils.lerp(state.recoilPitch, 0, Math.min(1, 14 * dt));
    state.recoilYaw = THREE.MathUtils.lerp(state.recoilYaw, 0, Math.min(1, 14 * dt));
    state.camRoll = THREE.MathUtils.lerp(state.camRoll, 0, Math.min(1, 13 * dt));

    camera.rotation.y = state.yaw + state.recoilYaw;
    camera.rotation.x = THREE.MathUtils.clamp(
      state.pitch + state.recoilPitch,
      -Math.PI / 2 + 0.04,
      Math.PI / 2 - 0.04
    );
    camera.rotation.z = state.camRoll;

    // 4. 动态准星 & 狙击镜红点精准提示
    const spreadRad = getCurrentSpreadRad();
    const baseGap = state.crouching ? 3.5 : 4.5;
    const dynamicGap = Math.min(34, baseGap + spreadRad * 240);
    elCrosshair.style.setProperty('--gap', `${dynamicGap.toFixed(1)}px`);

    const speed = Math.hypot(state.velocity.x, state.velocity.z);
    if (scopeDot) {
      scopeDot.classList.toggle('inaccurate', speed > CONFIG.deadzoneSpeed);
    }

    // 5. 武器动画（切枪抬起、步枪/狙后坐力、冥驹拉栓、蝴蝶刀甩刀与 F 转刀）
    if (state.equipTimer > 0) state.equipTimer = Math.max(0, state.equipTimer - dt);

    if (speed > 0.25 && state.locked) {
      state.walkBobTime += dt * (state.crouching ? 6.5 : (state.weapon === 'knife' ? 11.2 : 9.5));
    }
    const bobScale = Math.min(1, speed / activeWep.runSpeed) * (state.crouching ? 0.45 : 1.0);
    const bobX = Math.cos(state.walkBobTime) * 0.007 * bobScale;
    const bobY = Math.abs(Math.sin(state.walkBobTime)) * 0.009 * bobScale;

    state.gunKickZ = THREE.MathUtils.lerp(state.gunKickZ, 0, Math.min(1, 15 * dt));
    state.gunKickRotX = THREE.MathUtils.lerp(state.gunKickRotX, 0, Math.min(1, 15 * dt));

    const equipDrop = state.equipTimer > 0 ? (state.equipTimer / activeWep.equipTime) * 0.18 : 0;
    const crouchGunOffset = state.crouching ? -0.025 : 0;
    gunPivot.position.set(
      gunRestPos.x + bobX,
      gunRestPos.y - bobY + crouchGunOffset - equipDrop,
      gunRestPos.z + state.gunKickZ
    );
    gunPivot.rotation.set(state.gunKickRotX - equipDrop * 1.4, 0, 0);

    // 冥驹拉栓动画
    if (state.boltAnimTimer > 0) {
      state.boltAnimTimer = Math.max(0, state.boltAnimTimer - dt);
      const p = 1 - state.boltAnimTimer / 0.85;
      // 0.35..0.85 阶段拉栓后拉再推回
      if (p > 0.3 && p < 0.85) {
        const pull = Math.sin(((p - 0.3) / 0.55) * Math.PI);
        opBolt.position.z = 0.14 + pull * 0.095;
        opBolt.rotation.z = pull * 0.85;
        gunPivot.rotation.z = pull * 0.16;
      } else {
        opBolt.position.z = 0.14;
        opBolt.rotation.z = 0;
      }
    } else {
      opBolt.position.z = 0.14;
      opBolt.rotation.z = 0;
    }

    // 蝴蝶刀动画：无畏契约三段式切刀甩开 / 左右交替连斩与重刺 / F 键节奏转刀
    if (state.weapon === 'knife') {
      if (state.knifeFlipTimer > 0) {
        state.knifeFlipTimer = Math.max(0, state.knifeFlipTimer - dt);
        const t = 1 - state.knifeFlipTimer / 0.50; // 0 -> 1
        if (t < 0.34) {
          // 阶段 1：迅猛上挑甩开
          const p = t / 0.34;
          const ease = 1 - Math.pow(1 - p, 3);
          bfSpinRoot.position.set(-0.04 * ease, -0.08 * (1 - ease) + 0.04 * ease, -0.05 * ease);
          bfSpinRoot.rotation.set(ease * 0.95, ease * Math.PI * 1.1, ease * 0.75);
          bfSafeHandle.rotation.y = ease * 2.75;
          bfBiteHandle.rotation.y = -ease * 2.55;
          bfBladePivot.rotation.y = ease * 0.65;
        } else if (t < 0.72) {
          // 阶段 2：绕指高速反转花式
          const p = (t - 0.34) / 0.38;
          bfSpinRoot.position.set(-0.04 + Math.sin(p * Math.PI) * 0.03, 0.04 + Math.sin(p * Math.PI) * 0.04, -0.05);
          bfSpinRoot.rotation.set(0.95 * (1 - p), Math.PI * (1.1 + p * 0.9), 0.75 * Math.cos(p * Math.PI));
          bfSafeHandle.rotation.y = Math.cos(p * Math.PI) * 2.65;
          bfBiteHandle.rotation.y = -Math.cos(p * Math.PI) * 2.55;
          bfBladePivot.rotation.y = Math.sin(p * Math.PI * 2) * 0.9;
        } else {
          // 阶段 3：清脆锁死回弹定格 (Snap Lock-in)
          const p = (t - 0.72) / 0.28;
          const snap = Math.sin(p * Math.PI) * 0.14;
          bfSpinRoot.position.set(
            THREE.MathUtils.lerp(-0.04, 0, p),
            THREE.MathUtils.lerp(0.04, 0, p) + snap * 0.25,
            THREE.MathUtils.lerp(-0.05, 0, p) - snap * 0.2
          );
          bfSpinRoot.rotation.set(0.12 - snap, -0.32 + snap * 0.6, 0.18 + snap * 0.8);
          bfSafeHandle.rotation.y = THREE.MathUtils.lerp(-0.55, 0, Math.min(1, p * 1.6));
          bfBiteHandle.rotation.y = THREE.MathUtils.lerp(0.55, 0, Math.min(1, p * 1.6));
          bfBladePivot.rotation.y = 0;
        }
      } else if (state.knifeSwingTimer > 0) {
        const total = state.knifeSwingHeavy ? 0.36 : 0.25;
        state.knifeSwingTimer = Math.max(0, state.knifeSwingTimer - dt);
        const p = 1 - state.knifeSwingTimer / total;
        const arc = Math.sin(p * Math.PI);
        if (state.knifeSwingHeavy) {
          // 右键重击：蓄力反手猛刺
          const thrust = p < 0.25 ? -(p / 0.25) * 0.08 : Math.sin(((p - 0.25) / 0.75) * Math.PI) * 0.32;
          bfSpinRoot.position.set(-arc * 0.11, arc * 0.05, -thrust);
          bfSpinRoot.rotation.set(-arc * 0.85, arc * 0.45, -arc * 1.35);
        } else {
          // 左键轻击：左右交替快划连斩
          const dir = state.knifeComboAlt ? 1 : -1;
          bfSpinRoot.position.set(-arc * 0.16 * dir - 0.04, -arc * 0.04, -arc * 0.15);
          bfSpinRoot.rotation.set(arc * 0.38, arc * 1.35 * dir, arc * 0.95 * dir);
        }
        bfSafeHandle.rotation.y = 0;
        bfBiteHandle.rotation.y = 0;
        bfBladePivot.rotation.y = 0;
      } else if (state.knifeInspecting) {
        state.knifeInspectTime += dt;
        const t = state.knifeInspectTime;
        const beat = Math.floor(t / 0.32);
        if (beat > state.knifeInspectPhase) {
          state.knifeInspectPhase = beat;
          const isSnap = beat % 3 === 0;
          playMetalClick(isSnap ? 3150 : 2250 + (beat % 2) * 450, isSnap ? 0.16 : 0.11, isSnap);
        }
        bfSpinRoot.position.set(-0.07, 0.055 + Math.sin(t * 5.5) * 0.022, -0.05);
        bfSpinRoot.rotation.set(Math.sin(t * 4.8) * 0.75, t * 8.4, Math.cos(t * 4.8) * 0.95);
        bfSafeHandle.rotation.y = Math.sin(t * 9.8) * 2.5;
        bfBiteHandle.rotation.y = -Math.sin(t * 9.8) * 2.5;
        bfBladePivot.rotation.y = Math.cos(t * 9.8) * 1.35;
      } else {
        bfSpinRoot.position.lerp(new THREE.Vector3(0, 0, 0), Math.min(1, 16 * dt));
        bfSpinRoot.rotation.set(
          THREE.MathUtils.lerp(bfSpinRoot.rotation.x, 0.12, Math.min(1, 14 * dt)),
          THREE.MathUtils.lerp(bfSpinRoot.rotation.y, -0.32, Math.min(1, 14 * dt)),
          THREE.MathUtils.lerp(bfSpinRoot.rotation.z, 0.18, Math.min(1, 14 * dt))
        );
        bfSafeHandle.rotation.y = THREE.MathUtils.lerp(bfSafeHandle.rotation.y, 0, Math.min(1, 16 * dt));
        bfBiteHandle.rotation.y = THREE.MathUtils.lerp(bfBiteHandle.rotation.y, 0, Math.min(1, 16 * dt));
        bfBladePivot.rotation.y = THREE.MathUtils.lerp(bfBladePivot.rotation.y, 0, Math.min(1, 16 * dt));
      }
    }

    if (state.muzzleFlashTimer > 0) {
      state.muzzleFlashTimer -= dt;
      if (state.muzzleFlashTimer <= 0) {
        muzzleFlash.visible = false;
        muzzleLight.intensity = 0;
      }
    }

    // 6. 活跃 3D 人物动画（含可选左右急停移动靶）
    for (const t of activeTargets) {
      const force = (1 - t.spawnScaleY) * 165;
      t.spawnVel = (t.spawnVel + force * dt) * Math.exp(-14 * dt);
      t.spawnScaleY = Math.max(0.05, t.spawnScaleY + t.spawnVel * dt);

      t.idlePhase += dt * 2.4;
      const breath = 1 + Math.sin(t.idlePhase) * 0.006;
      t.bodyPivot.scale.set(1, t.spawnScaleY * breath, 1);

      // 移动靶：模拟无畏契约机器人左右横移 + 短暂急停变向
      let strafeLean = 0;
      if (state.strafeEnabled && state.locked) {
        if (t.strafePause > 0) {
          t.strafePause -= dt;
        } else {
          t.strafeTimer -= dt;
          t.root.position.x += t.strafeDir * t.strafeSpeed * dt;
          strafeLean = -t.strafeDir * 0.055;
          // 走到边界反向
          if (t.root.position.x <= CONFIG.spawnArea.minX) {
            t.root.position.x = CONFIG.spawnArea.minX;
            t.strafeDir = 1;
            t.strafeTimer = 0.65 + Math.random() * 0.85;
          } else if (t.root.position.x >= CONFIG.spawnArea.maxX) {
            t.root.position.x = CONFIG.spawnArea.maxX;
            t.strafeDir = -1;
            t.strafeTimer = 0.65 + Math.random() * 0.85;
          } else if (t.strafeTimer <= 0) {
            t.strafeDir *= -1;
            t.strafePause = 0.14 + Math.random() * 0.22; // 短暂急停
            t.strafeTimer = 0.55 + Math.random() * 0.95;
          }
          // 轻微跑步起伏
          t.bodyPivot.position.y = Math.abs(Math.sin(t.idlePhase * 3.8)) * 0.035;
        }
      } else {
        t.bodyPivot.position.y = THREE.MathUtils.lerp(t.bodyPivot.position.y, 0, Math.min(1, 14 * dt));
      }

      t.wobble = THREE.MathUtils.lerp(t.wobble, 0, Math.min(1, 15 * dt));
      t.bodyPivot.rotation.x = t.wobble;
      t.bodyPivot.rotation.z = THREE.MathUtils.lerp(t.bodyPivot.rotation.z, strafeLean, Math.min(1, 12 * dt));

      if (t.spawnRing.material.opacity > 0.01) {
        t.spawnRing.material.opacity = Math.max(0, t.spawnRing.material.opacity - dt * 1.4);
        t.spawnRing.scale.addScalar(dt * 0.7);
      } else {
        t.spawnRing.visible = false;
      }

      const dx = camera.position.x - t.root.position.x;
      const dz = camera.position.z - t.root.position.z;
      t.root.rotation.y = Math.atan2(dx, dz);

      if (t.hitFlash > 0) {
        t.hitFlash -= dt;
        const intensity = Math.max(0, (t.hitFlash / 0.13) * 0.65);
        for (const m of t.flashableMats) {
          m.emissive.setHex(0xff5252);
          m.emissiveIntensity = intensity;
        }
      } else {
        for (const m of t.flashableMats) {
          m.emissiveIntensity = 0;
        }
      }
    }

    // 7. 击倒 3D 人物消散
    for (let i = dyingTargets.length - 1; i >= 0; i--) {
      const d = dyingTargets[i];
      d.fallSpeed += 14 * dt;
      d.target.bodyPivot.rotation.x = Math.max(-Math.PI / 2, d.target.bodyPivot.rotation.x - d.fallSpeed * dt);
      d.target.root.position.addScaledVector(d.knockDir, 2.2 * dt);
      d.life -= dt;
      if (d.life <= 0) {
        disposeTarget(d.target);
        dyingTargets.splice(i, 1);
      }
    }

    // 8. 弹道示踪线
    for (let i = tracers.length - 1; i >= 0; i--) {
      const tr = tracers[i];
      tr.life -= dt;
      if (tr.life <= 0) {
        scene.remove(tr.line);
        tr.line.geometry.dispose();
        tr.line.material.dispose();
        tracers.splice(i, 1);
      } else {
        tr.line.material.opacity = (tr.life / tr.maxLife) * 0.85;
      }
    }

    // 9. 粒子
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        scene.remove(p.mesh);
        p.mesh.material.dispose();
        particles.splice(i, 1);
      } else {
        p.vel.y -= 13.5 * dt;
        p.mesh.position.addScaledVector(p.vel, dt);
        p.mesh.rotation.x += 8 * dt;
        p.mesh.rotation.y += 6 * dt;
        p.mesh.material.opacity = Math.max(0, p.life / p.maxLife);
      }
    }

    renderer.render(scene, camera);
  }

  requestAnimationFrame(animate);
})();
