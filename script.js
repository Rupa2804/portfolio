// Greeting that follows the visitor's clock
const hour = new Date().getHours();
document.getElementById("greeting").textContent =
  hour < 12 ? "Good Morning!!" : hour < 18 ? "Good Afternoon!!" : "Good Evening!!";

// Split the name into letters so each one can hop on hover
const nameEl = document.getElementById("name");
const words = nameEl.textContent.split(" ");
nameEl.textContent = "";
words.forEach((word, w) => {
  if (w) nameEl.append(" ");
  const group = document.createElement("b"); // keeps a word on one line
  [...word].forEach((letter, i) => {
    const s = document.createElement("span");
    s.textContent = letter;
    if (i === 0) s.className = "cap";
    group.append(s);
  });
  nameEl.append(group);
});

// Drifting network of dots behind the page
const net = document.getElementById("network");
const ctx = net.getContext("2d");
const still = matchMedia("(prefers-reduced-motion: reduce)");
const REACH = 150;
let dots = [], frame;

function resize() {
  const widthChanged = net.width !== innerWidth;
  net.width = innerWidth;
  net.height = innerHeight;
  // Phones change height as the address bar hides; keep the dots then
  if (widthChanged || !dots.length) {
    dots = Array.from({ length: Math.min(90, Math.round(innerWidth * innerHeight / 14000)) }, () => ({
      x: Math.random() * net.width, y: Math.random() * net.height,
      vx: (Math.random() - .5) * .5, vy: (Math.random() - .5) * .5,
      r: 1 + Math.random() * 1.5,
    }));
  }
  draw();
}
function draw() {
  ctx.clearRect(0, 0, net.width, net.height);
  dots.forEach((a, i) => {
    ctx.fillStyle = "rgba(255,255,255,.5)";
    ctx.beginPath();
    ctx.arc(a.x, a.y, a.r, 0, 7);
    ctx.fill();
    for (let j = i + 1; j < dots.length; j++) {
      const b = dots[j], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < REACH) {
        ctx.strokeStyle = `rgba(255,255,255,${.3 * (1 - d / REACH)})`;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
    }
  });
}
function tick() {
  dots.forEach(p => {
    p.x = (p.x + p.vx + net.width) % net.width;
    p.y = (p.y + p.vy + net.height) % net.height;
  });
  draw();
  frame = requestAnimationFrame(tick);
}
function motion() {
  cancelAnimationFrame(frame);
  if (!still.matches) tick();
}
addEventListener("resize", resize);
still.addEventListener("change", motion);
resize();
motion();
