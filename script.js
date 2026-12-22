const canvas = document.getElementById('network');
const ctx = canvas.getContext('2d');
let width, height, particles = [], mouse = { x: -1000, y: -1000 };
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth; height = window.innerHeight;
  canvas.width = width * dpr; canvas.height = height * dpr;
  canvas.style.width = width + 'px'; canvas.style.height = height + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const count = Math.min(95, Math.floor(width * height / 14500));
  particles = Array.from({length: count}, () => ({
    x: Math.random() * width, y: Math.random() * height,
    vx: (Math.random() - .5) * .32, vy: (Math.random() - .5) * .32,
    r: Math.random() * 1.6 + .6
  }));
}
function draw() {
  ctx.clearRect(0, 0, width, height);
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    if (!reducedMotion) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;
      const dx = mouse.x - p.x, dy = mouse.y - p.y, d = Math.hypot(dx, dy);
      if (d < 125 && d > 0) { p.x -= dx / d * .35; p.y -= dy / d * .35; }
    }
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(164,145,255,.7)'; ctx.fill();
    for (let j = i + 1; j < particles.length; j++) {
      const q = particles[j], dist = Math.hypot(p.x - q.x, p.y - q.y);
      if (dist < 115) {
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
        ctx.strokeStyle = `rgba(125,143,235,${(1 - dist / 115) * .18})`;
        ctx.lineWidth = .7; ctx.stroke();
      }
    }
  }
  if (!reducedMotion) requestAnimationFrame(draw);
}
window.addEventListener('resize', resize);
window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
window.addEventListener('mouseout', e => { if (!e.relatedTarget) mouse = {x:-1000,y:-1000}; });
resize(); draw();

const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
toggle.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));
