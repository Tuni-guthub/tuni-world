(() => {
  const robot = document.getElementById('robot');
  const gameArea = document.getElementById('gameArea');
  const tapBtn = document.getElementById('tapBtn');
  const startBtn = document.getElementById('startBtn');
  const restartBtn = document.getElementById('restartBtn');
  const pauseBtn = document.getElementById('pauseBtn');
  const info = document.getElementById('info');
  const infoText = document.getElementById('infoText');
  const scoreBoard = document.getElementById('scoreBoard');
  const topList = document.getElementById('topList');
  const timeRemainingDisplay = document.getElementById('timeRemainingDisplay');
  const beatCounter = document.getElementById('beatCounter');
  const comboCountDisplay = document.getElementById('comboCountDisplay');
  const missCounterDisplay = document.getElementById('missCounterDisplay');
  const multiplierDisplay = document.getElementById('multiplierDisplay');
  const scoreDisplay = document.getElementById('scoreDisplay');
  const highScoreVal = document.getElementById('highScoreVal');
  const arrowPrompt = document.getElementById('arrowPrompt');
  const soundToggle = document.getElementById('soundToggle');
  const comboBadge = document.getElementById('comboBadge');
  const floatingCombo = document.getElementById('floatingCombo');
  const livesDisplay = document.getElementById('lives');
  const difficultySelect = document.getElementById('difficulty');
  const howto = document.getElementById('howto');
  const progressFill = document.getElementById('progressFill');
  const hitFlashOverlay = document.getElementById('hitFlashOverlay');

  const GAME_TIME = 10000;
  const HIT_WINDOW = 500;
  const BASE_POINTS = 10;
  const MAX_LIVES = 3;
  const MISS_HEALTH_LOSS = 1;

  let startTime = null;
  let animationId = null;
  let direction = 1;
  let speed = 200;
  let distance = 0;
  let beatCount = 0;
  let missCount = 0;
  let nextBeatTime = 0;
  let beatStartTime = 0;
  let combo = 0;
  let multiplier = 1;
  let maxCombo = 0;
  let muted = false;
  let lives = MAX_LIVES;
  let ctx, beepOsc, beepGain, comboOsc, comboGain;
  let score = 0;
  const originalInfoText = infoText.textContent;
  let paused = false;
  let pauseStart = 0;
  let pauseOffset = 0;
  let gameRunning = false;
  let lastInputTime = 0;

  let localHighScore = 0;

  function updateHighScoreDisplay(val) {
    if (val > localHighScore) {
      localHighScore = val;
    }
    if (highScoreVal) {
      highScoreVal.textContent = localHighScore;
    }
  }

  updateHighScoreDisplay(localHighScore);

  function initAudio() {
    if (ctx) return;
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      beepOsc = ctx.createOscillator();
      beepGain = ctx.createGain();
      beepOsc.type = 'square';
      beepOsc.frequency.value = 440;
      beepGain.gain.value = 0;
      beepOsc.connect(beepGain).connect(ctx.destination);
      beepOsc.start();

      comboOsc = ctx.createOscillator();
      comboGain = ctx.createGain();
      comboOsc.type = 'sawtooth';
      comboOsc.frequency.value = 220;
      comboGain.gain.value = 0;
      comboOsc.connect(comboGain).connect(ctx.destination);
      comboOsc.start();
    } catch(e) {}
  }

  function ensureAudio() {
    initAudio();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume();
    }
  }

  function playBeep() {
    if (muted || !ctx) return;
    ensureAudio();
    beepGain.gain.cancelScheduledValues(ctx.currentTime);
    beepGain.gain.setValueAtTime(0, ctx.currentTime);
    beepGain.gain.linearRampToValueAtTime(0.2, ctx.currentTime + 0.01);
    beepGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
  }

  function playComboBreak() {
    if (muted || !ctx) return;
    ensureAudio();
    comboGain.gain.cancelScheduledValues(ctx.currentTime);
    comboGain.gain.setValueAtTime(0, ctx.currentTime);
    comboGain.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.01);
    comboGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
  }

  function updateMultiplierDisplay() {
    multiplier = 1 + Math.floor(combo / 3);
    if (multiplierDisplay) {
      multiplierDisplay.textContent = `Multiplier: ${multiplier}x`;
    }
  }

  function resetRobot() {
    robot.style.left = '0px';
    distance = 0;
    beatCount = 0;
    missCount = 0;
    combo = 0;
    maxCombo = 0;
    lives = MAX_LIVES;
    score = 0;
    updateMultiplierDisplay();
    updateComboBadge();
    updateLives();
    beatCounter.textContent = 'Beat: 0';
    if (timeRemainingDisplay) {
      timeRemainingDisplay.textContent = 'Time: 10.0s';
    }
    if (missCounterDisplay) {
      missCounterDisplay.textContent = 'Misses: 0';
    }
    scoreDisplay.textContent = 'Score: 0';
    arrowPrompt.style.opacity = '0';
    progressFill.style.width = '0%';
  }

  function updateLives() {
    livesDisplay.textContent = '❤️'.repeat(lives);
  }

  function flash() {
    const colors = ['#ffeb3b','#ff5722','#4caf50','#2196f3','#9c27b0'];
    document.body.style.background = colors[Math.floor(Math.random() * colors.length)];
    setTimeout(() => { document.body.style.background = '#222222'; }, 100);
  }

  function triggerHitBeatFlash() {
    if (!hitFlashOverlay) return;
    hitFlashOverlay.classList.remove('flashActive');
    void hitFlashOverlay.offsetWidth;
    hitFlashOverlay.classList.add('flashActive');
  }

  function showComboPopup(v) {
    const p = document.createElement('div');
    p.className = 'comboPopup';
    p.textContent = `Combo x${v}!`;
    gameArea.appendChild(p);
    setTimeout(() => p.remove(), 800);
  }

  function showAccuracyPopup(deltaMs) {
    let text = 'GOOD! 👌';
    let cls = 'acc-good';
    if (deltaMs <= 150) {
      text = 'PERFECT!! 🌟';
      cls = 'acc-perfect';
    } else if (deltaMs <= 320) {
      text = 'GREAT! 👍';
      cls = 'acc-great';
    }
    const p = document.createElement('div');
    p.className = `accuracyPopup ${cls}`;
    p.textContent = text;
    gameArea.appendChild(p);
    setTimeout(() => p.remove(), 800);
  }

  function showBonusPopup(p) {
    const b = document.createElement('div');
    b.className = 'bonusPopup';
    b.textContent = `+${p} pts (${multiplier}x)`;
    gameArea.appendChild(b);
    setTimeout(() => b.remove(), 1000);
  }

  function updateComboBadge() {
    comboBadge.textContent = `Combo x${Math.max(1, combo)}`;
    if (floatingCombo) {
      floatingCombo.textContent = `🔥 Streak: ${combo}`;
    }
    if (comboCountDisplay) {
      comboCountDisplay.textContent = `Combo: ${combo}`;
    }
  }

  function registerHit(deltaMs) {
    combo++;
    if (combo > maxCombo) maxCombo = combo;
    updateMultiplierDisplay();
    updateComboBadge();
    showComboPopup(combo);
    if (typeof deltaMs === 'number') {
      showAccuracyPopup(deltaMs);
    }
    const earned = BASE_POINTS * multiplier;
    score += earned;
    scoreDisplay.textContent = `Score: ${score}`;

    if (score > localHighScore) {
      updateHighScoreDisplay(score);
    }

    showBonusPopup(earned);
    playBeep();
    flash();
    triggerHitBeatFlash();
    gameArea.classList.add('hitFlash');
    setTimeout(() => gameArea.classList.remove('hitFlash'), 200);

    const r = robot.getBoundingClientRect();
    const a = gameArea.getBoundingClientRect();
    const x = r.left - a.left + robot.offsetWidth / 2;
    const y = r.top - a.top + robot.offsetHeight / 2;
    createBurst(x, y);
  }

  function registerMiss() {
    combo = 0;
    missCount++;
    if (missCounterDisplay) {
      missCounterDisplay.textContent = `Misses: ${missCount}`;
    }
    updateMultiplierDisplay();
    updateComboBadge();
    lives -= MISS_HEALTH_LOSS;
    updateLives();
    if (lives <= 0) endGame();
    playComboBreak();
  }

  function createParticle(x, y) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    p.style.background = `hsl(${Math.random() * 360},80%,60%)`;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 800);
  }

  function createBurst(cx, cy) {
    for (let i = 0; i < 12; i++) {
      const a = Math.random() * Math.PI * 2;
      const d = Math.random() * 15;
      createParticle(cx + Math.cos(a) * d, cy + Math.sin(a) * d);
    }
  }

  function gameLoop(ts) {
    if (!startTime) startTime = ts;
    const elapsed = ts - startTime - pauseOffset;
    const delta = (ts - (gameLoop.lastTimestamp || ts)) / 1000;
    gameLoop.lastTimestamp = ts;

    const cur = parseFloat(robot.style.left) || 0;
    let nl = cur + direction * speed * delta;
    const maxL = gameArea.clientWidth - robot.offsetWidth - 10;
    if (nl > maxL) { nl = maxL; direction = -1; }
    else if (nl < 0) { nl = 0; direction = 1; }
    robot.style.left = nl + 'px';
    distance += Math.abs(nl - cur);

    const timeRemainingMs = Math.max(0, GAME_TIME - elapsed);
    if (timeRemainingDisplay) {
      timeRemainingDisplay.textContent = `Time: ${(timeRemainingMs / 1000).toFixed(1)}s`;
    }

    if (elapsed >= nextBeatTime) {
      beatCount++;
      beatCounter.textContent = `Beat: ${beatCount}`;
      arrowPrompt.style.opacity = '1';
      setTimeout(() => arrowPrompt.style.opacity = '0', 400);
      flash();
      beatStartTime = ts;
      nextBeatTime += parseInt(difficultySelect.value);
      const totalBeats = Math.floor(GAME_TIME / parseInt(difficultySelect.value));
      progressFill.style.width = `${Math.min(100, (beatCount / totalBeats) * 100)}%`;
    }

    if (elapsed < GAME_TIME && lives > 0) {
      animationId = requestAnimationFrame(gameLoop);
    } else {
      endGame();
    }
  }

  function resetPostGameUI() {
    const submitContainer = document.getElementById('scoreSubmitContainer');
    if (submitContainer) submitContainer.remove();
    const backBtn = document.getElementById('backBtn');
    if (backBtn) backBtn.remove();
    const endRestartBtn = document.getElementById('endRestartBtn');
    if (endRestartBtn) endRestartBtn.remove();
    scoreBoard.style.display = 'none';
    topList.innerHTML = '';
    document.body.style.background = '#222222';
  }

  function startGame() {
    if (animationId) cancelAnimationFrame(animationId);
    resetPostGameUI();
    ensureAudio();
    resetRobot();
    gameRunning = true;
    howto.style.display = 'none';
    startBtn.disabled = true;
    pauseBtn.style.display = 'inline-block';
    pauseBtn.textContent = '⏸ Pause';
    paused = false;
    pauseOffset = 0;
    infoText.textContent = 'Keep tapping or pressing keys to stay on the beat!';
    startTime = null;
    gameLoop.lastTimestamp = null;
    nextBeatTime = parseInt(difficultySelect.value);
    animationId = requestAnimationFrame(gameLoop);
  }

  function restartGame() {
    if (animationId) cancelAnimationFrame(animationId);
    startGame();
  }

  function togglePause() {
    if (paused) {
      paused = false;
      pauseOffset += performance.now() - pauseStart;
      pauseStart = 0;
      pauseBtn.textContent = '⏸ Pause';
      animationId = requestAnimationFrame(gameLoop);
    } else {
      paused = true;
      pauseStart = performance.now();
      cancelAnimationFrame(animationId);
      pauseBtn.textContent = '▶ Resume';
    }
  }

  function endGame() {
    gameRunning = false;
    cancelAnimationFrame(animationId);
    startBtn.disabled = false;
    pauseBtn.style.display = 'none';
    if (timeRemainingDisplay) {
      timeRemainingDisplay.textContent = 'Time: 0.0s';
    }
    const finalScore = score;
    updateHighScoreDisplay(finalScore);
    infoText.textContent = `Game Over! Score: ${finalScore} – Misses: ${missCount} – Best Combo: ${maxCombo}`;
    document.body.style.background = '#4a0d0d';
    setTimeout(() => { document.body.style.background = '#222222'; }, 1000);

    const container = document.createElement('div');
    container.id = 'scoreSubmitContainer';
    
    const input = document.createElement('input');
    input.id = 'nameInput';
    input.maxLength = 16;
    input.placeholder = 'Your name (max 16 chars)';

    const submit = document.createElement('button');
    submit.id = 'submitScore';
    submit.textContent = 'Submit Score';

    container.appendChild(input);
    container.appendChild(submit);
    info.appendChild(container);

    const back = document.createElement('button');
    back.id = 'backBtn';
    back.className = 'action-btn';
    back.textContent = 'Back to Menu';
    back.style.marginTop = '0.5rem';

    const endRestart = document.createElement('button');
    endRestart.id = 'endRestartBtn';
    endRestart.className = 'action-btn';
    endRestart.textContent = 'Play Again';
    endRestart.style.marginTop = '0.5rem';

    info.appendChild(back);
    info.appendChild(endRestart);

    submit.addEventListener('click', () => {
      const name = input.value.trim().slice(0, 16) || 'RobotFan';
      if (window.TuniScores && typeof window.TuniScores.submit === 'function') {
        window.TuniScores.submit(name, finalScore).then(list => {
          showTop(list);
          updateHighScoreFromList(list);
        }).catch(() => showTop([]));
      } else {
        showTop([{ name, score: finalScore }]);
      }
      container.remove();
    });

    back.addEventListener('click', () => {
      infoText.textContent = originalInfoText;
      howto.style.display = 'block';
      resetPostGameUI();
    });
    endRestart.addEventListener('click', () => { startGame(); });
  }

  function showTop(list) {
    const prom = (window.TuniScores && typeof window.TuniScores.top === 'function')
      ? window.TuniScores.top()
      : Promise.resolve(list || []);
    prom.then(l => {
      topList.innerHTML = '';
      (l || []).slice(0, 10).forEach(e => {
        const li = document.createElement('li');
        li.textContent = `${e.name}: ${e.score}`;
        topList.appendChild(li);
      });
      scoreBoard.style.display = 'block';
    }).catch(() => {
      scoreBoard.style.display = 'block';
    });
  }

  function updateHighScoreFromList(list) {
    if (!list || list.length === 0) return;
    const topVal = Math.max(...list.map(item => item.score || 0));
    updateHighScoreDisplay(topVal);
  }

  function fetchInitialHighScore() {
    if (window.TuniScores && typeof window.TuniScores.top === 'function') {
      window.TuniScores.top().then(list => {
        if (list && list.length) updateHighScoreFromList(list);
      }).catch(() => {});
    }
  }

  function handleInput(e) {
    ensureAudio();
    if (e) {
      if (e.type === 'keydown' && e.repeat) return;
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT')) return;
      if (e.target === startBtn || e.target === restartBtn || e.target === pauseBtn || e.target === soundToggle) return;
    }

    const now = performance.now();
    if (now - lastInputTime < 120) return;
    lastInputTime = now;

    if (!gameRunning) {
      if (e && e.type === 'keydown' && e.code === 'Space') {
        startGame();
      }
      return;
    }

    if (paused) return;

    const deltaMs = now - beatStartTime;
    if (deltaMs <= HIT_WINDOW) {
      registerHit(deltaMs);
    } else {
      registerMiss();
    }
  }

  function toggleSound() {
    muted = !muted;
    if (muted) {
      soundToggle.textContent = '🔇 Sound: Off';
      soundToggle.classList.add('muted');
    } else {
      soundToggle.textContent = '🔊 Sound: On';
      soundToggle.classList.remove('muted');
    }
  }

  startBtn.addEventListener('click', startGame);
  restartBtn.addEventListener('click', restartGame);
  pauseBtn.addEventListener('click', togglePause);
  soundToggle.addEventListener('click', toggleSound);

  tapBtn.addEventListener('pointerdown', (e) => { e.preventDefault(); handleInput(e); });
  gameArea.addEventListener('pointerdown', (e) => { e.preventDefault(); handleInput(e); });
  document.addEventListener('keydown', handleInput);

  fetchInitialHighScore();
})();