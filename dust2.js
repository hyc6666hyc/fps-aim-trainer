(() => {
  'use strict';

  // ==================== 完整 CS2 武器库（数值、穿甲、射速、击杀赏金还原 CS2） ====================
  const CS_WEAPONS = {
    glock: {
      id: 'glock', name: 'Glock-18', slot: 2, cat: 'pistol', side: 'T', price: 0, killReward: 300,
      dmg: 28, armorPen: 0.47, mag: 20, reserve: 120, fireMs: 150, reloadSec: 2.1,
      auto: false, speed: 4.9, spreadBase: 0.007, moveSpread: 0.052, recoil: 0.011,
      desc: 'T 初始手枪 · 20发弹匣',
    },
    usps: {
      id: 'usps', name: 'USP-S 消音', slot: 2, cat: 'pistol', side: 'CT', price: 0, killReward: 300,
      dmg: 35, armorPen: 0.505, mag: 12, reserve: 24, fireMs: 170, reloadSec: 2.1,
      auto: false, speed: 4.9, spreadBase: 0.0035, moveSpread: 0.048, recoil: 0.010, suppressed: true,
      desc: 'CT 初始消音手枪 · 点射极准',
    },
    p250: {
      id: 'p250', name: 'P250', slot: 2, cat: 'pistol', side: 'BOTH', price: 300, killReward: 300,
      dmg: 38, armorPen: 0.64, mag: 13, reserve: 26, fireMs: 150, reloadSec: 2.1,
      auto: false, speed: 4.9, spreadBase: 0.0055, moveSpread: 0.052, recoil: 0.013,
      desc: '经济局穿甲利器',
    },
    tec9: {
      id: 'tec9', name: 'Tec-9', slot: 2, cat: 'pistol', side: 'T', price: 500, killReward: 300,
      dmg: 33, armorPen: 0.905, mag: 18, reserve: 90, fireMs: 125, reloadSec: 2.4,
      auto: false, speed: 5.0, spreadBase: 0.009, moveSpread: 0.036, recoil: 0.014,
      desc: '超高穿甲 · 适合边跑边打',
    },
    fiveseven: {
      id: 'fiveseven', name: 'Five-SeveN', slot: 2, cat: 'pistol', side: 'CT', price: 500, killReward: 300,
      dmg: 32, armorPen: 0.91, mag: 20, reserve: 100, fireMs: 145, reloadSec: 2.2,
      auto: false, speed: 4.9, spreadBase: 0.0055, moveSpread: 0.046, recoil: 0.012,
      desc: '高穿甲 20 发 · 近距一枪头',
    },
    deagle: {
      id: 'deagle', name: 'Desert Eagle 沙鹰', slot: 2, cat: 'pistol', side: 'BOTH', price: 700, killReward: 300,
      dmg: 53, armorPen: 0.932, mag: 7, reserve: 35, fireMs: 255, reloadSec: 2.2,
      auto: false, speed: 4.7, spreadBase: 0.0035, moveSpread: 0.115, recoil: 0.034,
      desc: '无视头盔远距爆头一枪秒',
    },
    mac10: {
      id: 'mac10', name: 'MAC-10', slot: 1, cat: 'smg', side: 'T', price: 1050, killReward: 600,
      dmg: 29, armorPen: 0.575, mag: 30, reserve: 100, fireMs: 76, reloadSec: 2.4,
      auto: true, speed: 5.0, spreadBase: 0.012, moveSpread: 0.044, recoil: 0.011,
      desc: '强起冲锋枪 · 击杀+$600',
    },
    mp9: {
      id: 'mp9', name: 'MP9', slot: 1, cat: 'smg', side: 'CT', price: 1250, killReward: 600,
      dmg: 26, armorPen: 0.60, mag: 30, reserve: 120, fireMs: 70, reloadSec: 2.1,
      auto: true, speed: 5.0, spreadBase: 0.009, moveSpread: 0.042, recoil: 0.010,
      desc: '极速近战微冲 · 击杀+$600',
    },
    p90: {
      id: 'p90', name: 'P90', slot: 1, cat: 'smg', side: 'BOTH', price: 2350, killReward: 300,
      dmg: 26, armorPen: 0.69, mag: 50, reserve: 100, fireMs: 70, reloadSec: 3.1,
      auto: true, speed: 4.85, spreadBase: 0.010, moveSpread: 0.035, recoil: 0.010,
      desc: '50发大弹匣 · 跑打压制神器',
    },
    galil: {
      id: 'galil', name: 'Galil AR', slot: 1, cat: 'rifle', side: 'T', price: 1800, killReward: 300,
      dmg: 30, armorPen: 0.775, mag: 35, reserve: 90, fireMs: 92, reloadSec: 2.8,
      auto: true, speed: 4.5, spreadBase: 0.006, moveSpread: 0.095, recoil: 0.014,
      desc: '经济长枪 · 35发弹匣',
    },
    famas: {
      id: 'famas', name: 'FAMAS', slot: 1, cat: 'rifle', side: 'CT', price: 2050, killReward: 300,
      dmg: 30, armorPen: 0.70, mag: 25, reserve: 90, fireMs: 92, reloadSec: 2.9,
      auto: true, speed: 4.55, spreadBase: 0.006, moveSpread: 0.092, recoil: 0.014,
      desc: 'CT 经济长枪',
    },
    ssg08: {
      id: 'ssg08', name: 'SSG 08 鸟狙', slot: 1, cat: 'rifle', side: 'BOTH', price: 1700, killReward: 300,
      dmg: 88, armorPen: 0.85, mag: 10, reserve: 90, fireMs: 1120, reloadSec: 3.2,
      auto: false, speed: 4.85, spreadBase: 0.001, moveSpread: 0.095, recoil: 0.035, isSniper: true, isLightSniper: true,
      desc: '轻狙两段镜 · 移速快爆头秒',
    },
    ak47: {
      id: 'ak47', name: 'AK-47', slot: 1, cat: 'rifle', side: 'T', price: 2700, killReward: 300,
      dmg: 36, armorPen: 0.775, mag: 30, reserve: 90, fireMs: 100, reloadSec: 2.4,
      auto: true, speed: 4.4, spreadBase: 0.004, moveSpread: 0.118, recoil: 0.017, isAK: true,
      desc: '经典主战步枪 · 无视头盔爆头秒',
    },
    m4a1s: {
      id: 'm4a1s', name: 'M4A1-S 消音', slot: 1, cat: 'rifle', side: 'CT', price: 2900, killReward: 300,
      dmg: 38, armorPen: 0.70, mag: 20, reserve: 80, fireMs: 100, reloadSec: 2.8,
      auto: true, speed: 4.55, spreadBase: 0.0025, moveSpread: 0.10, recoil: 0.011, suppressed: true,
      desc: '消音精准激光枪 · 后坐力小',
    },
    m4a4: {
      id: 'm4a4', name: 'M4A4', slot: 1, cat: 'rifle', side: 'CT', price: 3100, killReward: 300,
      dmg: 33, armorPen: 0.70, mag: 30, reserve: 90, fireMs: 90, reloadSec: 2.8,
      auto: true, speed: 4.5, spreadBase: 0.003, moveSpread: 0.105, recoil: 0.013,
      desc: 'CT 30发高射速主战步枪',
    },
    awp: {
      id: 'awp', name: 'AWP', slot: 1, cat: 'rifle', side: 'BOTH', price: 4750, killReward: 100,
      dmg: 115, armorPen: 0.975, mag: 5, reserve: 30, fireMs: 1420, reloadSec: 3.3,
      auto: false, speed: 3.9, spreadBase: 0.0005, moveSpread: 0.155, recoil: 0.056, isSniper: true,
      desc: '重狙两段镜 · 打身秒杀 · 击杀+$100',
    },
    knife: {
      id: 'knife', name: '蝴蝶刀', slot: 3, cat: 'melee', side: 'BOTH', price: 0, killReward: 1500,
      dmg: 50, heavyDmg: 100, armorPen: 0.85, fireMs: 380, heavyFireMs: 650,
      auto: false, speed: 5.5, isMelee: true, range: 2.6,
      desc: '移速最快 · F转刀 · 击杀+$1500',
    },
    c4: {
      id: 'c4', name: 'C4 炸弹', slot: 4, cat: 'c4', side: 'T', price: 0, killReward: 0,
      auto: false, speed: 5.4, isC4: true,
      desc: '在 A/B 包点长按 E 安装',
    },
  };

  const DIFFICULTIES = {
    easy:   { reaction: 0.50, fireInterval: 0.42, spread: 0.105, moveSpeed: 3.3, dmgScale: 0.64 },
    normal: { reaction: 0.30, fireInterval: 0.27, spread: 0.065, moveSpeed: 3.85, dmgScale: 0.82 },
    hard:   { reaction: 0.18, fireInterval: 0.19, spread: 0.036, moveSpeed: 4.3, dmgScale: 1.0 },
  };

  const CONFIG = {
    standEye: 1.62,
    crouchEye: 1.08,
    playerRadius: 0.46,
    jumpVel: 5.6,
    gravity: 15.8,
    freezeSec: 8.0,
    buyWindowSec: 25.0,
    roundSec: 115.0,
    c4TimerSec: 40.0,
    plantSec: 3.2,
    defuseSec: 10.0,
    defuseKitSec: 5.0,
    roundEndSec: 4.2,
    deadzoneSpeed: 0.75,
    maxMoney: 16000,
    winRounds: 13,
  };

  // ==================== 全局游戏状态 ====================
  const state = {
    playerSide: 'T',
    difficulty: 'normal',
    scoreT: 0,
    scoreCT: 0,
    roundNum: 1,
    lossStreakT: 0,
    lossStreakCT: 0,
    phase: 'freeze',
    phaseTimer: CONFIG.freezeSec,
    buyElapsed: 0,

    hp: 100,
    armor: 0,
    helmet: false,
    defuseKit: false,
    money: 800,
    alive: true,
    hasC4: true,
    playerKills: 0,
    playerDeaths: 0,
    playerHeadshots: 0,

    slots: { 1: null, 2: null, 3: 'knife', 4: 'c4' },
    ammo: {},
    activeSlot: 2,
    prevSlot: 3,
    scopeLevel: 0,
    currentFov: 75,
    reloading: false,
    reloadTimer: 0,
    reloadTotal: 1,
    equipTimer: 0,
    boltAnimTimer: 0,
    knifeFlipTimer: 0,
    knifeInspecting: false,
    knifeInspectTime: 0,
    knifeInspectPhase: 0,
    knifeSwingTimer: 0,
    knifeSwingHeavy: false,
    knifeComboAlt: false,

    bombPlanted: false,
    bombDropped: false,
    bombSite: null,
    bombPos: new THREE.Vector3(),
    bombTimer: CONFIG.c4TimerSec,
    bombBeepTimer: 0,
    planting: false,
    plantProgress: 0,
    plantBeepStep: 0,
    defusing: false,
    defuseProgress: 0,
    botDefusing: null,
    spectatingBomb: false,
    spectateAngle: 0,

    locked: false,
    buyMenuOpen: false,
    scoreboardOpen: false,
    sensitivity: 1.0,
    soundEnabled: true,
    yaw: 0,
    pitch: 0,
    eyeHeight: CONFIG.standEye,
    playerFeetY: 0,
    velY: 0,
    grounded: true,
    crouching: false,
    walking: false,
    velocity: new THREE.Vector3(),
    keys: Object.create(null),
    mouseDown: false,
    lastFireTime: 0,
    sprayCount: 0,
    sprayHeat: 0,
    recoilPitch: 0,
    recoilYaw: 0,
    gunKickZ: 0,
    gunKickRotX: 0,
    camRoll: 0,
    walkBobTime: 0,
    footstepTimer: 0,
    muzzleFlashTimer: 0,
    dmgFlash: 0,
  };

  const botProfiles = [
    { name: '电竞男神', skin: 1, kills: 0, deaths: 0, hs: 0, money: 800 },
    { name: '三好学生', skin: 2, kills: 0, deaths: 0, hs: 0, money: 800 },
    { name: '沙城战神', skin: 1, kills: 0, deaths: 0, hs: 0, money: 800 },
    { name: '中门狙圣', skin: 2, kills: 0, deaths: 0, hs: 0, money: 800 },
    { name: 'B洞老六',  skin: 1, kills: 0, deaths: 0, hs: 0, money: 800 },
  ];

  // ==================== DOM 引用 ====================
  const container = document.getElementById('game-container');
  const dmgVignette = document.getElementById('damage-vignette');
  const overlay = document.getElementById('overlay');
  const buyMenu = document.getElementById('buy-menu');
  const scoreboard = document.getElementById('scoreboard');
  const sbScore = document.getElementById('sb-score');
  const sbTbody = document.getElementById('sb-tbody');

  const btnPlay = document.getElementById('btn-play');
  const btnRestartMatch = document.getElementById('btn-restart-match');
  const btnCloseBuy = document.getElementById('btn-close-buy');
  const optSide = document.getElementById('opt-side');
  const optDiff = document.getElementById('opt-diff');
  const optSens = document.getElementById('opt-sens');
  const optSensNum = document.getElementById('opt-sens-num');
  const valSens = document.getElementById('val-sens');
  const optSound = document.getElementById('opt-sound');

  const pipsT = document.getElementById('pips-t');
  const pipsCT = document.getElementById('pips-ct');
  const elScoreT = document.getElementById('score-t');
  const elScoreCT = document.getElementById('score-ct');
  const elTimerBox = document.getElementById('timer-box');
  const elRoundPhase = document.getElementById('round-phase');
  const elRoundClock = document.getElementById('round-clock');

  const radarCanvas = document.getElementById('radar-canvas');
  const radarCtx = radarCanvas.getContext('2d');
  const radarLoc = document.getElementById('radar-loc');
  const killfeed = document.getElementById('killfeed');

  const sniperScope = document.getElementById('sniper-scope');
  const scopeDot = document.getElementById('scope-dot');
  const scopeZoom = document.getElementById('scope-zoom');
  const elCrosshair = document.getElementById('crosshair');
  const elHitmarker = document.getElementById('hitmarker');
  const actionPrompt = document.getElementById('action-prompt');
  const progressWrap = document.getElementById('progress-wrap');
  const progressTitle = document.getElementById('progress-title');
  const progressFill = document.getElementById('progress-fill');
  const roundBanner = document.getElementById('round-banner');
  const rbAccent = document.getElementById('rb-accent');
  const rbTitle = document.getElementById('rb-title');
  const rbSub = document.getElementById('rb-sub');
  const sensToast = document.getElementById('sens-toast');

  const hudMoney = document.getElementById('hud-money');
  const hudBuyHint = document.getElementById('hud-buy-hint');
  const hudKit = document.getElementById('hud-kit');
  const hudC4Badge = document.getElementById('hud-c4-badge');
  const cs2VitalsCard = document.getElementById('cs2-vitals-card');
  const cs2AmmoCard = document.getElementById('cs2-ammo-card');
  const hudHp = document.getElementById('hud-hp');
  const hudHpBar = document.getElementById('hud-hp-bar');
  const hudArmor = document.getElementById('hud-armor');
  const hudArmorBar = document.getElementById('hud-armor-bar');
  const hudArmorIcon = document.getElementById('hud-armor-icon');

  const weaponSlotsEl = document.getElementById('cs2-inventory');
  const slot1Name = document.getElementById('slot-1-name');
  const slot2Name = document.getElementById('slot-2-name');
  const slot4El = document.getElementById('slot-4-el');
  const hudWeaponName = document.getElementById('hud-weapon-name');
  const hudMag = document.getElementById('hud-mag');
  const hudRes = document.getElementById('hud-res');
  const hudAmmoPips = document.getElementById('hud-ammo-pips');
  const hudReloadWarn = document.getElementById('hud-reload-warn');

  const buySideTag = document.getElementById('buy-side-tag');
  const buyMoneyEl = document.getElementById('buy-money');
  const buyPistolsEl = document.getElementById('buy-pistols');
  const buySmgsEl = document.getElementById('buy-smgs');
  const buyRiflesEl = document.getElementById('buy-rifles');
  const buyGearEl = document.getElementById('buy-gear');

  let hitmarkerTimer = null;
  let sensToastTimer = null;

  // ==================== 设置加载/保存 ====================
  const SETTINGS_KEY = 'fps_aim_trainer_settings_v1';
  function applySensitivity(val, toast = false) {
    const c = Math.round(Math.max(0.05, Math.min(5.0, val)) * 100) / 100;
    state.sensitivity = c;
    const txt = c.toFixed(2);
    optSens.value = txt;
    optSensNum.value = txt;
    valSens.textContent = txt;
    try {
      const prev = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}');
      prev.sensitivity = c;
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(prev));
    } catch (_) {}
    if (toast) showToast(`鼠标灵敏度 ${txt}`);
  }
  try {
    const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}');
    if (typeof saved.sensitivity === 'number') applySensitivity(saved.sensitivity, false);
    if (typeof saved.soundEnabled === 'boolean') {
      state.soundEnabled = saved.soundEnabled;
      optSound.checked = saved.soundEnabled;
    }
  } catch (_) {}

  function showToast(msg) {
    sensToast.textContent = msg;
    sensToast.classList.add('show');
    clearTimeout(sensToastTimer);
    sensToastTimer = setTimeout(() => sensToast.classList.remove('show'), 1450);
  }

  // ==================== Web Audio 程序化 CS2 音效 ====================
  let audioCtx = null;
  function ensureAudio() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  }

  function playTone(freq, dur, vol = 0.2, type = 'sine', endFreq = null) {
    if (!state.soundEnabled) return;
    ensureAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + dur);
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(g).connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.01);
  }

  function playFootstepSound() {
    if (!state.soundEnabled) return;
    ensureAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const len = Math.floor(audioCtx.sampleRate * 0.055);
    const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.35));
    const src = audioCtx.createBufferSource();
    src.buffer = buf;
    const lp = audioCtx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 520 + Math.random() * 140;
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.16, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    src.connect(lp).connect(g).connect(audioCtx.destination);
    src.start(now);
  }

  function playGunSound(wep, volScale = 1.0) {
    if (!state.soundEnabled) return;
    ensureAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const isHeavySniper = wep.id === 'awp';
    const isLightSniper = Boolean(wep.isLightSniper);
    const isSup = Boolean(wep.suppressed);
    const dur = isHeavySniper ? 0.27 : (isLightSniper ? 0.16 : (isSup ? 0.062 : 0.095));

    const len = Math.floor(audioCtx.sampleRate * dur);
    const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.23));
    const noise = audioCtx.createBufferSource();
    noise.buffer = buf;
    const bp = audioCtx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(isSup ? 2800 : (isHeavySniper ? 1650 : (wep.isAK ? 1150 : 1450)), now);
    bp.frequency.exponentialRampToValueAtTime(isSup ? 920 : 240, now + dur);
    const nG = audioCtx.createGain();
    nG.gain.setValueAtTime((isHeavySniper ? 0.54 : (isSup ? 0.15 : 0.35)) * volScale, now);
    nG.gain.exponentialRampToValueAtTime(0.001, now + dur);
    noise.connect(bp).connect(nG).connect(audioCtx.destination);
    noise.start(now);

    if (!isSup) {
      const f0 = isHeavySniper ? 132 : (wep.id === 'deagle' ? 145 : (wep.isAK ? 158 : 195));
      playTone(f0, isHeavySniper ? 0.25 : 0.078, (isHeavySniper ? 0.54 : 0.27) * volScale, 'sawtooth', isHeavySniper ? 30 : 46);
    }
  }

  function playMetalClick(freq = 2300, vol = 0.15, ring = false) {
    playTone(freq, 0.042, vol, 'triangle', freq * 0.6);
    if (ring) playTone(freq * 1.9, 0.15, vol * 0.5, 'sine', freq * 1.65);
  }

  function playButterflyEquipSound() {
    playMetalClick(2150, 0.17, false);
    setTimeout(() => { if (getActiveWeapon().id === 'knife') playMetalClick(2850, 0.16, false); }, 110);
    setTimeout(() => { if (getActiveWeapon().id === 'knife') playMetalClick(2400, 0.18, false); }, 230);
    setTimeout(() => { if (getActiveWeapon().id === 'knife') playMetalClick(3250, 0.24, true); }, 340);
  }

  function playKillAudio(isHeadshot, isSniper) {
    if (isSniper) {
      playTone(142, 0.25, 0.66, 'sine', 34);
      playTone(2100, 0.28, 0.34, 'triangle', 1920);
      playTone(784, 0.45, 0.28, 'triangle');
      playTone(1046.5, 0.52, 0.24, 'sine');
    } else if (isHeadshot) {
      playTone(165, 0.12, 0.44, 'sine', 52);
      playTone(1950, 0.20, 0.32, 'triangle', 1800);
      playTone(2920, 0.20, 0.20, 'sine', 2780);
    } else {
      playTone(360, 0.06, 0.22, 'triangle', 130);
    }
  }

  function playDefuseStartSound() {
    playTone(1380, 0.06, 0.24, 'square');
    setTimeout(() => playTone(1820, 0.07, 0.20, 'square'), 75);
  }

  function playC4Beep(urgent) { playTone(urgent ? 3180 : 2850, 0.075, 0.24, 'square'); }

  function playC4Explosion() {
    if (!state.soundEnabled) return;
    ensureAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    playTone(95, 1.1, 0.75, 'sawtooth', 22);
    const len = Math.floor(audioCtx.sampleRate * 1.1);
    const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.32));
    const src = audioCtx.createBufferSource();
    src.buffer = buf;
    const lp = audioCtx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(800, now);
    lp.frequency.exponentialRampToValueAtTime(110, now + 1.0);
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.65, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 1.1);
    src.connect(lp).connect(g).connect(audioCtx.destination);
    src.start(now);
  }

  // ==================== Three.js 场景初始化 ====================
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x90c4eb);
  scene.fog = new THREE.Fog(0xdfcca9, 44, 145);

  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.05, 185);
  camera.rotation.order = 'YXZ';
  scene.add(camera);

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding;
  container.appendChild(renderer.domElement);

  const hemiLight = new THREE.HemisphereLight(0xfff7e6, 0x8a6d48, 0.96);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xffe7c2, 1.22);
  sunLight.position.set(34, 60, 26);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.width = 2048;
  sunLight.shadow.mapSize.height = 2048;
  sunLight.shadow.camera.near = 5;
  sunLight.shadow.camera.far = 170;
  sunLight.shadow.camera.left = -64;
  sunLight.shadow.camera.right = 64;
  sunLight.shadow.camera.top = 64;
  sunLight.shadow.camera.bottom = -64;
  scene.add(sunLight);

  // ==================== 1:1 CS2 de_dust2 真实高程 + 坡道 + 建筑 + 标志点位 ====================
  // 坐标系：100m x 100m (x ∈ [-50, 50], z ∈ [-50, 50])，北=-Z(CT/A/B)，南=+Z(T家)，西=-X(B点)，东=+X(A大/A点)
  const wallColliders = [];     // { minX, maxX, minZ, maxZ, minY, maxY, isCrate }
  const bulletEnvMeshes = [];
  const floorZones = [];        // { x1, z1, x2, z2, yAt(x,z), elevated }

  function makeSandTex(bg, line, repX, repY) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = line;
    ctx.lineWidth = 2;
    for (let i = 0; i <= 256; i += 64) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 256); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(256, i); ctx.stroke();
    }
    ctx.fillStyle = 'rgba(0,0,0,0.035)';
    for (let i = 0; i < 180; i++) ctx.fillRect((i * 53) % 256, (i * 97) % 256, 4, 4);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repX, repY);
    t.encoding = THREE.sRGBEncoding;
    return t;
  }

  function makeSiteLabelTex(letter) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = 'rgba(214, 178, 128, 0.20)';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 10;
    ctx.setLineDash([20, 14]);
    ctx.strokeRect(12, 12, 232, 232);
    ctx.fillStyle = 'rgba(210, 32, 32, 0.86)';
    ctx.font = '900 132px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(letter, 128, 134);
    const t = new THREE.CanvasTexture(c);
    t.encoding = THREE.sRGBEncoding;
    return t;
  }

  function addWallSign(text, x, y, z, rotY, color = '#c92a2a') {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = color;
    ctx.font = '900 62px "Microsoft YaHei", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 128, 66);
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 1.7),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })
    );
    m.position.set(x, y, z);
    m.rotation.y = rotY;
    scene.add(m);
  }

  // ==================== CS2 风格程序化高清建筑材质（灰泥/沥青路/石砖/木箱/蓝铁门/木门） ====================
  function makeAsphaltTex(repX, repY) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#706c64'; ctx.fillRect(0, 0, 256, 256);
    // 沙尘覆盖的沥青颗粒与裂纹
    for (let i = 0; i < 650; i++) {
      ctx.fillStyle = i % 3 === 0 ? 'rgba(218,188,145,0.16)' : 'rgba(30,28,26,0.12)';
      ctx.fillRect((i * 73) % 256, (i * 137) % 256, 3, 3);
    }
    ctx.strokeStyle = 'rgba(42,38,34,0.35)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(20, 0); ctx.lineTo(48, 120); ctx.lineTo(35, 256); ctx.stroke();
    ctx.strokeStyle = 'rgba(225,205,165,0.22)'; ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, 252, 252);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repX, repY); t.encoding = THREE.sRGBEncoding;
    return t;
  }

  function makeFacadeTex(baseColor, trimColor, repX = 2, repY = 1) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = baseColor; ctx.fillRect(0, 0, 512, 512);
    // 底部踢脚石基与顶部女儿墙檐线
    ctx.fillStyle = trimColor;
    ctx.fillRect(0, 420, 512, 92);
    ctx.fillRect(0, 0, 512, 34);
    ctx.fillStyle = 'rgba(0,0,0,0.12)';
    ctx.fillRect(0, 34, 512, 10);
    ctx.fillRect(0, 416, 512, 6);
    // 摩洛哥/中东风格深色百叶窗与拱形小窗
    [96, 256, 416].forEach((wx) => {
      ctx.fillStyle = '#3b2b1f';
      ctx.fillRect(wx - 34, 96, 68, 108);
      ctx.beginPath(); ctx.arc(wx, 96, 34, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#1f1814';
      ctx.fillRect(wx - 24, 104, 48, 92);
      ctx.strokeStyle = '#6b4c33'; ctx.lineWidth = 3;
      for (let ly = 116; ly < 192; ly += 14) {
        ctx.beginPath(); ctx.moveTo(wx - 24, ly); ctx.lineTo(wx + 24, ly); ctx.stroke();
      }
      ctx.fillStyle = trimColor;
      ctx.fillRect(wx - 40, 202, 80, 12);
    });
    // 风化斑驳纹理
    for (let i = 0; i < 420; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(90,60,30,0.06)' : 'rgba(255,245,220,0.07)';
      ctx.fillRect((i * 89) % 512, (i * 173) % 512, 10, 6);
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repX, repY); t.encoding = THREE.sRGBEncoding;
    return t;
  }

  function makeCrateTex(baseColor, borderColor, stencil = '735') {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = baseColor; ctx.fillRect(0, 0, 256, 256);
    // 木板条纹
    ctx.strokeStyle = 'rgba(0,0,0,0.24)'; ctx.lineWidth = 3;
    for (let y = 32; y < 256; y += 32) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(256, y); ctx.stroke();
    }
    // 外框与斜支撑
    ctx.strokeStyle = borderColor; ctx.lineWidth = 22;
    ctx.strokeRect(11, 11, 234, 234);
    ctx.beginPath(); ctx.moveTo(22, 22); ctx.lineTo(234, 234); ctx.stroke();
    // 军用编号喷漆
    ctx.fillStyle = 'rgba(25,20,16,0.55)';
    ctx.font = '900 32px monospace'; ctx.textAlign = 'center';
    ctx.fillText(stencil, 128, 74);
    const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; return t;
  }

  function makeDoorTex(bg, slat, metal = false) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, 256, 512);
    ctx.strokeStyle = slat; ctx.lineWidth = metal ? 6 : 4;
    for (let x = 16; x < 256; x += 24) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 512); ctx.stroke();
    }
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.fillRect(0, 90, 256, 22); ctx.fillRect(0, 390, 256, 22);
    ctx.strokeStyle = '#1f2937'; ctx.lineWidth = 10; ctx.strokeRect(5, 5, 246, 502);
    const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; return t;
  }

  const sandFloorMat = new THREE.MeshStandardMaterial({ map: makeSandTex('#d6b98d', 'rgba(128,92,50,0.14)', 24, 24), roughness: 0.9 });
  const asphaltMat   = new THREE.MeshStandardMaterial({ map: makeAsphaltTex(6, 12), roughness: 0.86 });
  const platFloorMat = new THREE.MeshStandardMaterial({ map: makeSandTex('#cbb088', 'rgba(105,75,45,0.18)', 8, 8), roughness: 0.88 });
  const sandstoneMat = new THREE.MeshStandardMaterial({ map: makeFacadeTex('#d7b68a', '#b89264', 2, 1), roughness: 0.86 });
  const plasterMat   = new THREE.MeshStandardMaterial({ map: makeFacadeTex('#e3cca7', '#c29c6e', 2, 1), roughness: 0.85 });
  const darkWallMat  = new THREE.MeshStandardMaterial({ map: makeSandTex('#8a6c4b', 'rgba(48,32,18,0.28)', 3, 2), roughness: 0.92 });
  const crateMat     = new THREE.MeshStandardMaterial({ map: makeCrateTex('#9c6f42', '#704c28', 'D2-A'), roughness: 0.84 });
  const greenBoxMat  = new THREE.MeshStandardMaterial({ map: makeCrateTex('#4d6443', '#35472e', 'MIL-02'), roughness: 0.78 });
  const doorMat      = new THREE.MeshStandardMaterial({ map: makeDoorTex('#694a2e', 'rgba(38,24,12,0.45)', false), roughness: 0.82 });
  const blueDoorMat  = new THREE.MeshStandardMaterial({ map: makeDoorTex('#2f5578', 'rgba(18,35,54,0.55)', true), roughness: 0.58, metalness: 0.45 });
  const blueCarMat   = new THREE.MeshStandardMaterial({ color: 0x265480, roughness: 0.48, metalness: 0.42 });
  const carGlassMat  = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.2, metalness: 0.8 });
  const tireMat      = new THREE.MeshStandardMaterial({ color: 0x16181c, roughness: 0.92 });

  // 标志性 Dust2 3D 汽车模型（A大蓝车 & B点汽车，带车身/挡风玻璃/车顶/车轮）
  function addDust2Car(x, y, z, rotY, colorHex) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = rotY;
    const bodyM = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.48, metalness: 0.42 });
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.78, 4.4), bodyM);
    chassis.position.y = 0.62; chassis.castShadow = true; chassis.receiveShadow = true;
    g.add(chassis);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.68, 2.2), bodyM);
    cabin.position.set(0, 1.32, -0.25); cabin.castShadow = true;
    g.add(cabin);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(1.90, 0.52, 1.95), carGlassMat);
    glass.position.set(0, 1.32, -0.25);
    g.add(glass);
    [[-1.02, 1.35], [1.02, 1.35], [-1.02, -1.35], [1.02, -1.35]].forEach(([wx, wz]) => {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.26, 14), tireMat);
      wheel.rotation.z = Math.PI / 2; wheel.position.set(wx, 0.36, wz);
      g.add(wheel);
    });
    scene.add(g);
    bulletEnvMeshes.push(chassis, cabin);
    const rx = Math.abs(Math.cos(rotY)) * 1.15 + Math.abs(Math.sin(rotY)) * 2.25;
    const rz = Math.abs(Math.sin(rotY)) * 1.15 + Math.abs(Math.cos(rotY)) * 2.25;
    wallColliders.push({ minX: x - rx, maxX: x + rx, minZ: z - rz, maxZ: z + rz, minY: y, maxY: y + 1.72, isCrate: true });
  }

  // 标志性 Dust2 沙漠棕榈树（T 家 / Top Mid / A 门外）
  function addPalmTree(x, y, z, h = 6.2) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.28, h, 8), new THREE.MeshStandardMaterial({ color: 0x7c5b3e, roughness: 0.92 }));
    trunk.position.y = h / 2; trunk.castShadow = true;
    g.add(trunk);
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x4b7438, roughness: 0.8, side: THREE.DoubleSide });
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      const frond = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 2.8), leafMat);
      frond.position.set(Math.cos(a) * 1.1, h - 0.1, Math.sin(a) * 1.1);
      frond.rotation.y = -a + Math.PI / 2;
      frond.rotation.x = 1.15;
      g.add(frond);
    }
    scene.add(g);
  }

  // 远景天际线：摩洛哥清真寺圆顶、尖塔与沙漠山丘（让抬头立刻有 Dust2 氛围！）
  function addDust2Skyline() {
    const domeMat = new THREE.MeshStandardMaterial({ color: 0xdcc49e, roughness: 0.85 });
    const minaretSpots = [[-64, -58, 22], [62, -62, 26], [-68, 48, 20], [66, 44, 24]];
    minaretSpots.forEach(([mx, mz, mh]) => {
      const tower = new THREE.Mesh(new THREE.BoxGeometry(5.5, mh, 5.5), domeMat);
      tower.position.set(mx, mh / 2, mz); scene.add(tower);
      const dome = new THREE.Mesh(new THREE.SphereGeometry(3.2, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), new THREE.MeshStandardMaterial({ color: 0xc29258, roughness: 0.7 }));
      dome.position.set(mx, mh, mz); scene.add(dome);
    });
    // 高悬沙漠烈日
    const sunDisc = new THREE.Mesh(new THREE.SphereGeometry(5.5, 16, 16), new THREE.MeshBasicMaterial({ color: 0xfff6d6 }));
    sunDisc.position.set(68, 72, 48);
    scene.add(sunDisc);
  }
  addDust2Skyline();

  // 基础低地面 (y = 0)
  const baseFloor = new THREE.Mesh(new THREE.PlaneGeometry(108, 108), sandFloorMat);
  baseFloor.rotation.x = -Math.PI / 2;
  baseFloor.receiveShadow = true;
  scene.add(baseFloor);
  bulletEnvMeshes.push(baseFloor);

  // 添加实心高台（自动生成视觉平台 + 高度查询）
  function addPlatform(x1, z1, x2, z2, yTop, mat = platFloorMat) {
    const w = x2 - x1, d = z2 - z1;
    const thick = Math.max(0.25, yTop + 1.5);
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, thick, d), mat);
    mesh.position.set((x1 + x2) / 2, yTop - thick / 2, (z1 + z2) / 2);
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    scene.add(mesh);
    bulletEnvMeshes.push(mesh);
    floorZones.push({ x1, z1, x2, z2, yAt: () => yTop, elevated: yTop >= 1.2 });
  }

  // 添加平滑 3D 斜坡（dir: 'N'(-Z升高), 'S'(+Z升高), 'E'(+X升高), 'W'(-X升高)）
  function addRamp(x1, z1, x2, z2, yLow, yHigh, dir, mat = platFloorMat) {
    const w = x2 - x1, d = z2 - z1;
    const len = (dir === 'N' || dir === 'S') ? d : w;
    const dy = yHigh - yLow;
    const slopeLen = Math.hypot(len, dy);
    const angle = Math.atan2(dy, len);
    const geo = new THREE.BoxGeometry(dir === 'E' || dir === 'W' ? slopeLen : w, 0.36, dir === 'N' || dir === 'S' ? slopeLen : d);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set((x1 + x2) / 2, (yLow + yHigh) / 2 - 0.16, (z1 + z2) / 2);
    if (dir === 'N') mesh.rotation.x = angle;
    else if (dir === 'S') mesh.rotation.x = -angle;
    else if (dir === 'E') mesh.rotation.z = angle;
    else if (dir === 'W') mesh.rotation.z = -angle;
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    scene.add(mesh);
    bulletEnvMeshes.push(mesh);

    floorZones.push({
      x1, z1, x2, z2,
      elevated: Math.max(yLow, yHigh) >= 1.5,
      yAt: (x, z) => {
        let t = 0;
        if (dir === 'N') t = (z2 - z) / (z2 - z1);
        else if (dir === 'S') t = (z - z1) / (z2 - z1);
        else if (dir === 'E') t = (x - x1) / (x2 - x1);
        else if (dir === 'W') t = (x2 - x) / (x2 - x1);
        return yLow + dy * Math.max(0, Math.min(1, t));
      },
    });
  }

  // 查询任意 (x, z) 位置的真实地面高程（1:1 还原 Dust2 高低差）
  function getFloorY(x, z) {
    for (let i = floorZones.length - 1; i >= 0; i--) {
      const f = floorZones[i];
      if (x >= f.x1 && x <= f.x2 && z >= f.z1 && z <= f.z2) {
        return f.yAt(x, z);
      }
    }
    return 0;
  }

  // 添加墙体/掩体箱（自动适配底部高度）
  function addBlock(x1, z1, x2, z2, h, mat, isCrate = false, baseY = 0) {
    const w = x2 - x1, d = z2 - z1;
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set((x1 + x2) / 2, baseY + h / 2, (z1 + z2) / 2);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
    bulletEnvMeshes.push(mesh);
    wallColliders.push({ minX: x1, maxX: x2, minZ: z1, maxZ: z2, minY: baseY, maxY: baseY + h, isCrate });
    return mesh;
  }

  // ==================== 1. Dust2 真实地形高程与坡道 ====================
  // T 出生点高台 (y = 3.0m) + 真实 CS2 Suicide 跳下暗道 (y = 1.6m 凹槽，从 T 家高台直接跳下!) + 东西坡
  addPlatform(-24, 34, 12, 49, 3.0, platFloorMat);                // T Spawn 高台
  addPlatform(-7, 22, 1, 34, 1.6, darkWallMat);                   // Suicide 暗道凹槽（跳下才能架中门！）
  addRamp(-34, 34, -24, 46, 1.8, 3.0, 'E', platFloorMat);         // T家 -> B外西坡
  addRamp(12, 28, 22, 42, 1.6, 3.0, 'W', platFloorMat);           // T家 -> A门外东坡

  // 中路 Top Mid (y = 1.6m) -> 中路斜坡下至 Mid Doors (y = 0.0m)
  addPlatform(-18, 6, 14, 22, 1.6, platFloorMat);                 // Top Mid
  addRamp(-14, -20, 6, 6, 0.0, 1.6, 'S', sandFloorMat);           // Mid 中路斜坡（南高北低！）

  // A 小道 Catwalk (y = 2.4m) + 上 A 小道楼梯 + 上 A 点阶梯 (y = 2.4m -> 3.0m)
  addRamp(6, 2, 14, 10, 1.6, 2.4, 'N', platFloorMat);             // Top Mid 上 A 小道
  addPlatform(6, -24, 14, 2, 2.4, platFloorMat);                  // A 小道直廊 (高于中路!)
  addRamp(14, -26, 24, -18, 2.4, 3.0, 'E', platFloorMat);         // A 小道转角上 A 点阶梯
  addPlatform(24, -32, 32, -18, 3.0, platFloorMat);               // Short A 入口平台

  // A 点包点高台 (y = 3.0m) + A 大斜坡 A Ramp (y = 0.0m -> 3.0m)
  addPlatform(24, -49, 49, -32, 3.0, platFloorMat);               // A Site + Goose 高台
  addRamp(32, -32, 49, -18, 0.0, 3.0, 'N', platFloorMat);         // A 大斜坡 (A Ramp!)

  // A 门小黑屋 (y = 1.6m) -> A 大沥青路面 (y = 0.0m) + A 大坑 A Pit (y = -1.1m)
  addPlatform(22, 8, 34, 38, 1.6, platFloorMat);                  // A 门外 + A 门小黑屋
  addPlatform(34, -20, 49, 10, 0.02, asphaltMat);                 // A 大经典灰色沥青马路！
  addRamp(34, 8, 40, 20, 0.0, 1.6, 'W', asphaltMat);              // 出 A 门下坡进入 A 大
  addRamp(40, 10, 49, 20, -1.1, 0.0, 'N', darkWallMat);           // A 大坑斜坡下探 (-1.1m!)
  addPlatform(38, 20, 49, 32, -1.1, darkWallMat);                 // A 大坑坑底 (A Pit!)

  // B 外 + B 二层隧道 (y = 1.8m) + B 暗道下坡至中路 + B 洞口下坡入 B 点
  addPlatform(-49, 20, -30, 46, 1.8, platFloorMat);               // B 外空地
  addPlatform(-49, -10, -30, 20, 1.6, darkWallMat);               // B 二层隧道 (Upper Tunnels)
  addRamp(-30, -10, -14, -2, 0.5, 1.6, 'W', darkWallMat);         // B 暗道 (Lower Tunnels 连接中路!)
  addRamp(-45, -16, -34, -10, 0.4, 1.6, 'S', darkWallMat);        // B 洞口下坡进入 B 点

  // B 包点主地面 (y = 0.4m) + B 点后高台 Back Plat (y = 1.5m)
  addPlatform(-49, -49, -24, -16, 0.4, sandFloorMat);             // B Site 主地面
  addPlatform(-49, -49, -38, -36, 1.5, platFloorMat);             // B 点后高台 (Back Plat)
  addRamp(-38, -46, -33, -36, 0.4, 1.5, 'W', platFloorMat);       // 上 B 点后高台坡道

  // ==================== 2. Dust2 1:1 建筑围墙、双开门与通道 ====================
  // 外围高墙
  addBlock(-50, -50, 50, -49, 10, sandstoneMat);
  addBlock(-50, 49, 50, 50, 10, sandstoneMat);
  addBlock(-50, -50, -49, 50, 10, sandstoneMat);
  addBlock(49, -50, 50, 50, 10, sandstoneMat);

  // --- T 出生点与 CS2 标志性中路挡墙（开局 T 家看不到中门，绕过挡墙走到 z=34 边沿跳下 Suicide 暗道才能架中门！） ---
  addBlock(-30, 22, -7, 34, 8.2, plasterMat);                     // Suicide 左侧砂岩楼
  addBlock(1, 22, 12, 34, 8.2, plasterMat);                       // Suicide 右侧砂岩楼
  // CS2 2021+ 中路视野挡墙（位于 z=37.0..38.6，与 z=34 跳台间留足 3m 宽过道，开局彻底挡住中门视野！）
  addBlock(-9.5, 37.0, 3.5, 38.6, 5.2, sandstoneMat, false, 3.0);
  // T家大拱门梁
  const tArch = new THREE.Mesh(new THREE.BoxGeometry(10, 2.2, 2.2), sandstoneMat);
  tArch.position.set(-3, 7.6, 33);
  scene.add(tArch);

  // --- 西侧建筑（分隔 B 隧道 与 中路，保留南通道 z:34..48 和 B 暗道 z:-10..-2） ---
  addBlock(-30, -2, -18, 22, 8.5, sandstoneMat);                  // B 隧道东侧主楼
  addBlock(-30, -18, -14, -10, 8.5, sandstoneMat);                // B 暗道北侧大楼

  // B 隧道顶棚 + 隧道暖光吊灯（还原幽暗的 B 二层质感）
  const bTunRoof = new THREE.Mesh(new THREE.BoxGeometry(20, 0.6, 32), darkWallMat);
  bTunRoof.position.set(-39.5, 5.6, 5);
  scene.add(bTunRoof);
  [-6, 4, 14].forEach((lz) => {
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.16, 0.55), new THREE.MeshBasicMaterial({ color: 0xffd580 }));
    lamp.position.set(-39, 5.2, lz);
    scene.add(lamp);
  });

  // B 洞口北墙（z=-16，留 B 洞口 x:-45..-35）
  addBlock(-49, -17, -45, -15, 7.2, darkWallMat);
  addBlock(-35, -17, -24, -15, 7.2, darkWallMat);

  // B 点东墙（分隔 B 点与 CT 中路，留 B 门 z:-24..-18 和 B 狗洞/窗 z:-36..-30）
  addBlock(-25, -30, -23, -24, 7.5, sandstoneMat);
  addBlock(-25, -36, -23, -30, 1.35, darkWallMat, true, 0);       // B 窗台矮墙（可架枪对射！）
  addBlock(-25, -49, -23, -36, 7.5, sandstoneMat);
  // B 门经典斜开双扇木门
  const bDoor1 = new THREE.Mesh(new THREE.BoxGeometry(0.25, 3.6, 2.3), doorMat);
  bDoor1.position.set(-23.2, 2.2, -23.0);
  bDoor1.rotation.y = 0.55;
  scene.add(bDoor1);

  // --- 中路与中门（Mid Doors：两侧墙体严丝合缝无任何空白，仅正中双开厚木门通行与留缝！） ---
  addBlock(-24, -22, -2.5, -20, 7.2, sandstoneMat);               // 中门西墙（紧贴左门框，无侧缝）
  addBlock(1.7, -22, 6.2, -20, 7.2, sandstoneMat);                // 中门东墙（紧贴右门框，无侧缝）
  // 中门双扇厚木门（左右各紧贴门框，中间留经典垂直狙击/穿行门缝 x ∈ [-1.15, 0.35]）
  addBlock(-2.5, -21.9, -1.15, -20.1, 4.4, doorMat, false, 0);
  addBlock(0.35, -21.9, 1.7, -20.1, 4.4, doorMat, false, 0);
  // 两扇微微斜开的视觉门板（还原真实 Dust2 中门错位狙击缝）
  const midDoorFlapL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 4.3, 1.35), doorMat);
  midDoorFlapL.position.set(-1.35, 2.15, -22.3); midDoorFlapL.rotation.y = 0.35;
  scene.add(midDoorFlapL);
  const midDoorFlapR = new THREE.Mesh(new THREE.BoxGeometry(0.18, 4.3, 1.35), doorMat);
  midDoorFlapR.position.set(0.55, 2.15, -19.7); midDoorFlapR.rotation.y = 0.35;
  scene.add(midDoorFlapR);
  const midDoorTop = new THREE.Mesh(new THREE.BoxGeometry(5.0, 2.8, 2.2), sandstoneMat);
  midDoorTop.position.set(-0.4, 5.8, -21);
  scene.add(midDoorTop);

  // --- 东侧建筑与全封闭 A 门小黑屋（必须进小黑屋并穿过 A 门才能进入 A 大，四周无任何漏洞！） ---
  addBlock(14, 2, 22, 28, 8.5, plasterMat);                       // A 小道与 A 门外之间的大楼
  addBlock(14, -18, 28, 2, 8.5, plasterMat);                      // A 小道东侧与 A 大西侧之间的大楼
  addBlock(22, 2, 35, 9, 7.2, darkWallMat);                       // A 门北墙（严密封死 A 门与中路/A 大的北侧缝隙）
  addBlock(33, 17, 35, 49, 7.2, sandstoneMat);                    // A 门南东高墙（一直封到南外墙 z=49，杜绝绕过 A 门直接进 A 大/A 坑！）
  // A 门小黑屋 T 侧入口墙（z=22，仅留 T 侧入口 x ∈ [24.5, 30.5]）
  addBlock(21, 21, 24.5, 23, 6.2, darkWallMat);
  addBlock(30.5, 21, 35, 23, 6.2, darkWallMat);
  // A 门东侧出 A 大门框（z:9..10.4 与 z:16.6..17 封实，中间 z ∈ [10.4, 16.6] 为蓝色双开 A 门）
  addBlock(33, 9, 35, 10.4, 6.2, darkWallMat);
  addBlock(33, 16.6, 35, 17, 6.2, darkWallMat);
  const longRoof = new THREE.Mesh(new THREE.BoxGeometry(13.5, 0.5, 14.5), darkWallMat);
  longRoof.position.set(28, 6.0, 15.2);
  scene.add(longRoof);

  // A 门经典蓝铁门扇（Long Blue Doors，紧贴门框向外微开！）
  const longDoor1 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 3.8, 2.2), blueDoorMat);
  longDoor1.position.set(35.2, 3.4, 10.6); longDoor1.rotation.y = -0.52;
  scene.add(longDoor1);
  const longDoor2 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 3.8, 2.2), blueDoorMat);
  longDoor2.position.set(35.2, 3.4, 16.4); longDoor2.rotation.y = 0.52;
  scene.add(longDoor2);

  // CT 出生点与 A 点高台间的外墙（留 CT 出生点西接 CT 中路 x=6，东接 A 大交叉口 x=30）
  addBlock(6, -38, 24, -36, 7.5, sandstoneMat);                   // CT 出生点北墙
  // CT 出生点上方经典 A 小道视觉天桥拱廊 + 小道防护矮栏
  const ctBridge = new THREE.Mesh(new THREE.BoxGeometry(10, 1.1, 4.2), sandstoneMat);
  ctBridge.position.set(19, 5.4, -26.5);
  scene.add(ctBridge);
  addBlock(6, -18, 6.45, 2, 0.95, darkWallMat, true, 2.4);        // A 小道俯瞰中路护栏矮墙（可架枪！）

  // ==================== 3. Dust2 经典标志掩体（Xbox / A三箱 / 3D蓝车 / B箱 / 3D B车 / 棕榈树） ====================
  addBlock(1.2, -5.8, 4.2, -2.8, 2.0, crateMat, true, 0.8);       // 中路 Xbox（A小道下方标志木箱）
  addBlock(32, -41, 35.2, -37.8, 2.0, crateMat, true, 3.0);       // A 点双箱/三箱主箱
  addBlock(35.2, -41, 37.5, -38.8, 1.35, greenBoxMat, true, 3.0); // A 点矮绿箱
  addBlock(26.5, -45.5, 29.2, -42.8, 1.85, crateMat, true, 3.0);  // A 点忍者/默认箱
  addDust2Car(46.5, 0, -2.0, 0.14, 0x265480);                     // A 大标志 3D 蓝车 (Blue Car!)
  addBlock(35.5, -13, 38.5, -10, 1.65, greenBoxMat, true, 0);     // A 大中段军用绿箱
  addBlock(-38, -33, -34.5, -29.5, 2.05, crateMat, true, 0.4);    // B 点中心双堆箱
  addBlock(-31.5, -39, -28.5, -36, 1.8, greenBoxMat, true, 0.4);  // B 点大箱 (Big Box)
  addDust2Car(-46.2, 0.4, -19.5, -0.22, 0x526478);                // B 点 3D 汽车 (B Car!)
  addBlock(-9, -31, -6, -28.5, 1.75, crateMat, true, 0);          // CT 中路掩体箱

  // 标志性沙漠棕榈树（T 家 / Top Mid / A 门外）
  addPalmTree(-19, 3.0, 44, 6.8);
  addPalmTree(9, 3.0, 45, 6.4);
  addPalmTree(11, 1.6, 18, 6.0);
  addPalmTree(23, 1.6, 36, 6.5);

  // 经典 Dust2 墙面红漆涂鸦路标
  addWallSign('← B', -18, 5.2, 34.15, 0);
  addWallSign('A →', 8, 5.2, 34.15, 0);
  addWallSign('GOOSE', 45, 5.6, -48.8, 0, '#991b1b');
  addWallSign('A SITE', 35, 6.2, -48.8, 0);
  addWallSign('B SITE', -36, 3.8, -48.8, 0);
  addWallSign('A →', 13.85, 4.6, -12, -Math.PI / 2);
  addWallSign('← B', -22.8, 3.4, -27, Math.PI / 2);
  addWallSign('LONG A', 34, 4.4, 7.1, 0, '#b45309');

  // ==================== 4. A / B 下包区（精确对齐 A 点高台 3.0m 与 B 点 0.4m） ====================
  const BOMBSITES = {
    A: { name: 'A 包点', minX: 28, maxX: 43, minZ: -46, maxZ: -34, y: 3.02 },
    B: { name: 'B 包点', minX: -44, maxX: -28, minZ: -42, maxZ: -25, y: 0.42 },
  };
  Object.entries(BOMBSITES).forEach(([key, s]) => {
    const pad = new THREE.Mesh(
      new THREE.PlaneGeometry(s.maxX - s.minX, s.maxZ - s.minZ),
      new THREE.MeshBasicMaterial({ map: makeSiteLabelTex(key), transparent: true, opacity: 0.9 })
    );
    pad.rotation.x = -Math.PI / 2;
    pad.position.set((s.minX + s.maxX) / 2, s.y, (s.minZ + s.maxZ) / 2);
    scene.add(pad);
  });

  // 地上 C4 实体
  const worldC4Mesh = new THREE.Group();
  worldC4Mesh.visible = false;
  const wc4Body = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.22), new THREE.MeshStandardMaterial({ color: 0x3f4e3a, roughness: 0.7 }));
  wc4Body.position.y = 0.06;
  worldC4Mesh.add(wc4Body);
  const c4LedMat = new THREE.MeshBasicMaterial({ color: 0xff2222 });
  const c4Led = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 10), c4LedMat);
  c4Led.position.set(0, 0.13, 0);
  worldC4Mesh.add(c4Led);
  const c4Light = new THREE.PointLight(0xff2222, 0, 5.2);
  c4Light.position.set(0, 0.25, 0);
  worldC4Mesh.add(c4Light);
  scene.add(worldC4Mesh);

  // 地面掉落武器池
  const droppedWeapons = [];
  function clearDroppedWeapons() {
    while (droppedWeapons.length > 0) scene.remove(droppedWeapons.pop().mesh);
  }
  function dropWeaponOnGround(weaponId, x, z) {
    const w = CS_WEAPONS[weaponId];
    if (!w || w.slot !== 1) return;
    const fy = getFloorY(x, z);
    const g = new THREE.Group();
    g.position.set(x, fy + 0.10, z);
    g.add(new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.09, 0.72), new THREE.MeshStandardMaterial({ color: w.isSniper ? 0x3b4f3a : 0x263040, roughness: 0.45, metalness: 0.65 })));
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.32, 0.42, 20), new THREE.MeshBasicMaterial({ color: 0xe8b341, side: THREE.DoubleSide, transparent: true, opacity: 0.75 }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = -0.06;
    g.add(ring);
    scene.add(g);
    droppedWeapons.push({ weaponId, mesh: g, x, z });
  }

  // ==================== Dust2 经典报点名 & 碰撞解析 ====================
  function getCalloutName(x, z) {
    if (z >= 34 && x >= -24 && x <= 14) return 'T 出生点 (T Spawn)';
    if (x >= -7 && x <= 1 && z >= 22 && z < 34) return '中路狙台 (Suicide)';
    if (x >= 24 && z <= -32) return x >= 41 ? 'A 点鹅位 (Goose)' : 'A 包点 (A Site)';
    if (x >= 32 && z > -32 && z <= -18) return 'A 斜坡 (A Ramp)';
    if (x >= 38 && z >= 12) return 'A 大坑 (A Pit)';
    if (x >= 33 && z > -18 && z < 12) return 'A 大道 (Long A)';
    if (x >= 22 && x < 34 && z >= 8 && z <= 22) return 'A 门小黑屋 (Long Doors)';
    if (x >= 12 && x < 34 && z > 22) return 'A 门外 (Outside Long)';
    if (x >= 6 && x < 26 && z <= -16 && z >= -26) return 'A 小道 (Short A)';
    if (x >= 6 && x <= 14 && z > -16 && z <= 6) return 'A 小道直廊 (Catwalk)';
    if (x >= 6 && x <= 30 && z < -26 && z >= -37) return 'CT 出生点 (CT Spawn)';
    if (x < 6 && x > -24 && z <= -21) return 'CT 中路 (CT Mid)';
    if (x <= -38 && z <= -36) return 'B 点后高台 (Back Plat)';
    if (x <= -24 && z <= -16) return 'B 包点 (B Site)';
    if (x < -14 && x > -30 && z >= -10 && z <= -2) return 'B 暗道 (Lower Tunnels)';
    if (x <= -30 && z > -16 && z <= 20) return 'B 二层隧道 (Upper Tunnels)';
    if (x <= -24 && z > 20) return 'B 隧道外 (Outside Tunnels)';
    if (z >= 6 && z <= 22) return '中路上段 (Top Mid)';
    return '中路 (Middle)';
  }

  function resolveHorizontalCollision(pos, radius, feetY = 0) {
    pos.x = THREE.MathUtils.clamp(pos.x, -49 + radius, 49 - radius);
    pos.z = THREE.MathUtils.clamp(pos.z, -49 + radius, 49 - radius);
    for (let pass = 0; pass < 2; pass++) {
      for (const b of wallColliders) {
        if (feetY >= b.maxY - 0.15) continue; // 可以站上矮箱子
        const cx = Math.max(b.minX, Math.min(pos.x, b.maxX));
        const cz = Math.max(b.minZ, Math.min(pos.z, b.maxZ));
        const dx = pos.x - cx;
        const dz = pos.z - cz;
        const distSq = dx * dx + dz * dz;
        if (distSq < radius * radius) {
          if (distSq < 0.00001) {
            const dl = Math.abs(pos.x - b.minX), dr = Math.abs(b.maxX - pos.x);
            const dt = Math.abs(pos.z - b.minZ), db = Math.abs(b.maxZ - pos.z);
            const m = Math.min(dl, dr, dt, db);
            if (m === dl) pos.x = b.minX - radius;
            else if (m === dr) pos.x = b.maxX + radius;
            else if (m === dt) pos.z = b.minZ - radius;
            else pos.z = b.maxZ + radius;
          } else {
            const dist = Math.sqrt(distSq);
            const push = radius - dist;
            pos.x += (dx / dist) * push;
            pos.z += (dz / dist) * push;
          }
        }
      }
    }
  }

  function getPlayerSite() {
    const p = camera.position;
    for (const key of ['A', 'B']) {
      const s = BOMBSITES[key];
      if (p.x >= s.minX && p.x <= s.maxX && p.z >= s.minZ && p.z <= s.maxZ) return key;
    }
    return null;
  }

  // ==================== 1:1 Dust2 全路点导航图 ====================
  const WAYPOINTS = [
    { id: 't_spawn',    x: -4,  z: 42,  links: ['t_east', 't_west'] },
    { id: 't_east',     x: 7,   z: 36,  links: ['t_spawn', 'suicide', 'out_long'] },
    { id: 't_west',     x: -14, z: 36,  links: ['t_spawn', 'suicide', 'out_btun'] },
    { id: 'suicide',    x: -3,  z: 27,  links: ['t_east', 't_west', 'top_mid'] },
    { id: 'top_mid',    x: -3,  z: 14,  links: ['suicide', 'mid_center', 'cat_ramp'] },
    { id: 'mid_center', x: -1,  z: -6,  links: ['top_mid', 'lower_tun', 'mid_door'] },
    { id: 'mid_door',   x: -0.4,z: -21, links: ['mid_center', 'ct_mid'] },
    { id: 'ct_mid',     x: -8,  z: -28, links: ['mid_door', 'ct_spawn', 'b_doors'] },
    { id: 'ct_spawn',   x: 16,  z: -31, links: ['ct_mid', 'a_cross'] },
    { id: 'a_cross',    x: 36,  z: -26, links: ['ct_spawn', 'a_long', 'a_ramp'] },
    { id: 'a_ramp',     x: 41,  z: -28, links: ['a_cross', 'a_site', 'a_plant'] },
    { id: 'a_site',     x: 34,  z: -36, links: ['a_ramp', 'a_plant', 'short_a'] },
    { id: 'a_plant',    x: 39,  z: -42, links: ['a_site', 'a_ramp'] },
    { id: 'cat_ramp',   x: 10,  z: 6,   links: ['top_mid', 'catwalk'] },
    { id: 'catwalk',    x: 10,  z: -12, links: ['cat_ramp', 'short_a'] },
    { id: 'short_a',    x: 22,  z: -22, links: ['catwalk', 'a_site'] },
    { id: 'out_long',   x: 26,  z: 32,  links: ['t_east', 'long_in'] },
    { id: 'long_in',    x: 27.5,z: 22,  links: ['out_long', 'long_room'] },
    { id: 'long_room',  x: 28,  z: 14,  links: ['long_in', 'long_door'] },
    { id: 'long_door',  x: 37,  z: 13.5,links: ['long_room', 'a_long'] },
    { id: 'a_long',     x: 41,  z: -4,  links: ['long_door', 'a_cross'] },
    { id: 'out_btun',   x: -36, z: 36,  links: ['t_west', 'up_btun'] },
    { id: 'up_btun',    x: -39, z: 6,   links: ['out_btun', 'lower_tun', 'b_exit'] },
    { id: 'lower_tun',  x: -22, z: -6,  links: ['up_btun', 'mid_center'] },
    { id: 'b_exit',     x: -40, z: -13, links: ['up_btun', 'b_site'] },
    { id: 'b_site',     x: -38, z: -26, links: ['b_exit', 'b_plant', 'b_doors'] },
    { id: 'b_plant',    x: -36, z: -36, links: ['b_site', 'b_doors'] },
    { id: 'b_doors',    x: -24, z: -21, links: ['b_site', 'b_plant', 'ct_mid'] },
  ];
  const wpMap = Object.create(null);
  WAYPOINTS.forEach((w) => { wpMap[w.id] = w; });

  function nearestWaypoint(x, z) {
    let best = WAYPOINTS[0], bestD = Infinity;
    for (const w of WAYPOINTS) {
      const d = (w.x - x) * (w.x - x) + (w.z - z) * (w.z - z);
      if (d < bestD) { bestD = d; best = w; }
    }
    return best.id;
  }

  function findPath(startId, goalId) {
    if (startId === goalId) return [goalId];
    const visited = new Set([startId]);
    const queue = [[startId]];
    while (queue.length > 0) {
      const path = queue.shift();
      const cur = wpMap[path[path.length - 1]];
      if (!cur) continue;
      for (const nxt of cur.links) {
        if (nxt === goalId) return [...path, nxt];
        if (!visited.has(nxt)) { visited.add(nxt); queue.push([...path, nxt]); }
      }
    }
    return [goalId];
  }

  // ==================== 第一人称多枪械 3D 模型 ====================
  const gunPivot = new THREE.Group();
  const gunRestPos = new THREE.Vector3(0.26, -0.25, -0.47);
  gunPivot.position.copy(gunRestPos);
  camera.add(gunPivot);

  const mDark = new THREE.MeshStandardMaterial({ color: 0x1d232e, roughness: 0.42, metalness: 0.72 });
  const mSteel = new THREE.MeshStandardMaterial({ color: 0x3b475a, roughness: 0.35, metalness: 0.82 });
  const mWood = new THREE.MeshStandardMaterial({ color: 0x874e24, roughness: 0.72 });
  const mGlow = new THREE.MeshBasicMaterial({ color: 0x00ff9d });
  const mBlade = new THREE.MeshStandardMaterial({ color: 0xe2edf7, roughness: 0.16, metalness: 0.94 });

  const akModel = new THREE.Group();
  akModel.add(new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.088, 0.44), mDark));
  const akHand = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.068, 0.25), mWood);
  akHand.position.set(0, 0.004, -0.31); akModel.add(akHand);
  const akBar = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.014, 0.30, 10), mDark);
  akBar.rotation.x = Math.PI / 2; akBar.position.set(0, 0.014, -0.54); akModel.add(akBar);
  const akMag = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.19, 0.08), mWood);
  akMag.position.set(0, -0.12, -0.08); akMag.rotation.x = 0.34; akModel.add(akMag);
  gunPivot.add(akModel);

  const m4Model = new THREE.Group();
  m4Model.add(new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.09, 0.44), mDark));
  const m4Rail = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.022, 0.42), mSteel);
  m4Rail.position.set(0, 0.054, -0.06); m4Model.add(m4Rail);
  const m4Hand = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.068, 0.26), mSteel);
  m4Hand.position.set(0, 0.005, -0.32); m4Model.add(m4Hand);
  const m4Bar = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.014, 0.26, 10), mDark);
  m4Bar.rotation.x = Math.PI / 2; m4Bar.position.set(0, 0.015, -0.52); m4Model.add(m4Bar);
  const m4Suppressor = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.24, 12), mDark);
  m4Suppressor.rotation.x = Math.PI / 2; m4Suppressor.position.set(0, 0.015, -0.72); m4Model.add(m4Suppressor);
  const m4Mag = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.16, 0.08), mSteel);
  m4Mag.position.set(0, -0.11, -0.05); m4Mag.rotation.x = 0.16; m4Model.add(m4Mag);
  gunPivot.add(m4Model);

  const smgModel = new THREE.Group();
  smgModel.add(new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.082, 0.32), mSteel));
  const smgBar = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.16, 10), mDark);
  smgBar.rotation.x = Math.PI / 2; smgBar.position.set(0, 0.01, -0.22); smgModel.add(smgBar);
  const smgMag = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.18, 0.05), mDark);
  smgMag.position.set(0, -0.11, 0.02); smgModel.add(smgMag);
  gunPivot.add(smgModel);

  const pistolModel = new THREE.Group();
  pistolModel.add(new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.052, 0.25), mSteel));
  const psGrip = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.11, 0.06), mDark);
  psGrip.position.set(0, -0.07, 0.075); psGrip.rotation.x = -0.22; pistolModel.add(psGrip);
  const pistolSuppressor = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.18, 10), mDark);
  pistolSuppressor.rotation.x = Math.PI / 2; pistolSuppressor.position.set(0, 0.01, -0.21); pistolModel.add(pistolSuppressor);
  gunPivot.add(pistolModel);

  const awpModel = new THREE.Group();
  const awpStockMat = new THREE.MeshStandardMaterial({ color: 0x3b4f3a, roughness: 0.55 });
  awpModel.add(new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.10, 0.54), awpStockMat));
  const awpBar = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.018, 0.62, 12), mDark);
  awpBar.rotation.x = Math.PI / 2; awpBar.position.set(0, 0.02, -0.58); awpModel.add(awpBar);
  const awpScope = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.022, 0.34, 14), mDark);
  awpScope.rotation.x = Math.PI / 2; awpScope.position.set(0, 0.10, -0.02); awpModel.add(awpScope);
  const awpBolt = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.06, 8), mBlade);
  awpBolt.rotation.z = Math.PI / 2; awpBolt.position.set(0.06, 0.025, 0.12); awpModel.add(awpBolt);
  gunPivot.add(awpModel);

  const butterflyModel = new THREE.Group();
  butterflyModel.position.set(-0.04, -0.02, 0.06);
  const bfSpinRoot = new THREE.Group(); butterflyModel.add(bfSpinRoot);
  const bfBladePivot = new THREE.Group(); bfSpinRoot.add(bfBladePivot);
  const bfBlade = new THREE.Mesh(new THREE.BoxGeometry(0.009, 0.032, 0.24), mBlade);
  bfBlade.position.set(0, 0.004, -0.12); bfBladePivot.add(bfBlade);
  const bfEdge = new THREE.Mesh(new THREE.BoxGeometry(0.011, 0.005, 0.24), mGlow);
  bfEdge.position.set(0, -0.012, -0.12); bfBladePivot.add(bfEdge);
  const bfSafeHandle = new THREE.Group(); bfSafeHandle.position.set(0.014, 0.012, 0);
  const sb = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.022, 0.23), mDark); sb.position.set(0, 0, 0.115); bfSafeHandle.add(sb);
  bfSpinRoot.add(bfSafeHandle);
  const bfBiteHandle = new THREE.Group(); bfBiteHandle.position.set(-0.014, -0.012, 0);
  const bb = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.022, 0.23), mSteel); bb.position.set(0, 0, 0.115); bfBiteHandle.add(bb);
  bfSpinRoot.add(bfBiteHandle);
  gunPivot.add(butterflyModel);

  const c4ViewModel = new THREE.Group();
  c4ViewModel.position.set(-0.08, -0.04, 0.04);
  c4ViewModel.add(new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.08), new THREE.MeshStandardMaterial({ color: 0x3f4e3a, roughness: 0.7 })));
  const c4Screen = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.045), new THREE.MeshBasicMaterial({ color: 0x22c55e }));
  c4Screen.position.set(0, 0.025, 0.042); c4ViewModel.add(c4Screen);
  gunPivot.add(c4ViewModel);

  const muzzleAnchor = new THREE.Object3D();
  muzzleAnchor.position.set(0, 0.015, -0.68);
  gunPivot.add(muzzleAnchor);
  const muzzleFlash = new THREE.Mesh(new THREE.OctahedronGeometry(0.075, 0), new THREE.MeshBasicMaterial({ color: 0xffe082, transparent: true, opacity: 0.95 }));
  muzzleFlash.visible = false; muzzleAnchor.add(muzzleFlash);
  const muzzleLight = new THREE.PointLight(0xffb74d, 0, 5.5); muzzleAnchor.add(muzzleLight);

  // ==================== 自定义两位人物 3D 贴图 ====================
  const face1Canvas = document.createElement('canvas');
  face1Canvas.width = 512; face1Canvas.height = 512;
  const f1Ctx = face1Canvas.getContext('2d');
  f1Ctx.fillStyle = '#d8a98a'; f1Ctx.fillRect(0, 0, 512, 512);
  const face1Tex = new THREE.CanvasTexture(face1Canvas);
  face1Tex.encoding = THREE.sRGBEncoding;

  const img1 = new Image();
  img1.onload = () => {
    const w = img1.width, h = img1.height;
    f1Ctx.drawImage(img1, w * 0.315, h * 0.04, w * 0.37, h * 0.335, 0, 0, 512, 512);
    const id = f1Ctx.getImageData(0, 0, 512, 512);
    const d = id.data;
    const vis = new Uint8Array(512 * 512);
    const q = new Int32Array(512 * 512);
    let qh = 0, qt = 0;
    const push = (x, y) => {
      if (x < 0 || x >= 512 || y < 0 || y >= 512) return;
      const idx = y * 512 + x;
      if (vis[idx]) return;
      const p = idx * 4;
      const mx = Math.max(d[p], d[p + 1], d[p + 2]), mn = Math.min(d[p], d[p + 1], d[p + 2]);
      if (mn > 195 && mx - mn < 28) { vis[idx] = 1; q[qt++] = idx; }
    };
    for (let x = 0; x < 512; x++) { push(x, 0); push(x, 511); }
    for (let y = 0; y < 512; y++) { push(0, y); push(511, y); }
    while (qh < qt) {
      const idx = q[qh++];
      const x = idx & 511, y = idx >> 9;
      push(x + 1, y); push(x - 1, y); push(x, y + 1); push(x, y - 1);
    }
    const mask = new Uint8Array(vis);
    for (let pass = 0; pass < 2; pass++) {
      const nxt = new Uint8Array(mask);
      for (let y = 1; y < 511; y++) {
        for (let x = 1; x < 511; x++) {
          const idx = y * 512 + x;
          if (!mask[idx] && (mask[idx - 1] || mask[idx + 1] || mask[idx - 512] || mask[idx + 512])) {
            const p = idx * 4;
            if ((d[p] + d[p + 1] + d[p + 2]) > 500) nxt[idx] = 1;
          }
        }
      }
      mask.set(nxt);
    }
    for (let y = 0; y < 512; y++) {
      for (let x = 0; x < 512; x++) {
        const idx = y * 512 + x;
        if (mask[idx]) {
          const p = idx * 4;
          if (y < 290) { d[p] = 27; d[p + 1] = 23; d[p + 2] = 22; }
          else { d[p] = 216; d[p + 1] = 169; d[p + 2] = 138; }
        }
      }
    }
    f1Ctx.putImageData(id, 0, 0);
    face1Tex.needsUpdate = true;
  };
  img1.src = window.TARGET_IMAGE_DATA_URL || 'assets/target.jpg';

  const face2Canvas = document.createElement('canvas');
  face2Canvas.width = 512; face2Canvas.height = 512;
  const f2Ctx = face2Canvas.getContext('2d');
  f2Ctx.fillStyle = '#c99170'; f2Ctx.fillRect(0, 0, 512, 512);
  const face2Tex = new THREE.CanvasTexture(face2Canvas);
  face2Tex.encoding = THREE.sRGBEncoding;

  const img2 = new Image();
  img2.onload = () => {
    const w = img2.width, h = img2.height;
    f2Ctx.fillStyle = '#191716'; f2Ctx.fillRect(0, 0, 512, 260);
    f2Ctx.fillStyle = '#c99170'; f2Ctx.fillRect(0, 260, 512, 252);
    f2Ctx.save();
    f2Ctx.beginPath();
    f2Ctx.ellipse(256, 262, 212, 232, 0, 0, Math.PI * 2);
    f2Ctx.clip();
    f2Ctx.drawImage(img2, w * 0.295, h * 0.15, w * 0.36, h * 0.295, 12, 10, 488, 492);
    f2Ctx.restore();
    face2Tex.needsUpdate = true;
  };
  img2.src = window.TARGET2_IMAGE_DATA_URL || 'assets/target2.jpg';

  function makeJersey1Tex() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#f1f5f4'; ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#046c4e'; ctx.fillRect(0, 0, 256, 22);
    ctx.fillStyle = '#108962';
    for (let x = 0; x < 256; x += 8) ctx.fillRect(x, 155 + (x % 32), 5, 100);
    const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; return t;
  }
  function makeJersey2Tex() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#f2f4f7'; ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#c82b1e'; ctx.fillRect(0, 20, 70, 236); ctx.fillRect(186, 20, 70, 236);
    ctx.fillStyle = '#0f2544'; ctx.fillRect(0, 0, 256, 24);
    const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; return t;
  }
  function makeCertTex() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 170;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#dc2626'; ctx.fillRect(0, 0, 256, 170);
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 16px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('三好学生', 175, 42);
    ctx.font = 'bold 24px serif';
    ['荣', '誉', '证', '书'].forEach((ch, i) => ctx.fillText(ch, 175, 74 + i * 24));
    const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; return t;
  }
  const jersey1Tex = makeJersey1Tex();
  const jersey2Tex = makeJersey2Tex();
  const certTex = makeCertTex();

  // ==================== 5 名人机敌人实体 ====================
  const bots = [];
  const tracers = [];
  const particles = [];

  const geoHeadBox = new THREE.BoxGeometry(0.30, 0.34, 0.25);
  const geoTorso = new THREE.CylinderGeometry(0.225, 0.185, 0.56, 16);
  const geoLimb = new THREE.CylinderGeometry(0.068, 0.056, 0.52, 10);
  const geoLeg = new THREE.CylinderGeometry(0.082, 0.062, 0.80, 10);
  const geoBotGun = new THREE.BoxGeometry(0.06, 0.08, 0.62);
  const geoCert = new THREE.BoxGeometry(0.38, 0.25, 0.016);

  function disposeBots() {
    while (bots.length > 0) {
      const b = bots.pop();
      scene.remove(b.root);
      b.mats.forEach((m) => m.dispose());
    }
  }

  function pickBotWeapon(profile, enemySide, idx) {
    if (state.roundNum === 1) return enemySide === 'CT' ? 'usps' : 'glock';
    if (profile.money >= 5400 && idx === 3) { profile.money -= 4750; return 'awp'; }
    if (profile.money >= 3400) {
      const wep = enemySide === 'CT' ? (idx % 2 === 0 ? 'm4a4' : 'm4a1s') : 'ak47';
      profile.money -= CS_WEAPONS[wep].price;
      return wep;
    }
    if (profile.money >= 1600) {
      const wep = enemySide === 'CT' ? 'mp9' : 'mac10';
      profile.money -= CS_WEAPONS[wep].price;
      return wep;
    }
    return enemySide === 'CT' ? 'usps' : 'glock';
  }

  function spawnBots() {
    disposeBots();
    const enemySide = state.playerSide === 'T' ? 'CT' : 'T';

    // 1:1 Dust2 经典防守站位（2A + 1中门/小道 + 2B）与 T 进攻点位
    const ctAssignments = [
      { x: 39,  z: -42, goal: 'a_site' },   // A 点鹅位/斜坡
      { x: 26,  z: -34, goal: 'short_a' },  // A 小道守点
      { x: -6,  z: -28, goal: 'ct_mid' },   // 中门狙位
      { x: -41, z: -41, goal: 'b_site' },   // B 点后高台
      { x: -29, z: -26, goal: 'b_doors' },  // B 门/B洞防守
    ];
    const tSiteChoice = Math.random() < 0.5 ? 'A' : 'B';
    const tAssignments = [
      { x: -10, z: 42, goal: tSiteChoice === 'A' ? 'a_plant' : 'b_plant', carrier: true },
      { x: -5,  z: 43, goal: tSiteChoice === 'A' ? 'a_site' : 'b_site' },
      { x: 0,   z: 42, goal: tSiteChoice === 'A' ? 'a_long' : 'b_exit' },
      { x: 5,   z: 43, goal: 'mid_center' },
      { x: -14, z: 43, goal: tSiteChoice === 'A' ? 'short_a' : 'b_doors' },
    ];
    const list = enemySide === 'CT' ? ctAssignments : tAssignments;

    list.forEach((cfg, idx) => {
      const profile = botProfiles[idx];
      const isSkin2 = profile.skin === 2;
      const botWeaponId = pickBotWeapon(profile, enemySide, idx);
      const buyArmor = state.roundNum > 1 && profile.money >= 650;
      if (buyArmor) profile.money = Math.max(0, profile.money - (profile.money >= 1000 ? 1000 : 650));

      const root = new THREE.Group();
      root.position.set(cfg.x, getFloorY(cfg.x, cfg.z), cfg.z);
      const bodyPivot = new THREE.Group();
      root.add(bodyPivot);

      const fTex = isSkin2 ? face2Tex : face1Tex;
      const faceMat = new THREE.MeshStandardMaterial({ map: fTex, emissiveMap: fTex, emissive: 0xffffff, emissiveIntensity: 0.3, roughness: 0.65 });
      const hairMat = new THREE.MeshStandardMaterial({ color: 0x191716, roughness: 0.88 });
      const skinMat = new THREE.MeshStandardMaterial({ color: isSkin2 ? 0xc99170 : 0xd8a98a, roughness: 0.65 });
      const torsoMat = new THREE.MeshStandardMaterial({ map: isSkin2 ? jersey2Tex : jersey1Tex, roughness: 0.65 });
      const armMat = new THREE.MeshStandardMaterial({ color: isSkin2 ? 0xc82b1e : 0xeef3f2, roughness: 0.65 });
      const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1e2530, roughness: 0.82 });
      const gunMat = new THREE.MeshStandardMaterial({ color: botWeaponId === 'awp' ? 0x3b4f3a : 0x1f2937, roughness: 0.45, metalness: 0.7 });

      const mats = [faceMat, hairMat, skinMat, torsoMat, armMat, pantsMat, gunMat];
      const hitMeshes = [];
      const reg = (m, zone) => { m.castShadow = true; m.userData.hitbox = zone; hitMeshes.push(m); return m; };

      const head = reg(new THREE.Mesh(geoHeadBox, [skinMat, skinMat, hairMat, skinMat, faceMat, hairMat]), 'head');
      head.position.set(0, 1.62, 0); bodyPivot.add(head);

      const torso = reg(new THREE.Mesh(geoTorso, torsoMat), 'body');
      torso.scale.set(1.12, 1, 0.68); torso.position.set(0, 1.14, 0); torso.rotation.y = Math.PI;
      bodyPivot.add(torso);

      if (isSkin2) {
        const cMat = new THREE.MeshStandardMaterial({ map: certTex, roughness: 0.55 });
        mats.push(cMat);
        const cert = reg(new THREE.Mesh(geoCert, cMat), 'body');
        cert.position.set(0, 1.17, 0.21); bodyPivot.add(cert);
      }

      [-0.28, 0.28].forEach((ax) => {
        const arm = reg(new THREE.Mesh(geoLimb, armMat), 'body');
        arm.position.set(ax, 1.16, 0.08); arm.rotation.x = -0.55; bodyPivot.add(arm);
      });

      const bGun = new THREE.Mesh(geoBotGun, gunMat);
      bGun.position.set(0.18, 1.18, 0.36); bodyPivot.add(bGun);

      [-0.12, 0.12].forEach((lx) => {
        const leg = reg(new THREE.Mesh(geoLeg, pantsMat), 'body');
        leg.position.set(lx, 0.42, 0); bodyPivot.add(leg);
      });

      scene.add(root);

      const bot = {
        id: idx,
        profile,
        name: `${profile.name}#${idx + 1}`,
        side: enemySide,
        weaponId: botWeaponId,
        root, bodyPivot, hitMeshes, mats,
        hp: 100,
        armor: buyArmor ? 100 : 0,
        helmet: buyArmor && state.roundNum > 1,
        alive: true,
        hasC4: Boolean(cfg.carrier),
        targetSite: tSiteChoice,
        path: [],
        goalWp: cfg.goal,
        seenPlayer: false,
        spotTimer: 0,
        fireCooldown: 0.4 + Math.random() * 0.4,
        strafeDir: Math.random() < 0.5 ? -1 : 1,
        strafeTimer: 0.8 + Math.random(),
        hitFlash: 0,
        fallAngle: 0,
        defuseProgress: 0,
        plantProgress: 0,
      };
      hitMeshes.forEach((m) => { m.userData.bot = bot; });
      bot.path = findPath(nearestWaypoint(cfg.x, cfg.z), cfg.goal);
      bots.push(bot);
    });
  }

  function alertBotsBySound(origin, radius) {
    if (state.phase !== 'live') return;
    for (const b of bots) {
      if (!b.alive || b.seenPlayer) continue;
      const d = Math.hypot(b.root.position.x - origin.x, b.root.position.z - origin.z);
      if (d <= radius) {
        const dx = origin.x - b.root.position.x;
        const dz = origin.z - b.root.position.z;
        b.root.rotation.y = Math.atan2(dx, dz);
        if (!state.bombPlanted && b.path.length === 0 && Math.random() < 0.45) {
          b.path = findPath(nearestWaypoint(b.root.position.x, b.root.position.z), nearestWaypoint(origin.x, origin.z));
        }
      }
    }
  }

  // ==================== 武器切换（修复首回合强制刷新模型 & 弹匣显示） ====================
  function getActiveWeapon() {
    const id = state.slots[state.activeSlot] || 'knife';
    return CS_WEAPONS[id] || CS_WEAPONS.knife;
  }

  function giveWeapon(wepId, autoEquip = true) {
    const w = CS_WEAPONS[wepId];
    if (!w) return;
    state.slots[w.slot] = wepId;
    if (w.mag) state.ammo[wepId] = { mag: w.mag, res: w.reserve };
    if (autoEquip) switchSlot(w.slot, true);
    updateWeaponHud();
  }

  function setScopeLevel(lvl) {
    if (!getActiveWeapon().isSniper) lvl = 0;
    if (state.scopeLevel === lvl) return;
    state.scopeLevel = lvl;
    playTone(lvl === 0 ? 440 : lvl === 1 ? 780 : 960, 0.045, 0.1);
    const scoped = lvl > 0;
    sniperScope.classList.toggle('active', scoped);
    elCrosshair.style.opacity = scoped ? '0' : '1';
    gunPivot.visible = !scoped;
    if (scoped) scopeZoom.textContent = lvl === 1 ? '2.5x' : '5.0x';
  }

  function switchSlot(slot, force = false) {
    if (!state.slots[slot]) return;
    if (!force && slot === state.activeSlot) return;
    if (slot !== state.activeSlot) state.prevSlot = state.activeSlot;
    state.activeSlot = slot;
    setScopeLevel(0);
    state.reloading = false;
    state.planting = false;
    state.defusing = false;
    state.mouseDown = false;
    state.sprayHeat = 0;
    state.sprayCount = 0;
    state.boltAnimTimer = 0;
    state.knifeInspecting = false;
    state.equipTimer = force ? 0.12 : 0.28;

    const w = getActiveWeapon();
    akModel.visible = Boolean(w.isAK);
    m4Model.visible = w.cat === 'rifle' && !w.isAK && !w.isSniper;
    m4Suppressor.visible = Boolean(w.suppressed);
    smgModel.visible = w.cat === 'smg';
    pistolModel.visible = w.cat === 'pistol';
    pistolSuppressor.visible = Boolean(w.suppressed);
    awpModel.visible = Boolean(w.isSniper);
    awpStockMat.color.setHex(w.isLightSniper ? 0x4b5563 : 0x3b4f3a);
    butterflyModel.visible = Boolean(w.isMelee);
    c4ViewModel.visible = Boolean(w.isC4);
    gunPivot.visible = true;
    elCrosshair.style.opacity = '1';

    if (w.isMelee) {
      state.knifeFlipTimer = 0.50;
      state.camRoll = -0.022;
      if (!force) playButterflyEquipSound();
    } else if (w.isSniper) {
      muzzleAnchor.position.set(0, 0.02, -0.92);
      if (!force) playMetalClick(1280, 0.14);
    } else {
      muzzleAnchor.position.set(0, 0.015, w.cat === 'pistol' ? -0.36 : -0.68);
      if (!force) playMetalClick(1680, 0.11);
    }
    updateWeaponHud();
  }

  function startReload() {
    const w = getActiveWeapon();
    if (!w.mag || state.reloading || state.equipTimer > 0) return;
    const a = state.ammo[w.id];
    if (!a || a.mag >= w.mag || a.res <= 0) return;
    setScopeLevel(0);
    state.reloading = true;
    state.reloadTotal = w.reloadSec;
    state.reloadTimer = w.reloadSec;
    playMetalClick(1100, 0.16);
  }

  function addKillFeed(killerName, killerSide, victimName, victimSide, wepName, isHs) {
    const row = document.createElement('div');
    row.className = 'kf-row';
    const kCls = killerSide === 'T' ? 'kf-t' : 'kf-ct';
    const vCls = victimSide === 'T' ? 'kf-t' : 'kf-ct';
    row.innerHTML = `<span class="${kCls}">${killerName}</span><span class="kf-wep">[${wepName}]</span>${isHs ? '<span class="kf-hs">⌖</span>' : ''}<span class="${vCls}">${victimName}</span>`;
    killfeed.appendChild(row);
    while (killfeed.children.length > 5) killfeed.firstChild.remove();
    setTimeout(() => row.remove(), 6000);
  }

  function addMoney(delta) {
    state.money = Math.max(0, Math.min(CONFIG.maxMoney, state.money + delta));
    updateVitalsHud();
  }

  function canBuyNow() {
    if (!state.alive) return false;
    if (state.phase === 'freeze') return true;
    if (state.phase === 'live' && state.buyElapsed <= CONFIG.buyWindowSec) {
      const p = camera.position;
      return state.playerSide === 'T' ? p.z > 30 : (p.z < -24 && p.x > 0 && p.x < 32);
    }
    return false;
  }

  function renderScoreboard() {
    sbScore.textContent = `T ${state.scoreT} : ${state.scoreCT} CT · 第 ${state.roundNum} 回合`;
    const rows = [];
    const pSideCls = state.playerSide === 'T' ? 'sb-badge-t' : 'sb-badge-ct';
    rows.push(`<tr class="is-player ${state.alive ? '' : 'is-dead'}">
      <td class="${pSideCls}">${state.playerSide}</td>
      <td>你 (1v5 独狼)</td>
      <td>${state.alive ? `存活 (${Math.ceil(state.hp)})` : '阵亡'}</td>
      <td>${getActiveWeapon().name}</td>
      <td>${state.playerKills}</td>
      <td>${state.playerDeaths}</td>
      <td>${state.playerHeadshots}</td>
      <td>$${state.money}</td>
    </tr>`);

    for (const b of bots) {
      const sCls = b.side === 'T' ? 'sb-badge-t' : 'sb-badge-ct';
      rows.push(`<tr class="${b.alive ? '' : 'is-dead'}">
        <td class="${sCls}">${b.side}</td>
        <td>${b.name}</td>
        <td>${b.alive ? '存活' : '阵亡'}</td>
        <td>${CS_WEAPONS[b.weaponId].name}</td>
        <td>${b.profile.kills}</td>
        <td>${b.profile.deaths}</td>
        <td>${b.profile.hs}</td>
        <td>$${b.profile.money}</td>
      </tr>`);
    }
    sbTbody.innerHTML = rows.join('');
  }

  function renderBuyMenu() {
    buyMoneyEl.textContent = `$${state.money}`;
    buySideTag.textContent = state.playerSide === 'T' ? 'T 阵营' : 'CT 阵营';
    const allow = canBuyNow();

    const makeItem = (label, desc, price, disabled, onClick) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'buy-item';
      btn.disabled = disabled || !allow || state.money < price;
      btn.innerHTML = `<div><div class="buy-item-name">${label}</div><div class="buy-item-desc">${desc}</div></div><div class="buy-item-price">$${price}</div>`;
      btn.addEventListener('click', () => { onClick(); renderBuyMenu(); });
      return btn;
    };

    const fillCat = (el, ids, slot) => {
      el.innerHTML = '';
      ids.forEach((id) => {
        const w = CS_WEAPONS[id];
        if (w.side !== 'BOTH' && w.side !== state.playerSide) return;
        const owned = state.slots[slot] === id;
        el.appendChild(makeItem(w.name + (owned ? ' ✓' : ''), w.desc, w.price, owned, () => {
          addMoney(-w.price);
          giveWeapon(id, true);
          playTone(900, 0.06, 0.14);
        }));
      });
    };

    fillCat(buyPistolsEl, ['glock', 'usps', 'p250', 'tec9', 'fiveseven', 'deagle'], 2);
    fillCat(buySmgsEl, ['mac10', 'mp9', 'p90'], 1);
    fillCat(buyRiflesEl, ['galil', 'famas', 'ssg08', 'ak47', 'm4a1s', 'm4a4', 'awp'], 1);

    buyGearEl.innerHTML = '';
    buyGearEl.appendChild(makeItem('防弹衣 Kevlar', '100 护甲 · 降低身体伤害', 650, state.armor >= 100, () => {
      addMoney(-650); state.armor = 100; updateVitalsHud(); playTone(720, 0.07, 0.15);
    }));

    const helmPrice = state.armor >= 100 && !state.helmet ? 350 : 1000;
    buyGearEl.appendChild(makeItem('全甲 + 头盔', state.armor >= 100 && !state.helmet ? '升级头盔 ($350)' : '100 护甲 + 防爆头头盔', helmPrice, state.armor >= 100 && state.helmet, () => {
      addMoney(-helmPrice); state.armor = 100; state.helmet = true; updateVitalsHud(); playTone(820, 0.07, 0.15);
    }));

    if (state.playerSide === 'CT') {
      buyGearEl.appendChild(makeItem('拆弹器 Defuse Kit', '拆包时间从 10 秒缩短至 5 秒', 400, state.defuseKit, () => {
        addMoney(-400); state.defuseKit = true; updateVitalsHud(); playTone(980, 0.07, 0.15);
      }));
    }
  }

  function toggleBuyMenu(force) {
    const next = typeof force === 'boolean' ? force : !state.buyMenuOpen;
    if (next && !canBuyNow()) { showToast('已超过购买时间或离开出生点'); return; }
    state.buyMenuOpen = next;
    buyMenu.classList.toggle('hidden', !next);
    if (next) {
      renderBuyMenu();
      if (document.pointerLockElement) document.exitPointerLock();
    } else requestLock();
  }

  // ==================== 回合初始化、结算与 C4 ====================
  function startRound(resetMatch = false) {
    clearDroppedWeapons();
    if (resetMatch) {
      state.scoreT = 0; state.scoreCT = 0; state.roundNum = 1;
      state.lossStreakT = 0; state.lossStreakCT = 0;
      state.money = 800; state.armor = 0; state.helmet = false; state.defuseKit = false;
      state.playerKills = 0; state.playerDeaths = 0; state.playerHeadshots = 0;
      botProfiles.forEach((p) => { p.kills = 0; p.deaths = 0; p.hs = 0; p.money = 800; });
      state.slots = { 1: null, 2: null, 3: 'knife', 4: state.playerSide === 'T' ? 'c4' : null };
      state.ammo = {};
      giveWeapon(state.playerSide === 'T' ? 'glock' : 'usps', true);
    } else {
      if (!state.alive) {
        state.slots[1] = null; state.armor = 0; state.helmet = false; state.defuseKit = false;
        giveWeapon(state.playerSide === 'T' ? 'glock' : 'usps', true);
      } else {
        [1, 2].forEach((s) => {
          const id = state.slots[s];
          if (id && CS_WEAPONS[id]) state.ammo[id] = { mag: CS_WEAPONS[id].mag, res: CS_WEAPONS[id].reserve };
        });
      }
      state.slots[4] = state.playerSide === 'T' ? 'c4' : null;
    }

    state.hp = 100;
    state.alive = true;
    state.hasC4 = state.playerSide === 'T';
    state.phase = 'freeze';
    state.phaseTimer = CONFIG.freezeSec;
    state.buyElapsed = 0;
    state.bombPlanted = false;
    state.bombDropped = false;
    state.bombSite = null;
    state.bombTimer = CONFIG.c4TimerSec;
    state.planting = false; state.plantProgress = 0; state.plantBeepStep = 0;
    state.defusing = false; state.defuseProgress = 0;
    state.botDefusing = null;
    state.spectatingBomb = false;
    state.spectateAngle = 0;
    state.reloading = false;
    state.velY = 0; state.grounded = true;
    setScopeLevel(0);
    worldC4Mesh.visible = false;
    roundBanner.classList.remove('show');
    elTimerBox.classList.remove('planted');

    const isCT = state.playerSide === 'CT';
    cs2VitalsCard.classList.toggle('ct-theme', isCT);
    cs2AmmoCard.classList.toggle('ct-theme', isCT);

    // 1:1 Dust2 出生点坐标与朝向（T 家出生在 CS2 中路挡墙后方，开局看不到中门）
    if (state.playerSide === 'T') {
      const fy = getFloorY(-3, 43);
      state.playerFeetY = fy;
      camera.position.set(-3, fy + CONFIG.standEye, 43);
      state.yaw = 0;
    } else {
      const fy = getFloorY(16, -31);
      state.playerFeetY = fy;
      camera.position.set(16, fy + CONFIG.standEye, -31);
      state.yaw = Math.PI * 0.5;
    }
    state.pitch = 0;
    state.velocity.set(0, 0, 0);

    spawnBots();
    switchSlot(state.slots[1] ? 1 : 2, true);
    updateAllHud();
  }

  function endRound(winnerSide, reason, bombWasPlanted = false) {
    if (state.phase === 'round_end') return;
    state.phase = 'round_end';
    state.phaseTimer = CONFIG.roundEndSec;
    state.planting = false;
    state.defusing = false;
    state.spectatingBomb = false;
    actionPrompt.classList.remove('show');
    progressWrap.classList.remove('show');
    setScopeLevel(0);

    if (winnerSide === 'T') {
      state.scoreT++;
      state.lossStreakT = Math.max(0, state.lossStreakT - 1);
      state.lossStreakCT = Math.min(4, state.lossStreakCT + 1);
    } else {
      state.scoreCT++;
      state.lossStreakCT = Math.max(0, state.lossStreakCT - 1);
      state.lossStreakT = Math.min(4, state.lossStreakT + 1);
    }

    const calcReward = (side) => {
      if (winnerSide === side) return (reason.includes('引爆') || reason.includes('拆弹')) ? 3500 : 3250;
      const streak = side === 'T' ? state.lossStreakT : state.lossStreakCT;
      return 1400 + streak * 500 + (side === 'T' && bombWasPlanted ? 800 : 0);
    };

    const pReward = calcReward(state.playerSide);
    addMoney(pReward);

    const bSide = state.playerSide === 'T' ? 'CT' : 'T';
    const bReward = calcReward(bSide);
    botProfiles.forEach((p) => { p.money = Math.min(CONFIG.maxMoney, p.money + bReward); });

    const matchOver = state.scoreT >= CONFIG.winRounds || state.scoreCT >= CONFIG.winRounds;
    rbTitle.textContent = matchOver
      ? (winnerSide === state.playerSide ? '🏆 1v5 整场胜利！' : '整场战败')
      : `${winnerSide} 阵营获胜`;
    const color = winnerSide === 'T' ? '#e8b341' : '#65b2ff';
    rbTitle.style.color = color;
    rbAccent.style.background = color;
    rbSub.textContent = `${reason} · 本回合经济 +$${pReward.toLocaleString()}`;
    roundBanner.classList.add('show');
    playTone(winnerSide === state.playerSide ? 880 : 320, 0.35, 0.25, 'triangle');

    state.roundNum++;
    updateAllHud();
  }

  function plantC4At(pos, siteKey, isPlayer) {
    const fy = getFloorY(pos.x, pos.z);
    state.bombPlanted = true;
    state.bombDropped = false;
    state.bombSite = siteKey;
    state.bombPos.set(pos.x, fy, pos.z);
    state.bombTimer = CONFIG.c4TimerSec;
    state.bombBeepTimer = 0;
    worldC4Mesh.position.set(pos.x, fy, pos.z);
    worldC4Mesh.visible = true;
    elTimerBox.classList.add('planted');
    playTone(1320, 0.14, 0.24, 'square');

    if (isPlayer) {
      state.hasC4 = false;
      state.slots[4] = null;
      addMoney(300);
      switchSlot(state.slots[1] ? 1 : 2, true);
      showToast(`C4 已安装在 ${siteKey} 包点！+$300`);
    } else {
      showToast(`⚠️ 敌人已在 ${siteKey} 包点安装 C4！快去拆弹！`);
    }

    const goalWp = siteKey === 'A' ? 'a_plant' : 'b_plant';
    bots.forEach((b) => {
      if (b.alive && b.side === 'CT') {
        b.goalWp = goalWp;
        b.path = findPath(nearestWaypoint(b.root.position.x, b.root.position.z), goalWp);
      }
    });
    updateVitalsHud();
    updateWeaponHud();
  }

  // ==================== CS2 HUD 更新（顶部头像格 + 血条 + 醒目弹匣子弹条！） ====================
  function updateVitalsHud() {
    hudMoney.textContent = `$${state.money.toLocaleString()}`;
    const hpVal = Math.max(0, Math.ceil(state.hp));
    const arVal = Math.max(0, Math.ceil(state.armor));
    hudHp.textContent = hpVal;
    hudHp.classList.toggle('low', hpVal <= 25);
    hudHpBar.style.width = `${hpVal}%`;
    hudHpBar.classList.toggle('low', hpVal <= 25);

    hudArmor.textContent = arVal;
    hudArmorBar.style.width = `${arVal}%`;
    hudArmorIcon.textContent = state.helmet ? '⛑' : '🛡';
    hudKit.style.display = state.defuseKit ? 'inline-block' : 'none';
    hudC4Badge.style.display = state.hasC4 ? 'inline-block' : 'none';
    hudBuyHint.style.display = canBuyNow() ? 'inline-block' : 'none';
  }

  function updateWeaponHud() {
    const w = getActiveWeapon();
    slot1Name.textContent = state.slots[1] ? CS_WEAPONS[state.slots[1]].name : '无主武器';
    slot2Name.textContent = state.slots[2] ? CS_WEAPONS[state.slots[2]].name : '无副武器';
    slot4El.style.display = state.slots[4] ? 'flex' : 'none';
    weaponSlotsEl.querySelectorAll('.cs2-slot').forEach((el) => {
      el.classList.toggle('active', Number(el.dataset.slot) === state.activeSlot);
    });

    hudWeaponName.textContent = w.name;
    if (w.mag && state.ammo[w.id]) {
      const curMag = state.ammo[w.id].mag;
      const maxMag = w.mag;
      const curRes = state.ammo[w.id].res;
      const isLow = curMag <= Math.max(2, Math.floor(maxMag * 0.25));

      hudMag.textContent = curMag;
      hudMag.classList.toggle('low', isLow);
      hudRes.textContent = curRes;
      hudReloadWarn.classList.toggle('show', curMag === 0 || (isLow && curRes > 0));
      hudReloadWarn.textContent = curMag === 0 ? '弹匣已空 · 按 R 换弹' : '弹药偏低 · 按 R 换弹';

      // 渲染可视化弹匣子弹条（超过 30 发按比例缩放，最多渲染 30 格保持清晰）
      const pipCount = Math.min(maxMag, 30);
      const filledPips = Math.ceil((curMag / maxMag) * pipCount);
      let html = '';
      for (let i = 0; i < pipCount; i++) {
        const spent = i >= filledPips;
        const cls = spent ? 'ammo-pip spent' : (isLow ? 'ammo-pip low-warn' : 'ammo-pip');
        html += `<span class="${cls}"></span>`;
      }
      hudAmmoPips.innerHTML = html;
    } else {
      hudMag.textContent = w.isC4 ? 'C4' : '∞';
      hudMag.classList.remove('low');
      hudRes.textContent = w.isC4 ? '长按 E 安装' : 'MELEE';
      hudAmmoPips.innerHTML = '<span class="ammo-pip"></span>';
      hudReloadWarn.classList.remove('show');
    }
  }

  function updateTopHud() {
    elScoreT.textContent = state.scoreT;
    elScoreCT.textContent = state.scoreCT;

    // 渲染 CS2 顶部双方存活方块
    const renderPips = (el, side) => {
      const units = [];
      if (state.playerSide === side) {
        units.push({ alive: state.alive, tag: '你' });
      } else {
        bots.forEach((b, i) => units.push({ alive: b.alive, tag: i + 1 }));
      }
      el.innerHTML = units.map((u) => `<div class="pip-card ${u.alive ? '' : 'dead'}">${u.alive ? u.tag : '✕'}</div>`).join('');
    };
    renderPips(pipsT, 'T');
    renderPips(pipsCT, 'CT');

    if (state.phase === 'freeze') {
      elRoundPhase.textContent = `FREEZE (N跳过) · R${state.roundNum}`;
      elRoundClock.textContent = `0:0${Math.ceil(Math.max(0, state.phaseTimer))}`;
    } else if (state.bombPlanted) {
      elRoundPhase.textContent = `C4 PLANTED · ${state.bombSite} SITE`;
      elRoundClock.textContent = `${Math.max(0, state.bombTimer).toFixed(1)}s`;
    } else if (state.phase === 'round_end') {
      elRoundPhase.textContent = 'ROUND OVER';
      elRoundClock.textContent = `${Math.ceil(Math.max(0, state.phaseTimer))}s`;
    } else {
      elRoundPhase.textContent = `ROUND ${state.roundNum}`;
      const sec = Math.ceil(Math.max(0, state.phaseTimer));
      const m = Math.floor(sec / 60), s = sec % 60;
      elRoundClock.textContent = `${m}:${s < 10 ? '0' : ''}${s}`;
    }
  }

  function updateAllHud() {
    updateTopHud();
    updateVitalsHud();
    updateWeaponHud();
  }

  // ==================== 伤害与护甲穿透 ====================
  function computeDamage(baseDmg, isHead, armor, hasHelmet, armorPen) {
    let dmg = baseDmg * (isHead ? 4.0 : 1.0);
    let newArmor = armor;
    const armored = armor > 0 && (!isHead || hasHelmet);
    if (armored) {
      const reduced = dmg * armorPen;
      newArmor = Math.max(0, armor - (dmg - reduced) * 0.5);
      dmg = reduced;
    }
    return { dmg: Math.round(dmg), newArmor };
  }

  function damagePlayer(rawDmg, isHead, bot) {
    if (!state.alive || state.phase !== 'live') return;
    const wep = CS_WEAPONS[bot.weaponId] || CS_WEAPONS.ak47;
    const res = computeDamage(rawDmg, isHead, state.armor, state.helmet, wep.armorPen);
    state.hp -= res.dmg;
    state.armor = res.newArmor;
    state.dmgFlash = 0.28;
    playTone(180, 0.08, 0.3, 'sawtooth', 75);
    updateVitalsHud();

    if (state.hp <= 0) {
      state.hp = 0; state.alive = false;
      state.planting = false; state.defusing = false;
      state.playerDeaths++;
      bot.profile.kills++;
      if (isHead) bot.profile.hs++;
      bot.profile.money = Math.min(CONFIG.maxMoney, bot.profile.money + (wep.killReward || 300));
      setScopeLevel(0);
      updateAllHud();
      addKillFeed(bot.name, bot.side, '你 (1v5)', state.playerSide, wep.name, isHead);

      // 严格还原 CS2 规则：如果 T 已经下包后阵亡，CT 不能直接赢，必须去拆包！
      if (state.playerSide === 'T' && state.bombPlanted) {
        state.spectatingBomb = true;
        state.spectateAngle = state.yaw;
        gunPivot.visible = false;
        elCrosshair.style.opacity = '0';
        showToast('你已阵亡 · 观战中！CT 必须拆除 C4 才能获胜！');
      } else {
        endRound(bot.side, '你被击杀', state.bombPlanted);
      }
    }
  }

  // ==================== 示踪线与粒子 ====================
  function spawnTracer(start, end, colorHex) {
    const geo = new THREE.BufferGeometry().setFromPoints([start, end]);
    const mat = new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity: 0.85 });
    const line = new THREE.Line(geo, mat);
    scene.add(line);
    tracers.push({ line, life: 0.08, maxLife: 0.08 });
  }

  function spawnParticles(point, colorHex, count) {
    const geo = new THREE.BoxGeometry(0.05, 0.05, 0.05);
    const mat = new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 1 });
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(geo, mat.clone());
      m.position.copy(point);
      scene.add(m);
      particles.push({
        mesh: m,
        vel: new THREE.Vector3((Math.random() - 0.5) * 4.8, Math.random() * 3.8 + 0.8, (Math.random() - 0.5) * 4.8),
        life: 0.35 + Math.random() * 0.15,
        maxLife: 0.5,
      });
    }
  }

  function triggerHitmarker(isHead) {
    elHitmarker.classList.remove('show', 'headshot');
    void elHitmarker.offsetWidth;
    elHitmarker.classList.add('show');
    if (isHead) elHitmarker.classList.add('headshot');
    clearTimeout(hitmarkerTimer);
    hitmarkerTimer = setTimeout(() => elHitmarker.classList.remove('show', 'headshot'), isHead ? 200 : 120);
  }

  // ==================== 玩家射击 ====================
  const raycaster = new THREE.Raycaster();
  const shootDir = new THREE.Vector3();

  function getCurrentSpreadRad() {
    const w = getActiveWeapon();
    if (w.isMelee || w.isC4) return 0;
    const speed = Math.hypot(state.velocity.x, state.velocity.z);
    let moveErr = 0;
    if (speed > CONFIG.deadzoneSpeed) {
      const t = Math.min(1.2, (speed - CONFIG.deadzoneSpeed) / Math.max(0.5, w.speed - CONFIG.deadzoneSpeed));
      moveErr = Math.pow(t, 1.15) * w.moveSpread;
      if (state.crouching) moveErr *= 0.45;
      else if (state.walking) moveErr *= 0.55;
    }
    const airPenalty = state.grounded ? 0 : (w.isLightSniper ? 0.025 : 0.14);
    if (w.isSniper && state.scopeLevel === 0) return moveErr + airPenalty + 0.09;
    const crouchMul = state.crouching ? 0.72 : 1.0;
    return w.spreadBase + moveErr + airPenalty + state.sprayHeat * 0.046 * crouchMul;
  }

  function firePlayerWeapon(heavyKnife = false) {
    if (!state.alive || state.phase === 'freeze' || state.equipTimer > 0 || state.reloading) return;
    const w = getActiveWeapon();
    if (w.isC4) return;

    const now = performance.now();
    const cd = (w.isMelee && heavyKnife) ? w.heavyFireMs : w.fireMs;
    if (now - state.lastFireTime < cd) return;
    state.lastFireTime = now;

    if (w.isMelee) {
      state.knifeInspecting = false;
      state.knifeSwingTimer = heavyKnife ? 0.35 : 0.24;
      state.knifeSwingHeavy = heavyKnife;
      if (!heavyKnife) state.knifeComboAlt = !state.knifeComboAlt;
      state.camRoll = heavyKnife ? 0.03 : (state.knifeComboAlt ? -0.02 : 0.02);
      playMetalClick(heavyKnife ? 900 : 1500, 0.2);

      camera.getWorldDirection(shootDir);
      raycaster.set(camera.position, shootDir);
      raycaster.far = w.range;
      const botMeshes = bots.filter((b) => b.alive).flatMap((b) => b.hitMeshes);
      const hits = raycaster.intersectObjects(botMeshes, false);
      raycaster.far = Infinity;
      if (hits.length > 0) applyDamageToBot(hits[0].object.userData.bot, heavyKnife ? w.heavyDmg : w.dmg, false, w, hits[0].point);
      return;
    }

    const ammoObj = state.ammo[w.id];
    if (!ammoObj || ammoObj.mag <= 0) {
      playMetalClick(700, 0.15);
      startReload();
      return;
    }
    ammoObj.mag--;
    updateWeaponHud();

    playGunSound(w, 1.0);
    alertBotsBySound(camera.position, w.suppressed ? 16 : 44);

    const spreadRad = getCurrentSpreadRad();
    camera.getWorldDirection(shootDir);
    if (spreadRad > 0.0001) {
      const ang = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * spreadRad;
      const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
      const up = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion);
      shootDir.addScaledVector(right, Math.cos(ang) * Math.tan(r)).addScaledVector(up, Math.sin(ang) * Math.tan(r)).normalize();
    }

    raycaster.set(camera.position, shootDir);
    raycaster.far = 160;

    const botMeshes = bots.filter((b) => b.alive).flatMap((b) => b.hitMeshes);
    const envHits = raycaster.intersectObjects(bulletEnvMeshes, false);
    const botHits = raycaster.intersectObjects(botMeshes, false);
    const envDist = envHits.length > 0 ? envHits[0].distance : Infinity;

    const crouchMul = state.crouching ? 0.72 : 1.0;
    if (w.isSniper) {
      setScopeLevel(0);
      state.boltAnimTimer = w.isLightSniper ? 0.65 : 0.9;
      state.gunKickZ = 0.15;
      state.gunKickRotX = 0.22;
      state.recoilPitch = Math.min(state.recoilPitch + w.recoil * crouchMul, 0.11);
    } else {
      state.sprayCount++;
      state.gunKickZ = 0.072 * crouchMul;
      state.gunKickRotX = 0.092 * crouchMul;
      state.recoilPitch = Math.min(state.recoilPitch + w.recoil * crouchMul, 0.09);
      if (state.sprayCount >= 6) {
        const swayDir = state.sprayCount < 13 ? -1 : 1;
        state.recoilYaw += swayDir * 0.0065 * crouchMul;
      }
      state.sprayHeat = Math.min(1.0, state.sprayHeat + (w.auto ? 0.23 : 0.17));
    }

    state.muzzleFlashTimer = w.isSniper ? 0.06 : 0.04;
    muzzleFlash.visible = !w.suppressed;
    muzzleLight.intensity = w.suppressed ? 0.8 : (w.isSniper ? 6.0 : 3.8);

    const muzzleWorld = new THREE.Vector3();
    muzzleAnchor.getWorldPosition(muzzleWorld);

    if (botHits.length > 0 && botHits[0].distance < envDist) {
      const hit = botHits[0];
      const bot = hit.object.userData.bot;
      const isHead = hit.object.userData.hitbox === 'head';
      const calc = computeDamage(w.dmg, isHead, bot.armor, bot.helmet, w.armorPen);
      bot.armor = calc.newArmor;
      spawnTracer(muzzleWorld, hit.point, isHead || w.isSniper ? 0xffc845 : 0x67e8f9);
      applyDamageToBot(bot, calc.dmg, isHead, w, hit.point);
    } else {
      const endP = envHits.length > 0 ? envHits[0].point : camera.position.clone().addScaledVector(shootDir, 80);
      spawnTracer(muzzleWorld, endP, w.isSniper ? 0xffc845 : 0x94a3b8);
      if (envHits.length > 0) spawnParticles(envHits[0].point, 0xd6b588, 5);
    }

    if (ammoObj.mag === 0 && ammoObj.res > 0) startReload();
  }

  function applyDamageToBot(bot, dmg, isHead, wep, hitPoint) {
    if (!bot.alive) return;
    bot.hp -= dmg;
    bot.hitFlash = 0.14;
    triggerHitmarker(isHead);
    spawnParticles(hitPoint, isHead ? 0xffc845 : 0xef4444, isHead ? 16 : 8);

    if (bot.hp <= 0) {
      bot.alive = false;
      bot.profile.deaths++;
      state.playerKills++;
      if (isHead) state.playerHeadshots++;
      if (state.botDefusing === bot) state.botDefusing = null;

      playKillAudio(isHead, Boolean(wep.isSniper));
      if (wep.isSniper) state.camRoll = (Math.random() < 0.5 ? -1 : 1) * 0.028;
      addMoney(wep.killReward || 300);
      addKillFeed('你 (1v5)', state.playerSide, bot.name, bot.side, wep.name, isHead);

      dropWeaponOnGround(bot.weaponId, bot.root.position.x, bot.root.position.z);

      if (bot.hasC4 && !state.bombPlanted) {
        bot.hasC4 = false;
        state.bombDropped = true;
        const fy = getFloorY(bot.root.position.x, bot.root.position.z);
        state.bombPos.set(bot.root.position.x, fy, bot.root.position.z);
        worldC4Mesh.position.set(bot.root.position.x, fy, bot.root.position.z);
        worldC4Mesh.visible = true;
        c4LedMat.color.setHex(0xf59e0b);
        showToast('📦 敌方带包者阵亡，C4 已掉落地面！');
        const nextCarrier = bots.find((b) => b.alive && b.side === 'T');
        if (nextCarrier) {
          nextCarrier.path = findPath(nearestWaypoint(nextCarrier.root.position.x, nextCarrier.root.position.z), nearestWaypoint(state.bombPos.x, state.bombPos.z));
        }
      }

      const remaining = bots.filter((b) => b.alive).length;
      updateTopHud();
      if (remaining === 0) {
        if (state.playerSide === 'T') endRound('T', '全歼 5 名 CT 人机！', state.bombPlanted);
        else if (!state.bombPlanted) endRound('CT', '全歼 5 名 T 人机！', false);
        else showToast(`全歼敌人！快去 ${state.bombSite} 点长按 E 拆弹！`);
      }
    } else {
      playTone(340, 0.055, 0.2, 'triangle', 140);
    }
  }

  // ==================== AI 视线与决策（适配 1:1 Dust2 真实地形高程！） ====================
  const aiRay = new THREE.Raycaster();
  const aiVec = new THREE.Vector3();

  function hasLineOfSight(fromPos, toPos) {
    aiVec.subVectors(toPos, fromPos);
    const dist = aiVec.length();
    if (dist > 74) return false;
    aiVec.divideScalar(dist);
    aiRay.set(fromPos, aiVec);
    aiRay.far = dist - 0.35;
    return aiRay.intersectObjects(bulletEnvMeshes, false).length === 0;
  }

  function updateBots(dt) {
    const diff = DIFFICULTIES[state.difficulty] || DIFFICULTIES.normal;
    const playerEye = camera.position;

    for (const bot of bots) {
      if (!bot.alive) {
        bot.fallAngle = Math.min(Math.PI / 2, bot.fallAngle + 6.5 * dt);
        bot.bodyPivot.rotation.x = -bot.fallAngle;
        continue;
      }

      if (bot.hitFlash > 0) {
        bot.hitFlash -= dt;
        bot.mats[3].emissive.setHex(0xff4444);
        bot.mats[3].emissiveIntensity = Math.max(0, (bot.hitFlash / 0.14) * 0.6);
      } else bot.mats[3].emissiveIntensity = 0;

      // 实时贴合 Dust2 真实地面高程，并在装包 / 拆包时做出真实下蹲动作！
      const targetBotY = getFloorY(bot.root.position.x, bot.root.position.z);
      bot.root.position.y = THREE.MathUtils.lerp(bot.root.position.y, targetBotY, Math.min(1, 18 * dt));
      const botCrouching = bot.plantProgress > 0 || state.botDefusing === bot;
      bot.bodyPivot.position.y = THREE.MathUtils.lerp(bot.bodyPivot.position.y, botCrouching ? -0.46 : 0, Math.min(1, 14 * dt));
      bot.bodyPivot.rotation.x = THREE.MathUtils.lerp(bot.bodyPivot.rotation.x, botCrouching ? 0.26 : 0, Math.min(1, 14 * dt));

      if (state.phase !== 'live') continue;

      const botEye = new THREE.Vector3(bot.root.position.x, bot.root.position.y + 1.55, bot.root.position.z);
      const canSee = state.alive && hasLineOfSight(botEye, playerEye);
      bot.seenPlayer = canSee;

      if (canSee) {
        bot.spotTimer += dt;
        const dx = playerEye.x - bot.root.position.x;
        const dz = playerEye.z - bot.root.position.z;
        bot.root.rotation.y = Math.atan2(dx, dz);

        if (state.botDefusing === bot) { state.botDefusing = null; bot.defuseProgress = 0; }

        bot.strafeTimer -= dt;
        if (bot.strafeTimer <= 0) { bot.strafeDir *= -1; bot.strafeTimer = 0.65 + Math.random() * 0.9; }
        const sideX = Math.cos(bot.root.rotation.y) * bot.strafeDir;
        const sideZ = -Math.sin(bot.root.rotation.y) * bot.strafeDir;
        bot.root.position.x += sideX * (diff.moveSpeed * 0.42) * dt;
        bot.root.position.z += sideZ * (diff.moveSpeed * 0.42) * dt;
        resolveHorizontalCollision(bot.root.position, CONFIG.playerRadius, bot.root.position.y);

        bot.fireCooldown -= dt;
        if (bot.spotTimer >= diff.reaction && bot.fireCooldown <= 0) {
          const wep = CS_WEAPONS[bot.weaponId] || CS_WEAPONS.ak47;
          bot.fireCooldown = (wep.isSniper ? 1.45 : diff.fireInterval) * (0.85 + Math.random() * 0.4);
          const dist = botEye.distanceTo(playerEye);
          playGunSound(wep, Math.max(0.15, 1 - dist / 62));

          const dir = new THREE.Vector3().subVectors(playerEye, botEye).normalize();
          const err = diff.spread * (1 + dist * 0.015);
          dir.x += (Math.random() - 0.5) * err;
          dir.y += (Math.random() - 0.5) * err;
          dir.z += (Math.random() - 0.5) * err;
          dir.normalize();

          const aimEnd = botEye.clone().addScaledVector(dir, dist);
          spawnTracer(botEye.clone().add(new THREE.Vector3(0, -0.25, 0)), aimEnd, 0xf97316);

          const missDist = aimEnd.distanceTo(playerEye);
          if (missDist < 0.62) {
            const isHead = missDist < 0.16 && Math.random() < 0.36;
            damagePlayer(wep.dmg * diff.dmgScale, isHead, bot);
          }
        }
        continue;
      }

      bot.spotTimer = Math.max(0, bot.spotTimer - dt * 2);

      if (bot.side === 'T' && state.bombDropped && !state.bombPlanted) {
        const dC4 = Math.hypot(bot.root.position.x - state.bombPos.x, bot.root.position.z - state.bombPos.z);
        if (dC4 < 2.2) {
          bot.hasC4 = true; state.bombDropped = false; worldC4Mesh.visible = false;
          const siteWp = bot.targetSite === 'A' ? 'a_plant' : 'b_plant';
          bot.path = findPath(nearestWaypoint(bot.root.position.x, bot.root.position.z), siteWp);
        }
      }

      if (bot.side === 'CT' && state.bombPlanted) {
        const distToBomb = Math.hypot(bot.root.position.x - state.bombPos.x, bot.root.position.z - state.bombPos.z);
        if (distToBomb < 2.8 && (!state.botDefusing || state.botDefusing === bot)) {
          if (state.botDefusing !== bot) {
            state.botDefusing = bot; bot.defuseProgress = 0;
            playDefuseStartSound();
            showToast('⚠️ 听到拆弹声！CT 人机正在拆包！');
          }
          bot.defuseProgress += dt;
          if (bot.defuseProgress >= CONFIG.defuseSec) endRound('CT', 'CT 人机成功拆除 C4！', true);
          continue;
        }
      }

      if (bot.side === 'T' && bot.hasC4 && !state.bombPlanted) {
        const site = BOMBSITES[bot.targetSite];
        const inSite = bot.root.position.x >= site.minX && bot.root.position.x <= site.maxX &&
                       bot.root.position.z >= site.minZ && bot.root.position.z <= site.maxZ;
        if (inSite) {
          bot.plantProgress += dt;
          if (bot.plantProgress >= CONFIG.plantSec) {
            bot.hasC4 = false;
            plantC4At(bot.root.position, bot.targetSite, false);
          }
          continue;
        }
      }

      if (bot.path.length > 0) {
        const wp = wpMap[bot.path[0]];
        if (wp) {
          const dx = wp.x - bot.root.position.x;
          const dz = wp.z - bot.root.position.z;
          const d = Math.hypot(dx, dz);
          if (d < 1.8) bot.path.shift();
          else {
            bot.root.position.x += (dx / d) * diff.moveSpeed * dt;
            bot.root.position.z += (dz / d) * diff.moveSpeed * dt;
            bot.root.rotation.y = Math.atan2(dx, dz);
            resolveHorizontalCollision(bot.root.position, CONFIG.playerRadius, bot.root.position.y);
          }
        }
      } else if (bot.side === 'CT' && state.bombPlanted) {
        const dx = state.bombPos.x - bot.root.position.x;
        const dz = state.bombPos.z - bot.root.position.z;
        const d = Math.hypot(dx, dz);
        if (d > 1.2) {
          bot.root.position.x += (dx / d) * diff.moveSpeed * dt;
          bot.root.position.z += (dz / d) * diff.moveSpeed * dt;
          bot.root.rotation.y = Math.atan2(dx, dz);
          resolveHorizontalCollision(bot.root.position, CONFIG.playerRadius, bot.root.position.y);
        }
      } else {
        bot.root.rotation.y += Math.sin(performance.now() * 0.001 + bot.id) * 0.5 * dt;
      }
    }
  }

  // ==================== 左上角 1:1 CS2 Dust2 实时战术雷达 ====================
  function renderRadar() {
    const W = radarCanvas.width, H = radarCanvas.height;
    const toX = (x) => ((x + 50) / 100) * W;
    const toY = (z) => ((z + 50) / 100) * H;

    radarCtx.fillStyle = '#111824';
    radarCtx.fillRect(0, 0, W, H);

    // 可行走地面底层（砂石色）+ 高台区域（更亮色区分高低差）
    radarCtx.fillStyle = '#2a3342';
    radarCtx.fillRect(toX(-49), toY(-49), toX(49) - toX(-49), toY(49) - toY(-49));

    radarCtx.fillStyle = '#364357';
    for (const f of floorZones) {
      if (!f.elevated) continue;
      radarCtx.fillRect(toX(f.x1), toY(f.z1), toX(f.x2) - toX(f.x1), toY(f.z2) - toY(f.z1));
    }

    // 建筑墙体（深色剪影）
    radarCtx.fillStyle = '#0c1017';
    for (const b of wallColliders) {
      if (b.isCrate) continue;
      radarCtx.fillRect(toX(b.minX), toY(b.minZ), toX(b.maxX) - toX(b.minX), toY(b.maxZ) - toY(b.minZ));
    }

    // A / B 包点红区
    Object.entries(BOMBSITES).forEach(([k, s]) => {
      radarCtx.fillStyle = 'rgba(239, 68, 68, 0.28)';
      radarCtx.fillRect(toX(s.minX), toY(s.minZ), toX(s.maxX) - toX(s.minX), toY(s.maxZ) - toY(s.minZ));
      radarCtx.fillStyle = '#fca5a5';
      radarCtx.font = '900 12px sans-serif';
      radarCtx.textAlign = 'center';
      radarCtx.fillText(k, toX((s.minX + s.maxX) / 2), toY((s.minZ + s.maxZ) / 2) + 4);
    });

    if ((state.bombPlanted || state.bombDropped) && Math.floor(performance.now() / 260) % 2 === 0) {
      radarCtx.fillStyle = state.bombPlanted ? '#ff2222' : '#f59e0b';
      radarCtx.beginPath();
      radarCtx.arc(toX(state.bombPos.x), toY(state.bombPos.z), 4.8, 0, Math.PI * 2);
      radarCtx.fill();
    }

    for (const b of bots) {
      if (!b.alive || !b.seenPlayer) continue;
      radarCtx.fillStyle = '#ff4757';
      radarCtx.beginPath();
      radarCtx.arc(toX(b.root.position.x), toY(b.root.position.z), 3.6, 0, Math.PI * 2);
      radarCtx.fill();
    }

    const px = toX(camera.position.x);
    const py = toY(camera.position.z);
    const lookAngle = -state.yaw - Math.PI / 2;
    radarCtx.fillStyle = 'rgba(74, 222, 128, 0.24)';
    radarCtx.beginPath();
    radarCtx.moveTo(px, py);
    radarCtx.arc(px, py, 20, lookAngle - 0.45, lookAngle + 0.45);
    radarCtx.closePath();
    radarCtx.fill();

    radarCtx.fillStyle = '#4ade80';
    radarCtx.beginPath();
    radarCtx.arc(px, py, 3.6, 0, Math.PI * 2);
    radarCtx.fill();

    radarLoc.textContent = getCalloutName(camera.position.x, camera.position.z);
  }

  // ==================== 输入与事件 ====================
  function requestLock() {
    ensureAudio();
    if (document.fullscreenElement && navigator.keyboard && typeof navigator.keyboard.lock === 'function') {
      navigator.keyboard.lock(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ControlLeft']).catch(() => {});
    }
    try {
      const r = renderer.domElement.requestPointerLock();
      if (r && typeof r.catch === 'function') r.catch(() => {});
    } catch (_) {}
  }

  window.addEventListener('beforeunload', (e) => { if (state.locked) { e.preventDefault(); e.returnValue = ''; } });

  document.addEventListener('pointerlockchange', () => {
    state.locked = document.pointerLockElement === renderer.domElement;
    if (state.locked) {
      overlay.classList.add('hidden');
      buyMenu.classList.add('hidden');
      state.buyMenuOpen = false;
    } else {
      state.mouseDown = false; state.crouching = false; state.walking = false;
      state.planting = false; state.defusing = false;
      state.scoreboardOpen = false; scoreboard.classList.add('hidden');
      setScopeLevel(0);
      for (const k in state.keys) state.keys[k] = false;
      if (!state.buyMenuOpen) {
        btnPlay.textContent = '继续战局';
        overlay.classList.remove('hidden');
      }
    }
  });

  document.addEventListener('mousemove', (e) => {
    if (!state.locked) return;
    const fovScale = Math.tan(THREE.MathUtils.degToRad(state.currentFov * 0.5)) / Math.tan(THREE.MathUtils.degToRad(75 * 0.5));
    const scale = 0.0021 * state.sensitivity * fovScale;
    state.yaw -= e.movementX * scale;
    state.pitch = Math.max(-Math.PI / 2 + 0.06, Math.min(Math.PI / 2 - 0.06, state.pitch - e.movementY * scale));
  });

  function blockRightClick(e) {
    if (!state.locked) return;
    if (e.type === 'contextmenu' || e.button === 2 || (e.buttons & 2)) { e.preventDefault(); e.stopPropagation(); }
  }
  window.addEventListener('contextmenu', blockRightClick, true);
  window.addEventListener('auxclick', blockRightClick, true);
  window.addEventListener('pointerdown', blockRightClick, true);
  window.addEventListener('pointerup', blockRightClick, true);

  window.addEventListener('mousedown', (e) => {
    if (!state.locked) return;
    if (e.button === 0) {
      state.mouseDown = true;
      firePlayerWeapon(false);
    } else if (e.button === 2) {
      e.preventDefault(); e.stopPropagation();
      const w = getActiveWeapon();
      if (w.isSniper && state.equipTimer <= 0 && state.boltAnimTimer <= 0) setScopeLevel((state.scopeLevel + 1) % 3);
      else if (w.isMelee) firePlayerWeapon(true);
    }
  }, true);

  window.addEventListener('mouseup', (e) => {
    if (e.button === 0) state.mouseDown = false;
    if (state.locked && e.button === 2) { e.preventDefault(); e.stopPropagation(); }
  }, true);

  window.addEventListener('wheel', (e) => {
    if (!state.locked) return;
    const avail = [1, 2, 3, 4].filter((s) => Boolean(state.slots[s]));
    const idx = avail.indexOf(state.activeSlot);
    const next = avail[(idx + (e.deltaY > 0 ? 1 : -1) + avail.length) % avail.length];
    if (next) switchSlot(next);
  }, { passive: true });

  function tryPickupNearbyWeapon() {
    if (!state.alive || state.phase !== 'live') return false;
    let bestIdx = -1, bestD = 2.6;
    for (let i = 0; i < droppedWeapons.length; i++) {
      const d = Math.hypot(camera.position.x - droppedWeapons[i].x, camera.position.z - droppedWeapons[i].z);
      if (d < bestD) { bestD = d; bestIdx = i; }
    }
    if (bestIdx === -1) return false;
    const item = droppedWeapons.splice(bestIdx, 1)[0];
    scene.remove(item.mesh);
    giveWeapon(item.weaponId, true);
    playTone(960, 0.07, 0.16);
    showToast(`拾取了 ${CS_WEAPONS[item.weaponId].name}`);
    return true;
  }

  window.addEventListener('keydown', (e) => {
    const code = e.code;
    if (code === 'KeyB' && (state.locked || state.buyMenuOpen)) { e.preventDefault(); toggleBuyMenu(); return; }
    if (code === 'Tab' && state.locked) {
      e.preventDefault(); state.scoreboardOpen = true; renderScoreboard(); scoreboard.classList.remove('hidden'); return;
    }
    if (state.locked && (e.ctrlKey || code === 'ControlLeft' || code === 'ControlRight')) {
      if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyR'].includes(code)) e.preventDefault();
    }
    state.keys[code] = true;
    if (!state.locked) return;

    if (code === 'KeyN' && state.phase === 'freeze') state.phaseTimer = 0.05;
    if (code === 'Space' && state.grounded && state.phase === 'live' && !state.planting && !state.defusing) {
      state.velY = CONFIG.jumpVel; state.grounded = false;
    }
    if (code === 'KeyE' && !e.repeat) {
      const site = getPlayerSite();
      const nearPlanted = state.bombPlanted && Math.hypot(camera.position.x - state.bombPos.x, camera.position.z - state.bombPos.z) < 3.0;
      if (!(state.playerSide === 'T' && state.hasC4 && !state.bombPlanted && site) && !(state.playerSide === 'CT' && nearPlanted)) {
        tryPickupNearbyWeapon();
      }
    }
    if (code === 'Digit1') switchSlot(1);
    if (code === 'Digit2') switchSlot(2);
    if (code === 'Digit3') switchSlot(3);
    if (code === 'Digit4') switchSlot(4);
    if (code === 'KeyQ') switchSlot(state.prevSlot);
    if (code === 'KeyR' && !e.ctrlKey) startReload();
    if ((code === 'KeyF' || code === 'KeyY') && getActiveWeapon().isMelee) {
      state.knifeInspecting = !state.knifeInspecting;
      state.knifeInspectTime = 0; state.knifeInspectPhase = 0;
      if (state.knifeInspecting) playMetalClick(2750, 0.17, true);
    }
    if (code === 'BracketLeft' || code === 'Minus') applySensitivity(state.sensitivity - 0.05, true);
    if (code === 'BracketRight' || code === 'Equal') applySensitivity(state.sensitivity + 0.05, true);
  });

  window.addEventListener('keyup', (e) => {
    state.keys[e.code] = false;
    if (e.code === 'Tab') { state.scoreboardOpen = false; scoreboard.classList.add('hidden'); }
  });

  btnPlay.addEventListener('click', requestLock);
  btnCloseBuy.addEventListener('click', () => toggleBuyMenu(false));
  btnRestartMatch.addEventListener('click', () => { startRound(true); requestLock(); });

  optSide.addEventListener('click', (e) => {
    const b = e.target.closest('.seg-btn');
    if (!b || b.dataset.side === state.playerSide) return;
    state.playerSide = b.dataset.side;
    optSide.querySelectorAll('.seg-btn').forEach((x) => x.classList.toggle('active', x === b));
    startRound(true);
  });

  optDiff.addEventListener('click', (e) => {
    const b = e.target.closest('.seg-btn');
    if (!b) return;
    state.difficulty = b.dataset.diff;
    optDiff.querySelectorAll('.seg-btn').forEach((x) => x.classList.toggle('active', x === b));
  });

  optSens.addEventListener('input', () => applySensitivity(parseFloat(optSens.value), false));
  optSensNum.addEventListener('change', () => { const v = parseFloat(optSensNum.value); if (!Number.isNaN(v)) applySensitivity(v, false); });
  optSound.addEventListener('change', () => { state.soundEnabled = optSound.checked; });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // ==================== 初始化与主循环 ====================
  startRound(true);

  let prevTime = performance.now();
  const fwd = new THREE.Vector3();
  const rgt = new THREE.Vector3();
  const wish = new THREE.Vector3();

  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min((now - prevTime) / 1000, 0.05);
    prevTime = now;

    // 1. 回合计时（观战拆弹期间即使松开锁定也持续推进！）
    if (state.locked || state.buyMenuOpen || state.spectatingBomb) {
      if (state.phase === 'freeze') {
        state.phaseTimer -= dt;
        if (state.phaseTimer <= 0) {
          state.phase = 'live'; state.phaseTimer = CONFIG.roundSec;
          playTone(1046.5, 0.16, 0.22);
        }
        updateTopHud(); updateVitalsHud();
      } else if (state.phase === 'live') {
        state.buyElapsed += dt;
        if (state.bombPlanted) {
          state.bombTimer -= dt;
          state.bombBeepTimer -= dt;
          const interval = Math.max(0.14, 0.15 + (state.bombTimer / CONFIG.c4TimerSec) * 0.85);
          if (state.bombBeepTimer <= 0) {
            state.bombBeepTimer = interval;
            playC4Beep(state.bombTimer < 10);
            c4LedMat.color.setHex(0xff2222);
            c4Light.intensity = 3.2;
          } else c4Light.intensity = Math.max(0, c4Light.intensity - dt * 16);
          if (state.bombTimer <= 0) {
            playC4Explosion(); worldC4Mesh.visible = false;
            endRound('T', 'C4 炸弹成功引爆！', true);
          }
        } else {
          state.phaseTimer -= dt;
          if (state.phaseTimer <= 0) endRound('CT', '回合时间耗尽，CT 防守成功！', false);
        }
        updateTopHud(); updateVitalsHud();
      } else if (state.phase === 'round_end') {
        state.phaseTimer -= dt;
        if (state.phaseTimer <= 0) {
          const matchOver = state.scoreT >= CONFIG.winRounds || state.scoreCT >= CONFIG.winRounds;
          startRound(matchOver);
        }
        updateTopHud();
      }
    }

    // 2. 自动开火、换弹、装包/拆包/捡枪
    const activeWep = getActiveWeapon();
    if (state.locked && state.alive) {
      if (state.mouseDown && activeWep.auto) firePlayerWeapon(false);

      if (state.reloading) {
        state.reloadTimer -= dt;
        progressWrap.classList.add('show');
        progressTitle.textContent = `正在换弹 ${activeWep.name}…`;
        progressFill.style.width = `${Math.min(100, ((state.reloadTotal - state.reloadTimer) / state.reloadTotal) * 100)}%`;
        if (state.reloadTimer <= 0) {
          state.reloading = false;
          const a = state.ammo[activeWep.id];
          if (a) { const take = Math.min(activeWep.mag - a.mag, a.res); a.mag += take; a.res -= take; }
          playMetalClick(1950, 0.16);
          updateWeaponHud();
        }
      }

      const holdingE = Boolean(state.keys['KeyE']) || (activeWep.isC4 && state.mouseDown);
      const siteHere = getPlayerSite();
      let promptText = '';
      let showProg = state.reloading;

      if (state.phase === 'live' && state.playerSide === 'T' && state.hasC4 && !state.bombPlanted && siteHere) {
        promptText = `你在 ${siteHere} 包点 — 长按 [E] 蹲下安装 C4 (${CONFIG.plantSec}s)`;
        if (holdingE) {
          state.planting = true;
          state.crouching = true; // 严格还原 CS2：T 下包时自动蹲下！
          state.plantProgress += dt;
          const beepStep = Math.floor((state.plantProgress / CONFIG.plantSec) * 7);
          if (beepStep > state.plantBeepStep) {
            state.plantBeepStep = beepStep;
            playTone(2150 + beepStep * 90, 0.05, 0.16, 'square');
          }
          showProg = true;
          progressTitle.textContent = `正在 ${siteHere} 点输入 C4 密码 (7355608)…`;
          progressFill.style.width = `${Math.min(100, (state.plantProgress / CONFIG.plantSec) * 100)}%`;
          if (state.plantProgress >= CONFIG.plantSec) {
            state.planting = false; state.plantProgress = 0; state.plantBeepStep = 0;
            plantC4At(camera.position, siteHere, true);
          }
        } else { state.planting = false; state.plantProgress = 0; state.plantBeepStep = 0; }
      } else if (state.phase === 'live' && state.playerSide === 'CT' && state.bombPlanted) {
        const dBomb = Math.hypot(camera.position.x - state.bombPos.x, camera.position.z - state.bombPos.z);
        if (dBomb < 3.0) {
          const totalDef = state.defuseKit ? CONFIG.defuseKitSec : CONFIG.defuseSec;
          promptText = `长按 [E] 拆除 C4 (${totalDef}s${state.defuseKit ? ' · 拆弹器' : ''})`;
          if (holdingE) {
            if (!state.defusing) playDefuseStartSound();
            state.defusing = true; state.defuseProgress += dt;
            showProg = true;
            progressTitle.textContent = state.defuseKit ? '使用拆弹器拆弹中…' : '正在拆除 C4…';
            progressFill.style.width = `${Math.min(100, (state.defuseProgress / totalDef) * 100)}%`;
            if (state.defuseProgress >= totalDef) {
              state.defusing = false; state.defuseProgress = 0;
              addMoney(300);
              endRound('CT', '成功拆除 C4 炸弹！', true);
            }
          } else { state.defusing = false; state.defuseProgress = 0; }
        } else { state.defusing = false; state.defuseProgress = 0; }
      } else {
        state.planting = false; state.defusing = false;
        for (const d of droppedWeapons) {
          if (Math.hypot(camera.position.x - d.x, camera.position.z - d.z) < 2.6) {
            promptText = `按 [E] 拾取地面武器：${CS_WEAPONS[d.weaponId].name}`;
            break;
          }
        }
      }

      actionPrompt.textContent = promptText;
      actionPrompt.classList.toggle('show', Boolean(promptText) && !state.planting && !state.defusing);
      progressWrap.classList.toggle('show', showProg);
    }

    // 3. 玩家移动 + 1:1 Dust2 高低差坡道贴合 + 跳跃重力
    if (state.locked && state.alive && state.phase !== 'freeze' && !state.planting && !state.defusing) {
      state.crouching = Boolean(state.keys['ControlLeft'] || state.keys['ControlRight'] || state.keys['KeyC']);
      state.walking = Boolean(state.keys['ShiftLeft'] || state.keys['ShiftRight']);
      let maxSpd = activeWep.speed || 4.5;
      if (state.crouching) maxSpd *= 0.44;
      else if (state.walking) maxSpd *= 0.54;
      if (state.scopeLevel > 0) maxSpd *= 0.62;

      wish.set(0, 0, 0);
      fwd.set(-Math.sin(state.yaw), 0, -Math.cos(state.yaw));
      rgt.set(Math.cos(state.yaw), 0, -Math.sin(state.yaw));
      if (state.keys['KeyW']) wish.add(fwd);
      if (state.keys['KeyS']) wish.sub(fwd);
      if (state.keys['KeyD']) wish.add(rgt);
      if (state.keys['KeyA']) wish.sub(rgt);

      if (wish.lengthSq() > 0) {
        wish.normalize().multiplyScalar(maxSpd);
        state.velocity.lerp(wish, Math.min(1, (state.grounded ? 24 : 5) * dt));
      } else if (state.grounded) {
        state.velocity.lerp(new THREE.Vector3(0, 0, 0), Math.min(1, 26 * dt));
        if (state.velocity.lengthSq() < 0.002) state.velocity.set(0, 0, 0);
      }

      const prevX = camera.position.x, prevZ = camera.position.z;
      camera.position.x += state.velocity.x * dt;
      camera.position.z += state.velocity.z * dt;
      resolveHorizontalCollision(camera.position, CONFIG.playerRadius, state.playerFeetY);

      // 防止玩家从低地直接穿台阶爬上 1.3m+ 的高墙（如从 CT 家穿墙上 A 点高台；需走斜坡或跳）
      const nextFloorY = getFloorY(camera.position.x, camera.position.z);
      if (nextFloorY > state.playerFeetY + 0.95) {
        camera.position.x = prevX;
        camera.position.z = prevZ;
      }

      const groundY = getFloorY(camera.position.x, camera.position.z);
      if (state.grounded) {
        if (state.playerFeetY > groundY + 0.45) {
          // 从高台（如 A 点向 CT 家）跳下/掉落
          state.grounded = false;
          state.velY = 0;
        } else {
          state.playerFeetY = THREE.MathUtils.lerp(state.playerFeetY, groundY, Math.min(1, 22 * dt));
        }
      } else {
        state.velY -= CONFIG.gravity * dt;
        state.playerFeetY += state.velY * dt;
        if (state.playerFeetY <= groundY) {
          state.playerFeetY = groundY;
          state.velY = 0;
          state.grounded = true;
          playFootstepSound();
        }
      }
    } else {
      state.velocity.set(0, 0, 0);
      // 下包期间保持蹲下姿态，非下包且未按蹲键时自动恢复站立
      if (!state.planting) {
        state.crouching = Boolean(state.keys['ControlLeft'] || state.keys['ControlRight'] || state.keys['KeyC']);
      }
    }

    // 阵亡后观战镜头（当 T 已下包但阵亡时，视角自动围绕 C4 观战 CT 拆弹或等待爆炸！）
    if (state.spectatingBomb && state.bombPlanted) {
      state.spectateAngle += dt * 0.45;
      const camX = state.bombPos.x + Math.cos(state.spectateAngle) * 6.2;
      const camZ = state.bombPos.z + Math.sin(state.spectateAngle) * 6.2;
      camera.position.set(camX, state.bombPos.y + 3.8, camZ);
      camera.lookAt(state.bombPos.x, state.bombPos.y + 0.6, state.bombPos.z);

      // 观战时显示 CT 拆弹进度条与状态提示
      if (state.botDefusing && state.botDefusing.alive) {
        progressWrap.classList.add('show');
        progressTitle.textContent = `⚠️ ${state.botDefusing.name} 正在拆除 C4…`;
        progressFill.style.width = `${Math.min(100, (state.botDefusing.defuseProgress / CONFIG.defuseSec) * 100)}%`;
        actionPrompt.textContent = '观战视角 · CT 正在拆弹！祈祷 C4 先爆炸！';
      } else {
        progressWrap.classList.remove('show');
        actionPrompt.textContent = `观战视角 · 你已阵亡 — 等待 CT 拆弹或 C4 引爆 (${Math.max(0, state.bombTimer).toFixed(1)}s)`;
      }
      actionPrompt.classList.add('show');
    } else {
      state.eyeHeight = THREE.MathUtils.lerp(state.eyeHeight, state.crouching ? CONFIG.crouchEye : CONFIG.standEye, Math.min(1, 16 * dt));
      camera.position.y = state.eyeHeight + state.playerFeetY;
    }

    const spd = Math.hypot(state.velocity.x, state.velocity.z);
    if (state.locked && state.grounded && spd > 2.9 && !state.walking && !state.crouching) {
      state.footstepTimer -= dt;
      if (state.footstepTimer <= 0) {
        state.footstepTimer = 0.36;
        playFootstepSound();
        alertBotsBySound(camera.position, 18);
      }
    } else state.footstepTimer = 0.1;

    // 4. FOV、后坐力、受击红屏
    const targetFov = state.scopeLevel === 2 ? 15 : (state.scopeLevel === 1 ? 30 : 75);
    if (Math.abs(state.currentFov - targetFov) > 0.05) {
      state.currentFov = THREE.MathUtils.lerp(state.currentFov, targetFov, Math.min(1, 22 * dt));
      camera.fov = state.currentFov; camera.updateProjectionMatrix();
    }

    state.sprayHeat = Math.max(0, state.sprayHeat - dt * 1.9);
    if (state.sprayHeat <= 0.01) state.sprayCount = 0;
    state.recoilPitch = THREE.MathUtils.lerp(state.recoilPitch, 0, Math.min(1, 14 * dt));
    state.recoilYaw = THREE.MathUtils.lerp(state.recoilYaw, 0, Math.min(1, 14 * dt));
    state.camRoll = THREE.MathUtils.lerp(state.camRoll, 0, Math.min(1, 13 * dt));

    if (!state.spectatingBomb) {
      camera.rotation.y = state.yaw + state.recoilYaw;
      camera.rotation.x = THREE.MathUtils.clamp(state.pitch + state.recoilPitch, -Math.PI / 2 + 0.04, Math.PI / 2 - 0.04);
      camera.rotation.z = state.camRoll;
    }

    if (state.dmgFlash > 0) {
      state.dmgFlash = Math.max(0, state.dmgFlash - dt);
      dmgVignette.style.opacity = String(Math.min(1, state.dmgFlash * 3.2));
    } else dmgVignette.style.opacity = '0';

    // 5. 动态准星 & 武器动画
    const spreadRad = getCurrentSpreadRad();
    elCrosshair.style.setProperty('--gap', `${Math.min(34, (state.crouching ? 3.5 : 4.5) + spreadRad * 230).toFixed(1)}px`);
    scopeDot.classList.toggle('inaccurate', spd > CONFIG.deadzoneSpeed || !state.grounded);

    if (state.equipTimer > 0) state.equipTimer = Math.max(0, state.equipTimer - dt);
    if (spd > 0.25 && state.locked && state.grounded) state.walkBobTime += dt * 10;
    const bobS = Math.min(1, spd / 5) * (state.crouching ? 0.45 : 1);
    state.gunKickZ = THREE.MathUtils.lerp(state.gunKickZ, 0, Math.min(1, 15 * dt));
    state.gunKickRotX = THREE.MathUtils.lerp(state.gunKickRotX, 0, Math.min(1, 15 * dt));
    const eqDrop = (state.equipTimer / 0.28) * 0.16 + (state.reloading ? 0.12 : 0);

    gunPivot.position.set(
      gunRestPos.x + Math.cos(state.walkBobTime) * 0.007 * bobS,
      gunRestPos.y - Math.abs(Math.sin(state.walkBobTime)) * 0.009 * bobS - eqDrop,
      gunRestPos.z + state.gunKickZ
    );
    gunPivot.rotation.set(state.gunKickRotX - eqDrop * 1.4, 0, 0);

    if (state.boltAnimTimer > 0) {
      state.boltAnimTimer = Math.max(0, state.boltAnimTimer - dt);
      const p = 1 - state.boltAnimTimer / 0.9;
      if (p > 0.3 && p < 0.85) {
        const pull = Math.sin(((p - 0.3) / 0.55) * Math.PI);
        awpBolt.position.z = 0.12 + pull * 0.09;
        gunPivot.rotation.z = pull * 0.15;
      } else awpBolt.position.z = 0.12;
    }

    if (activeWep.isMelee) {
      if (state.knifeFlipTimer > 0) {
        state.knifeFlipTimer = Math.max(0, state.knifeFlipTimer - dt);
        const t = 1 - state.knifeFlipTimer / 0.50;
        const openA = Math.sin(t * Math.PI);
        bfSpinRoot.rotation.set(openA * 1.0, t * Math.PI * 2, openA * 0.7);
        bfSafeHandle.rotation.y = openA * 2.6;
        bfBiteHandle.rotation.y = -openA * 2.5;
      } else if (state.knifeSwingTimer > 0) {
        const tot = state.knifeSwingHeavy ? 0.35 : 0.24;
        state.knifeSwingTimer = Math.max(0, state.knifeSwingTimer - dt);
        const arc = Math.sin((1 - state.knifeSwingTimer / tot) * Math.PI);
        const dir = state.knifeComboAlt ? 1 : -1;
        bfSpinRoot.position.set(-arc * 0.16 * dir, -arc * 0.03, -arc * (state.knifeSwingHeavy ? 0.28 : 0.14));
        bfSpinRoot.rotation.set(arc * 0.35, arc * 1.3 * dir, arc * 0.9 * dir);
      } else if (state.knifeInspecting) {
        state.knifeInspectTime += dt;
        const t = state.knifeInspectTime;
        const beat = Math.floor(t / 0.32);
        if (beat > state.knifeInspectPhase) {
          state.knifeInspectPhase = beat;
          playMetalClick(beat % 3 === 0 ? 3150 : 2300, 0.12, beat % 3 === 0);
        }
        bfSpinRoot.rotation.set(Math.sin(t * 4.8) * 0.7, t * 8.2, Math.cos(t * 4.8) * 0.9);
        bfSafeHandle.rotation.y = Math.sin(t * 9.5) * 2.4;
        bfBiteHandle.rotation.y = -Math.sin(t * 9.5) * 2.4;
      } else {
        bfSpinRoot.position.lerp(new THREE.Vector3(0, 0, 0), Math.min(1, 15 * dt));
        bfSpinRoot.rotation.set(
          THREE.MathUtils.lerp(bfSpinRoot.rotation.x, 0.12, Math.min(1, 14 * dt)),
          THREE.MathUtils.lerp(bfSpinRoot.rotation.y, -0.32, Math.min(1, 14 * dt)),
          THREE.MathUtils.lerp(bfSpinRoot.rotation.z, 0.18, Math.min(1, 14 * dt))
        );
        bfSafeHandle.rotation.y = THREE.MathUtils.lerp(bfSafeHandle.rotation.y, 0, Math.min(1, 15 * dt));
        bfBiteHandle.rotation.y = THREE.MathUtils.lerp(bfBiteHandle.rotation.y, 0, Math.min(1, 15 * dt));
      }
    }

    if (state.muzzleFlashTimer > 0) {
      state.muzzleFlashTimer -= dt;
      if (state.muzzleFlashTimer <= 0) { muzzleFlash.visible = false; muzzleLight.intensity = 0; }
    }

    for (const d of droppedWeapons) d.mesh.rotation.y += dt * 1.6;

    // 6. AI 人机、示踪线、粒子、雷达
    if (state.locked || state.spectatingBomb) updateBots(dt);
    if (state.scoreboardOpen) renderScoreboard();

    for (let i = tracers.length - 1; i >= 0; i--) {
      const tr = tracers[i];
      tr.life -= dt;
      if (tr.life <= 0) {
        scene.remove(tr.line); tr.line.geometry.dispose(); tr.line.material.dispose(); tracers.splice(i, 1);
      } else tr.line.material.opacity = (tr.life / tr.maxLife) * 0.85;
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        scene.remove(p.mesh); p.mesh.material.dispose(); particles.splice(i, 1);
      } else {
        p.vel.y -= 13.5 * dt;
        p.mesh.position.addScaledVector(p.vel, dt);
        p.mesh.material.opacity = Math.max(0, p.life / p.maxLife);
      }
    }

    renderRadar();
    renderer.render(scene, camera);
  }

  requestAnimationFrame(animate);
})();
