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

    locked: false,
    sensitivity: 1.0,
    targetCount: 5,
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

  // ==================== 第一人称 Vandal 步枪 ====================
  const gunPivot = new THREE.Group();
  const gunRestPos = new THREE.Vector3(0.27, -0.25, -0.48);
  gunPivot.position.copy(gunRestPos);
  camera.add(gunPivot);

  const gunDarkMat = new THREE.MeshStandardMaterial({ color: 0x1c2330, roughness: 0.4, metalness: 0.72 });
  const gunAccentMat = new THREE.MeshStandardMaterial({ color: 0x2c394d, roughness: 0.35, metalness: 0.8 });
  const gunGlowMat = new THREE.MeshBasicMaterial({ color: 0x00ff9d });

  gunPivot.add(new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.095, 0.44), gunDarkMat));

  const rail = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.02, 0.38), gunAccentMat);
  rail.position.set(0, 0.056, -0.02);
  gunPivot.add(rail);

  const handguard = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.07, 0.26), gunAccentMat);
  handguard.position.set(0, 0.005, -0.32);
  gunPivot.add(handguard);

  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.015, 0.26, 12), gunDarkMat);
  barrel.rotation.x = Math.PI / 2;
  barrel.position.set(0, 0.015, -0.52);
  gunPivot.add(barrel);

  const muzzleBrake = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.06, 10), gunAccentMat);
  muzzleBrake.rotation.x = Math.PI / 2;
  muzzleBrake.position.set(0, 0.015, -0.65);
  gunPivot.add(muzzleBrake);

  const mag = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.16, 0.085), gunDarkMat);
  mag.position.set(0, -0.11, -0.05);
  mag.rotation.x = 0.22;
  gunPivot.add(mag);

  const sightBase = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.03, 0.09), gunDarkMat);
  sightBase.position.set(0, 0.078, 0.03);
  gunPivot.add(sightBase);

  const sightDot = new THREE.Mesh(new THREE.SphereGeometry(0.004, 8, 8), gunGlowMat);
  sightDot.position.set(0, 0.102, 0.03);
  gunPivot.add(sightDot);

  const gunStripe = new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.01, 0.22), gunGlowMat);
  gunStripe.position.set(0, 0.01, -0.04);
  gunPivot.add(gunStripe);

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

  // ==================== 移动失准 + 连发散布 ====================
  function getCurrentSpreadRad() {
    const speed = Math.hypot(state.velocity.x, state.velocity.z);
    let moveErr = 0;
    if (speed > CONFIG.deadzoneSpeed) {
      const excess = (speed - CONFIG.deadzoneSpeed) / (CONFIG.runSpeed - CONFIG.deadzoneSpeed);
      const t = Math.min(1.2, Math.max(0, excess));
      moveErr = Math.pow(t, 1.15) * CONFIG.maxMoveSpreadRad;
      if (state.crouching) moveErr *= 0.48;
      else if (state.walking) moveErr *= 0.58;
    }
    const crouchMul = state.crouching ? 0.72 : 1.0;
    const fireErr = state.sprayHeat * 0.048 * crouchMul;
    return moveErr + fireErr;
  }

  // ==================== 开火与判定 ====================
  const raycaster = new THREE.Raycaster();
  const shootDir = new THREE.Vector3();

  function fireWeapon() {
    const now = performance.now();
    if (now - state.lastFireTime < CONFIG.fireRateMs) return;
    state.lastFireTime = now;

    // 倒计时期间允许试枪动画，但不计入挑战射击统计
    const countStats = state.mode === 'free' || state.challengePhase === 'running';
    if (countStats) state.shots++;
    playShootSound();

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

    const allHitMeshes = [];
    for (const t of activeTargets) {
      for (const m of t.hitMeshes) allHitMeshes.push(m);
    }

    const hits = raycaster.intersectObjects(allHitMeshes, false);

    const crouchMul = state.crouching ? 0.72 : 1.0;
    state.gunKickZ = 0.082 * crouchMul;
    state.gunKickRotX = 0.105 * crouchMul;
    state.recoilPitch = Math.min(state.recoilPitch + 0.013 * crouchMul, 0.075);
    if (state.sprayHeat > 0.25) {
      state.recoilYaw += (Math.random() - 0.5) * 0.012 * crouchMul;
    }
    state.sprayHeat = Math.min(1.0, state.sprayHeat + 0.26);

    state.muzzleFlashTimer = 0.042;
    muzzleFlash.visible = true;
    muzzleFlash.rotation.z = Math.random() * Math.PI;
    muzzleLight.intensity = 4.2;

    const muzzleWorld = new THREE.Vector3();
    muzzleAnchor.getWorldPosition(muzzleWorld);

    if (hits.length > 0) {
      const hit = hits[0];
      const target = hit.object.userData.target;
      const isHeadshot = hit.object.userData.hitbox === 'head';

      if (countStats) {
        state.hits++;
        if (isHeadshot) state.headshots++;
      }

      const dmg = isHeadshot ? CONFIG.headDamage : CONFIG.bodyDamage;
      target.hp -= dmg;
      target.hitFlash = 0.13;
      target.wobble = isHeadshot ? -0.38 : -0.18;

      triggerHitmarker(isHeadshot);
      spawnTracer(muzzleWorld, hit.point, isHeadshot);
      spawnParticles(hit.point, isHeadshot ? 0xffc845 : 0x38bdf8, isHeadshot ? 18 : 8);

      if (target.hp <= 0) {
        target.alive = false;
        state.kills++;
        state.streak++;
        const pts = isHeadshot ? 150 : 100;
        state.score += pts;

        if (isHeadshot) {
          playHeadshotSound(state.streak);
        } else {
          playBodyHitSound();
          playKillChime(state.streak, false);
        }

        triggerKillBanner(isHeadshot, state.streak);
        showFloatingText(
          hit.point.clone().add(new THREE.Vector3(0, 0.2, 0)),
          isHeadshot ? `HEADSHOT +${pts}` : `+${pts}`,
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

        // 按不同模式处理补刷与结束
        if (state.mode === 'free') {
          syncFreeTargets();
        } else if (state.mode === 'speed100' && state.challengePhase === 'running') {
          if (state.kills >= CONFIG.speed100Goal) {
            updateHud();
            finishChallenge();
            return;
          }
          createHumanoidTarget();
        }
        // timed30 模式由每 1 秒节拍器统一刷下一个（若刚打掉第 30 个则提前结算）
        if (state.mode === 'timed30' && state.challengePhase === 'running' && state.timedSpawned >= CONFIG.timed30Total) {
          updateHud();
          finishChallenge();
          return;
        }
      } else {
        playBodyHitSound();
        target.hpGroup.visible = true;
        const ratio = Math.max(0, target.hp / 100);
        target.hpFill.scale.x = ratio;
        target.hpFill.position.x = -(1 - ratio) * 0.29;
        showFloatingText(hit.point.clone().add(new THREE.Vector3(0, 0.12, 0)), `${dmg}`, false);
      }
    } else {
      state.streak = 0;
      const envHits = raycaster.intersectObjects([backWall, leftWall, rightWall, floor], false);
      const endPoint = envHits.length > 0
        ? envHits[0].point
        : camera.position.clone().addScaledVector(shootDir, 45);
      spawnTracer(muzzleWorld, endPoint, false);
      if (envHits.length > 0) {
        spawnParticles(envHits[0].point, 0x94a3b8, 4);
      }
    }

    updateHud();
  }

  // ==================== 输入与菜单事件 ====================
  function requestLock() {
    ensureAudio();
    try {
      const result = renderer.domElement.requestPointerLock();
      if (result && typeof result.catch === 'function') {
        result.catch(() => {});
      }
    } catch (_) {}
  }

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
    const scale = 0.0021 * state.sensitivity;
    state.yaw -= e.movementX * scale;
    state.pitch -= e.movementY * scale;
    state.pitch = Math.max(-Math.PI / 2 + 0.06, Math.min(Math.PI / 2 - 0.06, state.pitch));
  });

  window.addEventListener('mousedown', (e) => {
    if (!state.locked || e.button !== 0) return;
    state.mouseDown = true;
    fireWeapon();
  });

  window.addEventListener('mouseup', (e) => {
    if (e.button === 0) state.mouseDown = false;
  });

  window.addEventListener('keydown', (e) => {
    const code = e.code;
    if (state.locked && (e.ctrlKey || code === 'ControlLeft' || code === 'ControlRight')) {
      if (code === 'KeyW' || code === 'KeyA' || code === 'KeyS' || code === 'KeyD' || code === 'KeyR') {
        e.preventDefault();
      }
    }
    state.keys[code] = true;
    if (state.locked) {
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

    // 1. 持续开火
    if (state.locked && state.mouseDown) {
      fireWeapon();
    }

    // 2. WASD 移动 + Shift 静步 + Ctrl/C 下蹲
    if (state.locked) {
      state.crouching = Boolean(state.keys['ControlLeft'] || state.keys['ControlRight'] || state.keys['KeyC']);
      state.walking = Boolean(state.keys['ShiftLeft'] || state.keys['ShiftRight']);

      const maxSpeed = state.crouching
        ? CONFIG.crouchSpeed
        : (state.walking ? CONFIG.walkSpeed : CONFIG.runSpeed);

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

    // 3. 后坐力与连发散布恢复
    state.sprayHeat = Math.max(0, state.sprayHeat - dt * 1.85);
    state.recoilPitch = THREE.MathUtils.lerp(state.recoilPitch, 0, Math.min(1, 14 * dt));
    state.recoilYaw = THREE.MathUtils.lerp(state.recoilYaw, 0, Math.min(1, 14 * dt));

    camera.rotation.y = state.yaw + state.recoilYaw;
    camera.rotation.x = THREE.MathUtils.clamp(
      state.pitch + state.recoilPitch,
      -Math.PI / 2 + 0.04,
      Math.PI / 2 - 0.04
    );

    // 4. 动态准星
    const spreadRad = getCurrentSpreadRad();
    const baseGap = state.crouching ? 3.5 : 4.5;
    const dynamicGap = Math.min(34, baseGap + spreadRad * 240);
    elCrosshair.style.setProperty('--gap', `${dynamicGap.toFixed(1)}px`);

    // 5. 武器动画
    const speed = Math.hypot(state.velocity.x, state.velocity.z);
    if (speed > 0.25 && state.locked) {
      state.walkBobTime += dt * (state.crouching ? 6.5 : 9.5);
    }
    const bobScale = Math.min(1, speed / CONFIG.runSpeed) * (state.crouching ? 0.45 : 1.0);
    const bobX = Math.cos(state.walkBobTime) * 0.007 * bobScale;
    const bobY = Math.abs(Math.sin(state.walkBobTime)) * 0.009 * bobScale;

    state.gunKickZ = THREE.MathUtils.lerp(state.gunKickZ, 0, Math.min(1, 18 * dt));
    state.gunKickRotX = THREE.MathUtils.lerp(state.gunKickRotX, 0, Math.min(1, 18 * dt));

    const crouchGunOffset = state.crouching ? -0.025 : 0;
    gunPivot.position.set(
      gunRestPos.x + bobX,
      gunRestPos.y - bobY + crouchGunOffset,
      gunRestPos.z + state.gunKickZ
    );
    gunPivot.rotation.x = state.gunKickRotX;

    if (state.muzzleFlashTimer > 0) {
      state.muzzleFlashTimer -= dt;
      if (state.muzzleFlashTimer <= 0) {
        muzzleFlash.visible = false;
        muzzleLight.intensity = 0;
      }
    }

    // 6. 活跃 3D 人物动画
    for (const t of activeTargets) {
      const force = (1 - t.spawnScaleY) * 165;
      t.spawnVel = (t.spawnVel + force * dt) * Math.exp(-14 * dt);
      t.spawnScaleY = Math.max(0.05, t.spawnScaleY + t.spawnVel * dt);

      t.idlePhase += dt * 2.4;
      const breath = 1 + Math.sin(t.idlePhase) * 0.006;
      t.bodyPivot.scale.set(1, t.spawnScaleY * breath, 1);

      t.wobble = THREE.MathUtils.lerp(t.wobble, 0, Math.min(1, 15 * dt));
      t.bodyPivot.rotation.x = t.wobble;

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
