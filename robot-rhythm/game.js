(() => {
  const robot = document.getElementById('robot');
  const gameArea = document.getElementById('gameArea');
  const tapArea = document.getElementById('tapArea');
  const startBtn = document.getElementById('startBtn');
  const pauseBtn = document.getElementById('pauseBtn');
  const info = document.getElementById('info');
  const scoreBoard = document.getElementById('scoreBoard');
  const topList = document.getElementById('topList');
  const beatCounter = document.getElementById('beatCounter');
  const scoreDisplay = document.getElementById('scoreDisplay');
  const highScoreEl = document.getElementById('highScore');
  const arrowPrompt = document.getElementById('arrowPrompt');
  const soundToggle = document.getElementById('soundToggle');
  const comboBadge = document.getElementById('comboBadge');
  const livesDisplay = document.getElementById('lives');
  const difficultySelect = document.getElementById('difficulty');
  const howto = document.getElementById('howto');
  const progressFill = document.getElementById('progressFill');

  const GAME_TIME = 10000;
  const HIT_WINDOW = 500;
  const BONUS_POINTS = 10;
  const MAX_LIVES = 3;
  const MISS_HEALTH_LOSS = 1;

  let startTime = null;
  let animationId = null;
  let direction = 1;
  let speed = 200;
  let distance = 0;
  let beatCount = 0;
  let nextBeatTime = 0;
  let beatStartTime = 0;
  let combo = 0;
  let maxCombo = 0;
  let muted = false;
  let lives = MAX_LIVES;
  let ctx, beepOsc, beepGain, comboOsc, comboGain;
  let score = 0;
  const originalInfoText = info.querySelector('p').textContent;
  let paused = false;
  let pauseStart = 0;
  let pauseOffset = 0;

  function initAudio(){ ctx = new (window.AudioContext||window.webkitAudioContext)(); beepOsc=ctx.createOscillator(); beepGain=ctx.createGain(); beepOsc.type='square'; beepOsc.frequency.value=440; beepGain.gain.value=0; beepOsc.connect(beepGain).connect(ctx.destination); beepOsc.start(); comboOsc=ctx.createOscillator(); comboGain=ctx.createGain(); comboOsc.type='sawtooth'; comboOsc.frequency.value=220; comboGain.gain.value=0; comboOsc.connect(comboGain).connect(ctx.destination); comboOsc.start();}
  function playBeep(){ if(muted) return; if(ctx.state==='suspended') ctx.resume(); beepGain.gain.cancelScheduledValues(ctx.currentTime); beepGain.gain.setValueAtTime(0,ctx.currentTime); beepGain.gain.linearRampToValueAtTime(0.2,ctx.currentTime+0.01); beepGain.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+0.15);}
  function playComboBreak(){ if(muted) return; if(ctx.state==='suspended') ctx.resume(); comboGain.gain.cancelScheduledValues(ctx.currentTime); comboGain.gain.setValueAtTime(0,ctx.currentTime); comboGain.gain.linearRampToValueAtTime(0.15,ctx.currentTime+0.01); comboGain.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+0.2);}
  function resetRobot(){ robot.style.left='0px'; distance=0; beatCount=0; combo=0; maxCombo=0; lives=MAX_LIVES; score=0; updateComboBadge(); updateLives(); beatCounter.textContent='Beat: 0'; scoreDisplay.textContent='Score: 0  (Combo: 0)'; arrowPrompt.style.opacity='0'; progressFill.style.width='0%'; }
  function updateLives(){ livesDisplay.textContent='❤️'.repeat(lives); }
  function flash(){ const colors=['#ffeb3b','#ff5722','#4caf50','#2196f3','#9c27b0']; document.body.style.background=colors[Math.floor(Math.random()*colors.length)]; setTimeout(()=>{document.body.style.background='#222222';},100);}
  function showComboPopup(v){ const p=document.createElement('div'); p.className='comboPopup'; p.textContent=`Combo x${v}!`; gameArea.appendChild(p); setTimeout(()=>p.remove(),800);}
  function showBonusPopup(p){ const b=document.createElement('div'); b.className='bonusPopup'; b.textContent=`+${p} pts`; gameArea.appendChild(b); setTimeout(()=>b.remove(),1000);}
  function updateComboBadge(){ comboBadge.textContent=`Combo x${Math.max(1,combo)}`; }
  function registerHit(){ combo++; if(combo>maxCombo) maxCombo=combo; updateComboBadge(); showComboPopup(combo); const earned=BONUS_POINTS*combo; score+=earned; scoreDisplay.textContent=`Score: ${score}  (Combo: ${combo})`; showBonusPopup(earned); playBeep(); flash(); gameArea.classList.add('hitFlash'); setTimeout(()=>gameArea.classList.remove('hitFlash'),200); const r=robot.getBoundingClientRect(), a=gameArea.getBoundingClientRect(); const x=r.left-a.left+robot.offsetWidth/2, y=r.top-a.top+robot.offsetHeight/2; createBurst(x,y); }
  function registerMiss(){ combo=0; updateComboBadge(); lives-=MISS_HEALTH_LOSS; updateLives(); if(lives<=0) endGame(); playComboBreak();}
  function createParticle(x,y){ const p=document.createElement('div'); p.className='particle'; p.style.left=`${x}px`; p.style.top=`${y}px`; p.style.background=`hsl(${Math.random()*360},80%,60%)`; document.body.appendChild(p); setTimeout(()=>p.remove(),800);}
  function createBurst(cx,cy){ for(let i=0;i<12;i++){ const a=Math.random()*Math.PI*2, d=Math.random()*15; createParticle(cx+Math.cos(a)*d,cy+Math.sin(a)*d); } }
  function gameLoop(ts){
    if(!startTime) startTime=ts;
    const elapsed=ts-startTime-pauseOffset;
    const delta=(ts-(gameLoop.lastTimestamp||ts))/1000; gameLoop.lastTimestamp=ts;
    const cur=parseFloat(robot.style.left);
    let nl=cur+direction*speed*delta;
    const maxL=gameArea.clientWidth-robot.offsetWidth-10;
    if(nl>maxL){ nl=maxL; direction=-1; }
    else if(nl<0){ nl=0; direction=1; }
    robot.style.left=nl+'px'; distance+=Math.abs(nl-cur);
    const r=robot.getBoundingClientRect(), a=gameArea.getBoundingClientRect();
    createParticle(r.left-a.left+robot.offsetWidth/2-3,r.top-a.top+robot.offsetHeight/2-3);
    if(elapsed>=nextBeatTime){
      beatCount++; beatCounter.textContent=`Beat: ${beatCount}`; arrowPrompt.style.opacity='1'; setTimeout(()=>arrowPrompt.style.opacity='0',500); flash(); beatStartTime=ts; nextBeatTime+=parseInt(difficultySelect.value);
      const totalBeats=Math.floor(GAME_TIME/parseInt(difficultySelect.value));
      progressFill.style.width=`${(beatCount/totalBeats)*100}%`;
    }
    if(elapsed<GAME_TIME && lives>0){ animationId=requestAnimationFrame(gameLoop); }else{ endGame(); }
  }
  function startGame(){ resetRobot(); howto.style.display='none'; startBtn.disabled=true; pauseBtn.style.display='inline-block'; pauseBtn.textContent='⏸ Pause'; paused=false; pauseOffset=0; info.querySelector('p').textContent='Keep tapping or pressing keys to keep the robot dancing!'; startTime=null; gameLoop.lastTimestamp=null; nextBeatTime=parseInt(difficultySelect.value); animationId=requestAnimationFrame(gameLoop); }
  function togglePause(){ if(paused){ paused=false; pauseOffset+=performance.now()-pauseStart; pauseStart=0; pauseBtn.textContent='⏸ Pause'; animationId=requestAnimationFrame(gameLoop); }else{ paused=true; pauseStart=performance.now(); cancelAnimationFrame(animationId); pauseBtn.textContent='Stop'; }}
  function endGame(){ cancelAnimationFrame(animationId); startBtn.disabled=false; pauseBtn.style.display='none'; const finalScore=score; info.querySelector('p').textContent=`Game over! Final Score: ${finalScore} – Best combo: ${maxCombo}`; document.body.style.background='#880000'; const container=document.createElement('div'); const input=document.createElement('input'); input.id='nameInput'; input.maxLength=16; input.placeholder='Your name (max 16 chars)'; const submit=document.createElement('button'); submit.id='submitScore'; submit.textContent='Submit Score'; container.appendChild(input); container.appendChild(submit); info.appendChild(container); const back=document.createElement('button'); back.id='backBtn'; back.textContent='Back to Menu'; back.style.marginTop='0.5rem'; const restart=document.createElement('button'); restart.id='restartBtn'; restart.textContent='Restart'; restart.style.marginTop='0.5rem'; info.appendChild(back); info.appendChild(restart); submit.addEventListener('click',()=>{ const name=input.value.trim().slice(0,16); if(!name) return; if(window.TuniScores && typeof TuniScores.submit==='function'){ TuniScores.submit(name,finalScore).then(list=>{ showTop(list); updateHighScore(list); }); }else{ showTop([]); } cleanup(); }); back.addEventListener('click',()=>{ resetPostGame(); }); restart.addEventListener('click',()=>{ resetPostGame(); startGame(); }); function cleanup(){ container.remove(); back.remove(); restart.remove(); } function resetPostGame(){ info.querySelector('p').textContent=originalInfoText; scoreBoard.style.display='none'; topList.innerHTML=''; document.body.style.background='#222222'; howto.style.display='block'; cleanup(); }}
  function showTop(list){ const prom=window.TuniScores && typeof TiniScores.top==='function' ? TiniScores.top() : Promise.resolve(list||[]); prom.then(l=>{ topList.innerHTML=''; l.slice(0,10).forEach(e=>{ const li=document.createElement('li'); li.textContent=`${e.name}: ${e.score}`; topList.appendChild(li); }); scoreBoard.style.display='block'; }); }
  function updateHighScore(list){ if(!list || list.length===0) return; const top = list[0].score; highScoreEl.textContent=`High Score: ${top}`; }
  function fetchInitialHighScore(){ if(window.TuniScores && typeof TuniScores.top==='function'){ TuniScores.top().then(list=>{ if(list && list.length) highScoreEl.textContent=`High Score: ${list[0].score}`; }); } }
  function handleInput(e){ if(!startBtn.disabled){ startGame(); return; } if(paused) return; const now=performance.now(); if(now-beatStartTime<=HIT_WINDOW){ registerHit(); }else{ registerMiss(); } }
  function toggleSound(){ muted=!muted; soundToggle.textContent=`Sound: ${muted?'Off':'On'}`; }
  initAudio(); startBtn.addEventListener('click',startGame); pauseBtn.addEventListener('click',togglePause); soundToggle.addEventListener('click',toggleSound); document.addEventListener('keydown',handleInput); document.addEventListener('touchstart',handleInput,{passive:true}); tapArea.addEventListener('click',handleInput); tapArea.addEventListener('touchstart',handleInput,{passive:true}); fetchInitialHighScore();
})();