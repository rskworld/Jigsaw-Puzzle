/*
For professional support, custom implementations, or enterprise solutions, please contact us:

Email: help@rskworld.in
Phone/WhatsApp: +91 9330539277
Website: rskworld.in
Business Inquiries: help@rskworld.in
*/

(() => {
  'use strict';

  const contactBanner = `For professional support, custom implementations, or enterprise solutions, contact: help@rskworld.in | WhatsApp: +91 9330539277 | rskworld.in`;
  console.log(contactBanner);

  const state = {
    rows: 4,
    cols: 4,
    allowRotation: false,
    imageURL: '',
    pieces: [],
    boardRect: null,
    startedAt: 0,
    elapsedMs: 0,
    timerInterval: null,
    moves: 0,
    score: 0,
    paused: false,
    solvedCount: 0,
    totalPieces: 0,
    soundEnabled: true,
    theme: 'dark',
    hasSaved: false,
  };

  const els = {
    board: document.getElementById('board'),
    boardContainer: document.getElementById('boardContainer'),
    preview: document.getElementById('previewOverlay'),
    grid: document.getElementById('gridOverlay'),
    imageInput: document.getElementById('imageInput'),
    difficulty: document.getElementById('difficulty'),
    rotationToggle: document.getElementById('rotationToggle'),
    newGameBtn: document.getElementById('newGameBtn'),
    shuffleBtn: document.getElementById('shuffleBtn'),
    pauseBtn: document.getElementById('pauseBtn'),
    hintBtn: document.getElementById('hintBtn'),
    previewBtn: document.getElementById('previewBtn'),
    resetBtn: document.getElementById('resetBtn'),
    galleryBtn: document.getElementById('galleryBtn'),
    resumeBtn: document.getElementById('resumeBtn'),
    helpBtn: document.getElementById('helpBtn'),
    soundToggle: document.getElementById('soundToggle'),
    gridToggle: document.getElementById('gridToggle'),
    themeSelect: document.getElementById('themeSelect'),
    timeDisplay: document.getElementById('timeDisplay'),
    movesDisplay: document.getElementById('movesDisplay'),
    scoreDisplay: document.getElementById('scoreDisplay'),
    bestDisplay: document.getElementById('bestDisplay'),
    solvedDisplay: document.getElementById('solvedDisplay'),
    pauseOverlay: document.getElementById('pauseOverlay'),
    resumeBtnOverlay: document.getElementById('resumeBtnOverlay'),
    winModal: document.getElementById('winModal'),
    winClose: document.getElementById('winClose'),
    winTime: document.getElementById('winTime'),
    winMoves: document.getElementById('winMoves'),
    winScore: document.getElementById('winScore'),
    winNewGame: document.getElementById('winNewGame'),
    winShare: document.getElementById('winShare'),
    galleryModal: document.getElementById('galleryModal'),
    galleryGrid: document.getElementById('galleryGrid'),
    galleryClose: document.getElementById('galleryClose'),
    helpModal: document.getElementById('helpModal'),
    helpClose: document.getElementById('helpClose'),
    adTop: document.getElementById('adTop'),
    adInline: document.getElementById('adInline'),
    adFooter: document.getElementById('adFooter'),
    confettiCanvas: document.getElementById('confettiCanvas'),
  };

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function fmtTime(ms) {
    const sec = Math.floor(ms / 1000);
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function getBestKey() {
    return `jp-best-${state.rows}x${state.cols}${state.allowRotation ? '-rot' : ''}`;
  }

  function readBest() {
    const key = getBestKey();
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    try { return JSON.parse(raw); } catch { return null; }
  }

  function writeBest(ms) {
    const key = getBestKey();
    localStorage.setItem(key, JSON.stringify({ ms }));
  }

  function updateBestUI() {
    const best = readBest();
    els.bestDisplay.textContent = best ? fmtTime(best.ms) : '—';
  }

  function updateSolvedUI() {
    els.solvedDisplay.textContent = `${state.solvedCount}/${state.totalPieces}`;
  }

  function setPreview(url) {
    els.preview.style.backgroundImage = `url('${url}')`;
  }

  function showPreview(show) {
    els.preview.classList.toggle('visible', !!show);
  }

  function showGrid(show) {
    els.grid.classList.toggle('visible', !!show);
  }

  function updateTimerUI() {
    const now = performance.now();
    const elapsed = state.startedAt ? (state.elapsedMs + (now - state.startedAt)) : state.elapsedMs;
    els.timeDisplay.textContent = fmtTime(elapsed);
  }

  function startTimer() {
    if (state.timerInterval) clearInterval(state.timerInterval);
    state.startedAt = performance.now();
    state.timerInterval = setInterval(updateTimerUI, 250);
  }

  function pauseTimer() {
    if (!state.startedAt) return;
    state.elapsedMs += performance.now() - state.startedAt;
    state.startedAt = 0;
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }

  function resetTimer() {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
    state.startedAt = 0;
    state.elapsedMs = 0;
    updateTimerUI();
  }

  function updateMoves(n) {
    state.moves = n;
    els.movesDisplay.textContent = String(n);
  }

  function updateScore() {
    const piecesPlacedRatio = state.totalPieces === 0 ? 0 : state.solvedCount / state.totalPieces;
    const timePenalty = Math.floor((state.elapsedMs + (state.startedAt ? performance.now() - state.startedAt : 0)) / 1000);
    const movePenalty = Math.max(0, state.moves - state.totalPieces);
    const base = Math.floor(piecesPlacedRatio * 1000);
    const score = clamp(base - timePenalty - movePenalty, 0, 1000);
    state.score = score;
    els.scoreDisplay.textContent = String(score);
  }

  function clearBoard() {
    state.pieces = [];
    els.board.innerHTML = '';
    state.solvedCount = 0;
    updateSolvedUI();
  }

  function computeBoardRect() {
    state.boardRect = els.board.getBoundingClientRect();
  }

  function pickDefaultImage() {
    const defaults = [
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1200&auto=format&fit=crop'
    ];
    return pick(defaults);
  }

  function sizePieces() {
    const rect = els.board.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    const pieceW = w / state.cols;
    const pieceH = h / state.rows;
    // Align grid lines to piece boundaries
    els.grid.style.backgroundSize = `${pieceW}px ${pieceH}px`;
    for (const p of state.pieces) {
      p.el.style.width = `${pieceW}px`;
      p.el.style.height = `${pieceH}px`;
      p.el.style.backgroundSize = `${w}px ${h}px`;
      p.el.style.backgroundPosition = `-${p.col * pieceW}px -${p.row * pieceH}px`;
      if (p.locked) {
        p.el.style.left = `${p.col * pieceW}px`;
        p.el.style.top = `${p.row * pieceH}px`;
      }
    }
  }

  function createPiece(row, col, url) {
    const el = document.createElement('div');
    el.className = 'piece';
    el.style.backgroundImage = `url('${url}')`;
    el.setAttribute('role', 'img');

    const piece = {
      row,
      col,
      el,
      x: 0,
      y: 0,
      locked: false,
      rotation: 0,
    };

    els.board.appendChild(el);
    state.pieces.push(piece);
  }

  function buildPieces(url) {
    clearBoard();
    for (let r = 0; r < state.rows; r++) {
      for (let c = 0; c < state.cols; c++) {
        createPiece(r, c, url);
      }
    }
    state.totalPieces = state.pieces.length;
    sizePieces();
    randomizePieces();
    updateSolvedUI();
  }

  function randomizePieces() {
    computeBoardRect();
    const rect = state.boardRect;
    const pieceW = rect.width / state.cols;
    const pieceH = rect.height / state.rows;

    const margin = 6;
    for (const p of state.pieces) {
      const x = rand(0, rect.width - pieceW);
      const y = rand(0, rect.height - pieceH);
      p.x = x; p.y = y;
      p.el.style.left = `${x}px`;
      p.el.style.top = `${y}px`;
      p.el.style.transform = 'translate(0,0) rotate(0deg)';
      p.locked = false;

      if (state.allowRotation) {
        p.rotation = [0, 90, 180, 270][Math.floor(Math.random() * 4)];
        p.el.style.transform = `rotate(${p.rotation}deg)`;
      }

      attachDrag(p);
    }
  }

  function getSnapPosition(p) {
    const rect = els.board.getBoundingClientRect();
    const pieceW = rect.width / state.cols;
    const pieceH = rect.height / state.rows;
    return {
      x: p.col * pieceW,
      y: p.row * pieceH,
      pieceW,
      pieceH
    };
  }

  function checkSolved(p) {
    const { x, y, pieceW, pieceH } = getSnapPosition(p);
    const dx = Math.abs(parseFloat(p.el.style.left) - x);
    const dy = Math.abs(parseFloat(p.el.style.top) - y);
    const within = dx < Math.max(12, pieceW * 0.08) && dy < Math.max(12, pieceH * 0.08);
    const rotationOk = !state.allowRotation || (p.rotation % 360 === 0);
    if (within && rotationOk) {
      p.el.style.left = `${x}px`;
      p.el.style.top = `${y}px`;
      if (state.allowRotation && (p.rotation % 360 !== 0)) {
        p.rotation = 0;
        p.el.style.transform = `rotate(0deg)`;
      }
      p.locked = true;
      p.el.classList.add('locked');
      state.solvedCount = state.pieces.filter(pp => pp.locked).length;
      updateSolvedUI();
      updateScore();
      playPlace();
      saveStateThrottled();
      if (state.solvedCount === state.totalPieces) onWin();
      return true;
    }
    return false;
  }

  function onWin() {
    pauseTimer();
    updateTimerUI();
    updateScore();
    const completedMs = state.elapsedMs;
    const best = readBest();
    if (!best || completedMs < best.ms) {
      writeBest(completedMs);
      updateBestUI();
    }
    els.winTime.textContent = fmtTime(completedMs);
    els.winMoves.textContent = String(state.moves);
    els.winScore.textContent = String(state.score);
    showModal(els.winModal, true);
    playWin();
    launchConfetti();
  }

  function pointerXY(e) {
    if (e.touches && e.touches[0]) return { x: e.touches[0].clientX, y: e.touches[0].clientY };
    return { x: e.clientX, y: e.clientY };
  }

  function attachDrag(p) {
    const el = p.el;
    let dragging = false;
    let offsetX = 0, offsetY = 0;

    function onDown(e) {
      if (p.locked || state.paused) return;
      dragging = true;
      const pt = pointerXY(e);
      const rect = el.getBoundingClientRect();
      offsetX = pt.x - rect.left;
      offsetY = pt.y - rect.top;
      el.style.zIndex = String(1000 + Date.now() % 1000);
      e.preventDefault();
    }

    function onMove(e) {
      if (!dragging) return;
      const pt = pointerXY(e);
      const br = els.board.getBoundingClientRect();
      const pieceW = br.width / state.cols;
      const pieceH = br.height / state.rows;
      let nx = clamp(pt.x - br.left - offsetX, 0, br.width - pieceW);
      let ny = clamp(pt.y - br.top - offsetY, 0, br.height - pieceH);
      el.style.left = `${nx}px`;
      el.style.top = `${ny}px`;
    }

    function onUp() {
      if (!dragging) return;
      dragging = false;
      updateMoves(state.moves + 1);
      if (!checkSolved(p)) { updateScore(); saveStateThrottled(); }
    }

    function onWheel(e) {
      if (!state.allowRotation || p.locked || state.paused) return;
      e.preventDefault();
      p.rotation = (p.rotation + (e.deltaY > 0 ? 90 : -90)) % 360;
      el.style.transform = `rotate(${p.rotation}deg)`;
      checkSolved(p);
    }

    function onDblClick() {
      if (!state.allowRotation || p.locked || state.paused) return;
      p.rotation = (p.rotation + 90) % 360;
      el.style.transform = `rotate(${p.rotation}deg)`;
      checkSolved(p);
    }

    el.addEventListener('mousedown', (e) => { onDown(e); selectPiece(p); });
    el.addEventListener('touchstart', onDown, { passive: false });
    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onMove, { passive: false });
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchend', onUp);
    el.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('dblclick', onDblClick);
  }

  function loadImage(url) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = url;
    });
  }

  function updateDifficulty(value) {
    const [c, r] = value.split('x').map(Number);
    state.cols = c; state.rows = r;
  }

  async function newGame(url) {
    state.imageURL = url || state.imageURL || pickDefaultImage();
    await loadImage(state.imageURL);
    // Make preview cover container
    els.preview.style.backgroundImage = `url('${state.imageURL}')`;
    // Build pieces
    buildPieces(state.imageURL);
    // Reset stats
    resetTimer();
    startTimer();
    updateMoves(0);
    updateBestUI();
    updateScore();
    state.hasSaved = false;
    updateResumeButton();
    saveStateThrottled();
  }

  function shuffle() {
    randomizePieces();
    updateMoves(0);
    state.solvedCount = state.pieces.filter(pp => pp.locked).length;
    updateScore();
    updateSolvedUI();
    saveStateThrottled();
  }

  function resetGame() {
    resetTimer();
    buildPieces(state.imageURL);
    startTimer();
    updateMoves(0);
    updateScore();
    updateSolvedUI();
    saveStateThrottled();
  }

  function togglePause() {
    state.paused = !state.paused;
    if (state.paused) {
      pauseTimer();
      els.pauseBtn.textContent = 'Resume';
      showOverlay(true);
    } else {
      startTimer();
      els.pauseBtn.textContent = 'Pause';
      showOverlay(false);
    }
  }

  function hint() {
    const candidates = state.pieces.filter(p => !p.locked);
    if (!candidates.length) return;
    const p = candidates[Math.floor(Math.random() * candidates.length)];
    const { x, y } = getSnapPosition(p);
    p.el.animate([
      { transform: p.el.style.transform + ' translate(0,0)' },
      { transform: p.el.style.transform + ` translate(${x - parseFloat(p.el.style.left)}px, ${y - parseFloat(p.el.style.top)}px)` },
      { transform: p.el.style.transform + ' translate(0,0)' }
    ], { duration: 600, easing: 'ease-in-out' });
  }

  function openRewardedHint() {
    if (!els.rewardAdModal) { hint(); return; }
    showModal(els.rewardAdModal, true);
    if (els.claimHintBtn) els.claimHintBtn.disabled = true;
    let s = 6;
    const tick = () => {
      if (els.rewardCountdown) els.rewardCountdown.textContent = `Please wait ${s}s…`;
      if (s <= 0) {
        if (els.claimHintBtn) els.claimHintBtn.disabled = false;
      } else {
        s -= 1; setTimeout(tick, 1000);
      }
    };
    tick();
  }

  // Selected piece highlight
  let selected = null;
  function selectPiece(p) {
    if (selected && selected.el) selected.el.classList.remove('selected');
    selected = p;
    if (selected && selected.el) selected.el.classList.add('selected');
  }

  // Confetti
  function launchConfetti() {
    const canvas = els.confettiCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width; canvas.height = rect.height;
    const particles = Array.from({ length: 120 }).map(() => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 40,
      vx: (Math.random() - 0.5) * 2,
      vy: 2 + Math.random() * 3,
      size: 2 + Math.random() * 3,
      color: `hsl(${Math.floor(Math.random()*360)}, 80%, 60%)`,
      life: 180 + Math.random() * 120,
    }));
    let frame = 0;
    function tick() {
      ctx.clearRect(0,0,canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.vy += 0.02; p.life -= 1; 
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      });
      frame++;
      if (frame < 240) requestAnimationFrame(tick); else ctx.clearRect(0,0,canvas.width, canvas.height);
    }
    tick();
  }

  // Theme
  function applyTheme(value) {
    state.theme = value;
    let themeToApply = value;
    if (value === 'system') {
      themeToApply = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    }
    document.documentElement.setAttribute('data-theme', themeToApply);
    localStorage.setItem('jp-theme', value);
  }

  function restoreSettings() {
    try {
      const saved = JSON.parse(localStorage.getItem('jp-settings') || '{}');
      if (typeof saved.soundEnabled === 'boolean') {
        state.soundEnabled = saved.soundEnabled; if (els.soundToggle) els.soundToggle.checked = saved.soundEnabled;
      }
      if (typeof saved.grid === 'boolean') {
        if (els.gridToggle) els.gridToggle.checked = saved.grid; showGrid(saved.grid);
      }
      if (typeof saved.rotation === 'boolean') {
        state.allowRotation = saved.rotation; if (els.rotationToggle) els.rotationToggle.checked = saved.rotation;
      }
      if (typeof saved.difficulty === 'string') {
        els.difficulty.value = saved.difficulty; updateDifficulty(saved.difficulty);
      }
      if (typeof saved.theme === 'string') {
        if (els.themeSelect) els.themeSelect.value = saved.theme; applyTheme(saved.theme);
      }
    } catch {}
  }

  function persistSettings() {
    const data = {
      soundEnabled: state.soundEnabled,
      grid: !!(els.gridToggle && els.gridToggle.checked),
      rotation: !!(els.rotationToggle && els.rotationToggle.checked),
      difficulty: els.difficulty && els.difficulty.value,
      theme: els.themeSelect && els.themeSelect.value,
    };
    try { localStorage.setItem('jp-settings', JSON.stringify(data)); } catch {}
  }

  // Sound (WebAudio)
  let audioCtx = null;
  function ensureAudio() {
    if (!audioCtx) {
      try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch {}
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(()=>{});
    }
  }
  function beep(freq, duration, type='sine', gain=0.02) {
    if (!state.soundEnabled) return;
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    g.gain.value = gain;
    osc.connect(g);
    g.connect(audioCtx.destination);
    osc.start();
    setTimeout(() => { osc.stop(); osc.disconnect(); g.disconnect(); }, duration);
  }
  function playPlace() { beep(880, 80, 'triangle', 0.03); }
  function playWin() { beep(660, 120, 'sine', 0.03); setTimeout(()=>beep(990, 140, 'sine', 0.03), 150); }

  // Overlay / Modals
  function showOverlay(show) {
    els.pauseOverlay.classList.toggle('hidden', !show);
  }
  function showModal(modalEl, show) {
    modalEl.classList.toggle('hidden', !show);
  }

  // Gallery
  const curatedImages = [
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1516117172878-fd2c41f4a759?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1517816743773-6e0fd518b4a6?q=80&w=1200&auto=format&fit=crop'
  ];
  function buildGallery() {
    els.galleryGrid.innerHTML = '';
    curatedImages.forEach((url) => {
      const item = document.createElement('div');
      item.className = 'thumb';
      const img = document.createElement('img');
      img.src = url;
      img.alt = 'Gallery image';
      item.appendChild(img);
      item.addEventListener('click', async () => {
        showModal(els.galleryModal, false);
        await newGame(url);
      });
      els.galleryGrid.appendChild(item);
    });
  }

  // Save / Resume
  function getSaveKey() { return 'jp-save'; }
  function updateResumeButton() {
    const has = !!localStorage.getItem(getSaveKey());
    state.hasSaved = has;
    if (els.resumeBtn) els.resumeBtn.disabled = !has;
  }
  function saveState() {
    const data = {
      rows: state.rows,
      cols: state.cols,
      allowRotation: state.allowRotation,
      imageURL: state.imageURL,
      moves: state.moves,
      elapsedMs: state.elapsedMs + (state.startedAt ? (performance.now() - state.startedAt) : 0),
      pieces: state.pieces.map(p => ({ row: p.row, col: p.col, left: parseFloat(p.el.style.left)||0, top: parseFloat(p.el.style.top)||0, rotation: p.rotation||0, locked: !!p.locked })),
    };
    try { localStorage.setItem(getSaveKey(), JSON.stringify(data)); updateResumeButton(); } catch {}
  }
  const saveStateThrottled = throttle(saveState, 300);
  function loadState() {
    const raw = localStorage.getItem(getSaveKey());
    if (!raw) return false;
    let data = null;
    try { data = JSON.parse(raw); } catch { return false; }
    state.rows = data.rows; state.cols = data.cols; state.allowRotation = data.allowRotation; state.imageURL = data.imageURL;
    els.rotationToggle.checked = state.allowRotation;
    els.difficulty.value = `${state.cols}x${state.rows}`;
    els.preview.style.backgroundImage = `url('${state.imageURL}')`;
    clearBoard();
    for (let r = 0; r < state.rows; r++) {
      for (let c = 0; c < state.cols; c++) {
        createPiece(r, c, state.imageURL);
      }
    }
    state.totalPieces = state.pieces.length;
    sizePieces();
    const rect = els.board.getBoundingClientRect();
    const pieceW = rect.width / state.cols;
    const pieceH = rect.height / state.rows;
    data.pieces.forEach((sp, i) => {
      const p = state.pieces.find(pp => pp.row === sp.row && pp.col === sp.col) || state.pieces[i];
      p.el.style.left = `${sp.left}px`;
      p.el.style.top = `${sp.top}px`;
      p.rotation = sp.rotation;
      p.el.style.transform = `rotate(${p.rotation}deg)`;
      p.locked = !!sp.locked;
      if (p.locked) {
        p.el.classList.add('locked');
        p.el.style.left = `${p.col * pieceW}px`;
        p.el.style.top = `${p.row * pieceH}px`;
      }
      attachDrag(p);
    });
    state.moves = data.moves || 0;
    els.movesDisplay.textContent = String(state.moves);
    state.elapsedMs = data.elapsedMs || 0;
    state.startedAt = 0;
    state.timerInterval = null;
    updateTimerUI();
    state.solvedCount = state.pieces.filter(pp => pp.locked).length;
    updateSolvedUI();
    updateScore();
    updateBestUI();
    state.paused = false;
    els.pauseBtn.textContent = 'Pause';
    return true;
  }

  // Utilities
  function throttle(fn, wait) {
    let last = 0; let timeout = null;
    return function() {
      const now = Date.now();
      const remaining = wait - (now - last);
      if (remaining <= 0) {
        clearTimeout(timeout); timeout = null; last = now; fn();
      } else if (!timeout) {
        timeout = setTimeout(() => { last = Date.now(); timeout = null; fn(); }, remaining);
      }
    };
  }

  function initEvents() {
    els.imageInput.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const url = URL.createObjectURL(file);
      await newGame(url);
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    });

    els.difficulty.addEventListener('change', async (e) => {
      updateDifficulty(e.target.value);
      await newGame();
      persistSettings();
    });

    els.rotationToggle.addEventListener('change', (e) => {
      state.allowRotation = e.target.checked;
      shuffle();
      persistSettings();
    });

    els.newGameBtn.addEventListener('click', () => newGame());
    els.shuffleBtn.addEventListener('click', () => shuffle());
    els.resetBtn.addEventListener('click', () => resetGame());
    els.pauseBtn.addEventListener('click', () => { ensureAudio(); togglePause(); });
    els.hintBtn.addEventListener('click', () => openRewardedHint());
    els.previewBtn.addEventListener('mousedown', () => showPreview(true));
    els.previewBtn.addEventListener('touchstart', () => showPreview(true));
    window.addEventListener('mouseup', () => showPreview(false));
    window.addEventListener('touchend', () => showPreview(false));

    const onResize = () => {
      sizePieces();
    };
    window.addEventListener('resize', onResize);

    // Ad close buttons with session persistence
    document.querySelectorAll('.ad-close').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sel = btn.getAttribute('data-close');
        if (!sel) return;
        const slot = document.querySelector(sel);
        if (!slot) return;
        slot.style.display = 'none';
        try { sessionStorage.setItem(`hide-${sel}`, '1'); } catch {}
      });
    });

    ['#adTop', '#adInline', '#adFooter'].forEach((sel) => {
      try {
        if (sessionStorage.getItem(`hide-${sel}`) === '1') {
          const el = document.querySelector(sel);
          if (el) el.style.display = 'none';
        }
      } catch {}
    });

    if (els.galleryBtn) els.galleryBtn.addEventListener('click', () => { buildGallery(); showModal(els.galleryModal, true); });
    if (els.galleryClose) els.galleryClose.addEventListener('click', () => showModal(els.galleryModal, false));

    if (els.helpBtn) els.helpBtn.addEventListener('click', () => showModal(els.helpModal, true));
    if (els.helpClose) els.helpClose.addEventListener('click', () => showModal(els.helpModal, false));

    if (els.resumeBtn) els.resumeBtn.addEventListener('click', () => { if (loadState()) startTimer(); });
    if (els.resumeBtnOverlay) els.resumeBtnOverlay.addEventListener('click', () => { showOverlay(false); startTimer(); state.paused = false; els.pauseBtn.textContent = 'Pause'; });

    if (els.winClose) els.winClose.addEventListener('click', () => showModal(els.winModal, false));
    if (els.winNewGame) els.winNewGame.addEventListener('click', () => { showModal(els.winModal, false); newGame(); });
    if (els.winShare) els.winShare.addEventListener('click', async () => {
      const text = `I solved a Jigsaw Puzzle (${state.cols}x${state.rows}) in ${fmtTime(state.elapsedMs)} with ${state.moves} moves!`;
      if (navigator.share) {
        try { await navigator.share({ text, title: 'Jigsaw Puzzle' }); } catch {}
      } else {
        try { await navigator.clipboard.writeText(text); alert('Copied to clipboard'); } catch { alert(text); }
      }
    });

    if (els.soundToggle) els.soundToggle.addEventListener('change', (e) => { state.soundEnabled = e.target.checked; if (state.soundEnabled) ensureAudio(); persistSettings(); });
    if (els.gridToggle) els.gridToggle.addEventListener('change', (e) => { showGrid(e.target.checked); persistSettings(); });
    if (els.themeSelect) els.themeSelect.addEventListener('change', (e) => { applyTheme(e.target.value); persistSettings(); });
    if (els.rewardClose) els.rewardClose.addEventListener('click', () => showModal(els.rewardAdModal, false));
    if (els.claimHintBtn) els.claimHintBtn.addEventListener('click', () => { showModal(els.rewardAdModal, false); hint(); });

    // Mark ad slots as loaded when iframe loads
    document.querySelectorAll('.ad-slot .ad-iframe').forEach((ifr) => {
      ifr.addEventListener('load', () => {
        const slot = ifr.closest('.ad-slot');
        if (slot) slot.classList.add('ad-loaded');
      });
    });
    // Listen for diagnostics from ad iframes
    window.addEventListener('message', (e) => {
      const data = e.data || {};
      if (!data || !data.type || !data.slot) return;
      const slotEl = document.getElementById(data.slot);
      if (!slotEl) return;
      if (data.type === 'ad-iframe-loaded' && data.loadedAny === false) {
        slotEl.classList.add('ad-no-fill');
      }
    });
    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (e.repeat) return;
      const key = e.key.toLowerCase();
      if (key === 'p') { togglePause(); }
      if (key === 'h') { hint(); }
      if (key === 'n') { newGame(); }
      if (key === 's') { shuffle(); }
      if (key === 'r' && state.allowRotation && selected && !selected.locked) {
        selected.rotation = (selected.rotation + 90) % 360;
        selected.el.style.transform = `rotate(${selected.rotation}deg)`;
        checkSolved(selected);
      }
      if (key === ' ') { showPreview(true); }
    });
    window.addEventListener('keyup', (e) => {
      if (e.key === ' ') showPreview(false);
    });
  }

  function bootstrap() {
    initEvents();
    updateDifficulty(els.difficulty.value);
    state.allowRotation = els.rotationToggle.checked;
    const savedTheme = localStorage.getItem('jp-theme');
    if (savedTheme) applyTheme(savedTheme); else applyTheme('dark');
    updateResumeButton();
    restoreSettings();
    // Load page-level ad scripts as well for networks that require top context
    ensureAdScripts();
    newGame().catch(err => {
      console.error('Failed to start game', err);
    });
  }

  // Attempt to ensure ad scripts are present and log results
  function ensureAdScripts() {
    const adUrls = [
      'https://www.profitableratecpm.com/mvyig4fw2?key=9d082a398f2b1455f5965c0aec8b6a0c',
      'https://www.profitableratecpm.com/i1m19wngfn?key=34eaaa4cfabf2f61d18593b4c8c8b35a',
      'https://www.profitableratecpm.com/ywsjhr2t9?key=3b24f96f1ee79daa7b229b5affab7006',
      'https://www.profitableratecpm.com/eia1pa1dty?key=160ee4de7d9f92aba968ecb88b3c1435',
      'https://www.profitableratecpm.com/z6mt31ac?key=b297a74bf4bf65b55c376be88f112f9c',
      'https://www.profitableratecpm.com/e54dji0b9g?key=d3fb0b347ba82804df12b3ec7fa01041',
      'https://www.profitableratecpm.com/imm1a4ayyq?key=bdb4e643ceacc9b3a1dc3fbf9c9f0b79'
    ];
    const present = Array.from(document.scripts).map(s => s.src);
    adUrls.forEach((url) => {
      const already = present.some(src => src && src.indexOf(url) !== -1);
      if (already) {
        console.log('[ads] present:', url);
        return;
      }
      const s = document.createElement('script');
      s.src = url;
      s.async = true;
      s.onload = () => {
        console.log('[ads] loaded:', url);
        document.querySelectorAll('.ad-slot').forEach(el => el.classList.add('ad-loaded'));
      };
      s.onerror = () => {
        console.warn('[ads] failed:', url);
      };
      document.body.appendChild(s);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();


