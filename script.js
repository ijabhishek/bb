// ===== EDIT THESE =====
const HER_NAME = "BIPASHA";  
const MUSIC = ["music1.mp3", "music2.mp3", "music3.mp3", "music4.mp3", "music5.mp3"]; // one per page
// ======================

const $ = s => document.querySelectorAll(s);
const pages = $('.page');
const rand = n => Math.random() * n;
let current = 0, audio = null, playing = -1;

$('.name').forEach(e => e.textContent = HER_NAME || "beautiful soul");

// stars
for (let i = 0; i < 70; i++) {
  const s = document.createElement('i');
  s.style.cssText = `left:${rand(100)}%;top:${rand(100)}%;animation-delay:${rand(2)}s`;
  document.getElementById('sky').append(s);
}

// flowers: drawn so the stem always meets the bloom
['#ff5d8f', '#c77dff', '#ffd60a', '#ff4d6d', '#ffffff'].forEach((color, i) => {
  const y = i === 2 ? 25 : 45 + (i % 2) * 15;
  const petals = [0, 45, 90, 135, 180, 225, 270, 315].map(a =>
    `<ellipse cx="30" cy="${y - 13}" rx="7" ry="13" fill="${color}" transform="rotate(${a} 30 ${y})"/>`).join('');
  document.getElementById('garden').insertAdjacentHTML('beforeend',
    `<svg class="flower" viewBox="0 0 60 130" data-delay="${.4 + i * .35}">
      <path d="M30 ${y}V130" stroke="#8be05a" stroke-width="5"/>
      <path d="M30 110Q8 108 6 88Q28 90 30 110M30 100Q52 98 54 78Q32 80 30 100" fill="#6fcf4a"/>
      ${petals}<circle cx="30" cy="${y}" r="9" fill="${i === 2 ? '#7a4a12' : '#ffb703'}"/>
    </svg>`);
});

// videos: always playing and looping (muted, so the browser allows autoplay)
const playVideos = () => $('video').forEach(v => { v.muted = true; v.play().catch(() => {}); });
$('video').forEach((v, i) => {
  v.querySelector('source:last-child').onerror = () => v.parentElement.textContent = `🎬 Add video${i + 1}.webm here`;
});
playVideos();
document.addEventListener('click', playVideos);
document.addEventListener('visibilitychange', playVideos);

// music: starts after the first tap (browser rule)
function playMusic() {
  if (playing === current) return;
  if (audio) audio.pause();
  playing = current;
  audio = new Audio(MUSIC[current]);
  audio.loop = true;
  audio.play().catch(() => { playing = -1; });
}

function show(n) {
  pages[current].classList.remove('on');
  current = n;
  pages[n].classList.add('on');
  pages[n].scrollTop = 0;
  for (let i = 0; i < 3; i++) setTimeout(burst, i * 250);
  if (n === 1) $('.flower').forEach(f => {
    f.style.animation = 'none';
    f.offsetHeight; // restart
    f.style.animation = '';
    f.style.animationDelay = f.dataset.delay + 's';
  });
}

pages.forEach((p, i) => {
  p.querySelector('button:not(.reveal):not(.wake)').onclick = () => show((i + 1) % pages.length);
});
document.querySelector('.reveal').onclick = e => {
  document.querySelector('.secret').hidden = false;
  e.target.hidden = true;
  for (let i = 0; i < 16; i++) heart(i * 150);
};
// first tap anywhere: the moon wakes up, fireworks start and the music plays
document.addEventListener('click', () => {
  playMusic();
  if (!pages[0].classList.contains('asleep')) return;
  pages[0].classList.remove('asleep');
  for (let i = 0; i < 6; i++) setTimeout(burst, i * 300);
  for (let i = 0; i < 20; i++) heart(i * 120);
});

function heart(delay) {
  setTimeout(() => {
    const h = document.createElement('span');
    h.className = 'float-heart';
    h.textContent = ['💖', '🌸', '✨', '🌻'][Math.floor(rand(4))];
    h.style.cssText = `left:${rand(95)}%;font-size:${18 + rand(18)}px`;
    document.body.append(h);
    setTimeout(() => h.remove(), 6000);
  }, delay);
}

// fireworks on the last page
const canvas = document.getElementById('fx'), ctx = canvas.getContext('2d');
let sparks = [], last = 0;
function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
addEventListener('resize', resize);
resize();

function burst(x = rand(canvas.width), y = rand(canvas.height * .6), count = 60) {
  const hue = rand(360);
  for (let i = 0; i < count; i++) {
    const a = i / count * Math.PI * 2, v = 1 + rand(3);
    sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 70, hue });
  }
}

(function loop(t = 0) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (current === 4 && t - last > 700) { burst(); last = t; }
  sparks = sparks.filter(s => s.life-- > 0);
  sparks.forEach(s => {
    s.x += s.vx; s.y += s.vy; s.vy += .03;
    ctx.fillStyle = `hsla(${s.hue},100%,70%,${s.life / 70})`;
    ctx.fillRect(s.x, s.y, 3, 3);
  });
  requestAnimationFrame(loop);
})();

// sparkles wherever she taps
addEventListener('pointerdown', e => burst(e.clientX, e.clientY, 18));

// balloons on the last page, hearts on the others
setInterval(() => {
  const h = document.createElement('span');
  h.className = 'float-heart';
  h.textContent = current === 4 ? '🎈' : ['💖', '✨', '🌸' , '🌻'][Math.floor(rand(4))];
  h.style.cssText = `left:${rand(90)}%;font-size:${current === 4 ? 36 + rand(20) : 14 + rand(14)}px`;
  document.body.append(h);
  setTimeout(() => h.remove(), 6000);
}, 900);
