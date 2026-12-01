// Ilustración botánica dibujada localmente para funcionar también sin conexión.
const ctx = document.querySelector('#botanica').getContext('2d');
const tau = Math.PI * 2;
function ellipse(x, y, rx, ry, tilt, color, width) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, tilt, 0, tau);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}
function orb(x, y, r, colors) {
  const gradient = ctx.createRadialGradient(x - r * .32, y - r * .42, 0, x, y, r);
  for (const [stop, color] of colors) gradient.addColorStop(stop, color);
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, tau);
  ctx.fill();
}
function leaf(x, y, length, width, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  const surface = ctx.createLinearGradient(0, -width, 0, width);
  for (const [stop, color] of [[0, '#e0ff96'], [.23, '#b6f05d'], [.49, '#75c543'], [.51, '#438f3d'], [.82, '#398f4b'], [1, '#194e3b']]) surface.addColorStop(stop, color);
  ctx.fillStyle = surface;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(length * .22, -width * .76, length * .51, -width * 1.15, length, -width * .27);
  ctx.bezierCurveTo(length * .74, width * .45, length * .33, width * 1.23, 0, 0);
  ctx.fill();
  ctx.save();
  ctx.clip();
  for (let j = 1; j < 23; j++) {
    const t = j / 24;
    const mid = -width * .27 * t * t;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(length * t, mid);
      ctx.quadraticCurveTo(length * (t + .08), mid + side * width * .3, length * (t + .19), mid + side * width * (.53 + .4 * Math.sin(Math.PI * t)));
      ctx.strokeStyle = 'rgba(229,255,161,.32)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }
  ctx.restore();
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(length * .52, 0, length, -width * .27);
  ctx.strokeStyle = '#d6f694'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
}
const glass = [[0, '#c5ffff24'], [.52, '#8cd8c512'], [.78, '#95fdd120'], [.89, '#9afde542'], [.97, '#cbfff38c'], [1, '#a7efd835']];
ellipse(455, 566, 185, 19, 0, '#96f4b32b', 2);
ellipse(455, 552, 140, 12, 0, '#c9ffc046', 2);
ellipse(478, 335, 314, 108, -.39, '#bdf9cb69', 2);
orb(450, 332, 217, glass);
ellipse(450, 332, 217, 217, 0, '#d9fff8bc', 2);
ctx.beginPath(); ctx.moveTo(420, 515); ctx.bezierCurveTo(402, 420, 469, 340, 475, 225);
ctx.strokeStyle = '#88be57'; ctx.lineWidth = 7; ctx.stroke();
leaf(426, 419, 149, 43, -2.53); leaf(444, 367, 177, 49, -.55);
leaf(463, 309, 128, 39, -2.44); leaf(472, 270, 112, 33, -.68);
leaf(475, 237, 92, 25, -1.28);
ctx.save(); ctx.translate(450, 332); ctx.rotate(-.52);
ctx.beginPath(); ctx.ellipse(0, 0, 204, 205, 0, 3.58, 4.87);
ctx.lineWidth = 7; ctx.strokeStyle = '#efffffb3'; ctx.shadowColor = 'white'; ctx.shadowBlur = 12; ctx.stroke(); ctx.restore();
ctx.beginPath(); ctx.ellipse(478, 335, 314, 108, -.39, 0, Math.PI); ctx.strokeStyle = '#bcffbcbb'; ctx.lineWidth = 2; ctx.stroke();
for (const [x, y, r] of [[183, 240, 24], [697, 436, 32], [643, 129, 14], [239, 480, 9], [706, 235, 6], [309, 143, 8]]) {
  orb(x, y, r, [[0, '#effff6cc'], [.18, '#ceffe584'], [.62, '#77cdb624'], [.9, '#a6e1cc95'], [1, '#cdffe4aa']]);
}
const links = [...document.querySelectorAll('nav a')];
function highlight() {
  const current = links.filter(link => document.querySelector(link.hash).getBoundingClientRect().top <= window.innerHeight * .4).pop() || links[0];
  for (const link of links) {
    if (link === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', highlight, { passive: true });
highlight();
