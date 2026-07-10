const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

// Awful Fonts Array
const TerribleFonts = ['Comic Sans MS', 'Papyrus', 'Impact', 'Courier New', 'Brush Script MT', 'Times New Roman'];

// Audio Context for Beeps
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function beep(freq = 300, type = 'square', dur = 0.2) {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const osc = audioCtx.createOscillator();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  osc.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + dur);
}

// --- Game State ---
let player = { x: canvas.width/2, y: canvas.height/2, size: 25, vx: 0, vy: 0 };
let gravityDir = 0; // 0: DOWN, 1: UP, 2: LEFT, 3: RIGHT
let gravityForce = 0.5;
let platforms = [];
let goal = { x: 100, y: 100, s: 40 };
let score = 0;

// Chaos flags
let controlsMessedUp = false;
let jumpBroken = false;
let speedMultiplier = 1;

// Generate strange platforms
for (let i = 0; i < 20; i++) {
  platforms.push({
    x: Math.random() * canvas.width * 1.5 - 200,
    y: Math.random() * canvas.height * 1.5 - 200,
    w: 30 + Math.random() * 200,
    h: 15 + Math.random() * 50,
    color: `rgb(${Math.random()*255}, ${Math.random()*255}, ${Math.random()*255})`
  });
}

// Input Handling
const keys = {};
window.addEventListener('keydown', e => { 
    keys[e.code] = true; 
    // Prevent scrolling
    if(['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].indexOf(e.code) > -1) {
        e.preventDefault();
    }
});
window.addEventListener('keyup', e => keys[e.code] = false);

// --- The Chaos Timers ---

// Font randomly changes
setInterval(() => {
  document.body.style.fontFamily = TerribleFonts[Math.floor(Math.random() * TerribleFonts.length)];
}, 800);

// Background color flash
setInterval(() => {
  document.body.style.backgroundColor = `rgb(${Math.random()*255}, ${Math.random()*255}, ${Math.random()*255})`;
}, 2300);

// Random Audio
setInterval(() => {
  if(Math.random() > 0.5) beep(Math.random() * 1000 + 100, 'triangle', Math.random());
}, 3500);

// Breaking Controls & Speed randomly
setInterval(() => {
  controlsMessedUp = Math.random() > 0.5; // 50% chance arrow keys invert or shuffle
  jumpBroken = Math.random() > 0.6; // 40% chance spacebar does nothing
  speedMultiplier = Math.random() * 3 + 0.1; // Random speed from sluggish to sonic
}, 2000);

// Score Resets / Flickers randomly
const scoreBoard = document.getElementById('score-board');
setInterval(() => {
  if (Math.random() > 0.8) {
    score = 0; // Oops you lost it all
    beep(150, 'sawtooth', 0.5);
  }
  scoreBoard.style.visibility = Math.random() > 0.8 ? 'hidden' : 'visible'; // Flicker
}, 1500);

// Gravity Randomizer
setInterval(() => {
  gravityDir = Math.floor(Math.random() * 4);
  beep(800, 'square', 0.1);
  beep(1200, 'square', 0.1);
  showPopup("GRAVITY SHIFT! MUAHAHA");
}, 4500);

// Random useless popups
setInterval(() => {
  const messages = ["Oops!", "Wrong direction!", "Try again?", "Why are you here?", "ERROR 404: TALENT NOT FOUND"];
  if (Math.random() > 0.6) {
    showPopup(messages[Math.floor(Math.random() * messages.length)]);
  }
}, 3000);

function showPopup(msg) {
  const pop = document.getElementById('popup');
  pop.innerHTML = msg;
  pop.style.display = 'block';
  pop.style.top = (Math.random() * 80 + 10) + '%';
  pop.style.left = (Math.random() * 80 + 10) + '%';
  
  setTimeout(() => {
    pop.style.display = 'none';
  }, 1200);
}

// Fleeing Buttons Logic
document.querySelectorAll('.annoying-btn').forEach(btn => {
  btn.addEventListener('mouseenter', function() {
    this.style.top = (Math.random() * 80) + '%';
    this.style.left = (Math.random() * 80) + '%';
    beep(2000, 'sine', 0.05);
  });
});

// --- Game Loop ---
function updateAndDraw() {
  // smear effect
  ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Update Physics
  let gX = 0, gY = 0;
  if(gravityDir === 0) gY = gravityForce;  // DOWN
  if(gravityDir === 1) gY = -gravityForce; // UP
  if(gravityDir === 2) gX = -gravityForce; // LEFT
  if(gravityDir === 3) gX = gravityForce;  // RIGHT

  player.vx += gX;
  player.vy += gY;

  // Apply Controls
  let baseSpeed = 0.5 * speedMultiplier;
  
  // Scrambled logic
  let leftCode = controlsMessedUp ? 'ArrowRight' : 'ArrowLeft';
  let rightCode = controlsMessedUp ? 'ArrowLeft' : 'ArrowRight';
  let upCode = controlsMessedUp ? 'ArrowDown' : 'ArrowUp';
  let downCode = controlsMessedUp ? 'ArrowUp' : 'ArrowDown';

  if(keys[leftCode]) player.vx -= baseSpeed;
  if(keys[rightCode]) player.vx += baseSpeed;
  if(keys[upCode]) player.vy -= baseSpeed;
  if(keys[downCode]) player.vy += baseSpeed;

  // Jump (Resists Gravity if not broken)
  if(keys['Space']) {
      if(!jumpBroken) {
          let jumpPow = 10 * speedMultiplier;
          if(gravityDir === 0) player.vy = -jumpPow;
          if(gravityDir === 1) player.vy = jumpPow;
          if(gravityDir === 2) player.vx = jumpPow;
          if(gravityDir === 3) player.vx = -jumpPow;
          beep(600, 'triangle', 0.1);
      }
      keys['Space'] = false; // consume
  }

  // Friction
  player.vx *= 0.92;
  player.vy *= 0.92;

  player.x += player.vx;
  player.y += player.vy;

  // Screen Wrap 
  if(player.x < -player.size) player.x = canvas.width;
  if(player.x > canvas.width) player.x = -player.size;
  if(player.y < -player.size) player.y = canvas.height;
  if(player.y > canvas.height) player.y = -player.size;

  // Collision with Platforms (Basic, glitchy push-out)
  ctx.strokeStyle = "white";
  ctx.lineWidth = 2;
  platforms.forEach(p => {
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, p.w, p.h);
    ctx.strokeRect(p.x, p.y, p.w, p.h);

    if(player.x < p.x + p.w && player.x + player.size > p.x &&
       player.y < p.y + p.h && player.y + player.size > p.y) {
       
       // Glitchy collision resolution depending on gravity
       if(gravityDir === 0) { player.y = p.y - player.size; player.vy = 0; }
       else if(gravityDir === 1) { player.y = p.y + p.h; player.vy = 0; }
       else if(gravityDir === 2) { player.x = p.x + p.w; player.vx = 0; }
       else if(gravityDir === 3) { player.x = p.x - player.size; player.vx = 0; }
    }
  });

  // Draw Goal
  ctx.fillStyle = Math.random() > 0.5 ? 'white' : 'yellow';
  ctx.beginPath();
  ctx.arc(goal.x + goal.s/2, goal.y + goal.s/2, goal.s/2, 0, Math.PI*2);
  ctx.fill();

  // Goal Collision
  let dx = player.x + player.size/2 - (goal.x + goal.s/2);
  let dy = player.y + player.size/2 - (goal.y + goal.s/2);
  let dist = Math.sqrt(dx*dx + dy*dy);
  if(dist < (player.size/2 + goal.s/2)) {
     score++;
     scoreBoard.innerHTML = `Score: ${score}<br><span style="font-size: 10px">Also your IP is being tracked</span>`;
     // Move goal randomly
     goal.x = Math.random() * (canvas.width - 100) + 50;
     goal.y = Math.random() * (canvas.height - 100) + 50;
     
     showPopup("LUCK!");
     for(let i=0; i<5; i++) setTimeout(() => beep(Math.random()*1000+500, 'square', 0.1), i*100);
  }

  // Draw Player
  ctx.fillStyle = (Math.floor(Date.now() / 50) % 2 === 0) ? '#ff0000' : '#00ffff'; // strobing player
  ctx.fillRect(player.x, player.y, player.size, player.size);

  requestAnimationFrame(updateAndDraw);
}

// Start
updateAndDraw();
