
// แก้ไขข้อความและรูปภาพของคุณตรงนี้ได้เลย
// =========================================
const CONFIG = {
  photoUrl: 'https://i.postimg.cc/BQ544vVv/dee818a12c7a4d3aa6b28ec2d6314ca2.webp',
  title: 'ข้ามปีไปด้วยกันแล้วน้าาา 🎉',
  body: 'ขอบคุณทะเล แล้วก็ขอบคุณความกล้าของทะเลขอบคุณมากๆที่เข้ามาในชีวิตแจน มีทะเลแล้วแจนไม่เหงา ไม่มีเวลาให้เบื่อเลย ขอบคุณที่คอยรับฟังในหลายๆเรื่อง ขอบคุณที่เข้ามาเปลี่ยนความคิดแจนในเรื่องความรัก ขอบคุณที่เข้ามาทำให้แจนมีความสุข ยิ้มเยอะๆ ขอให้มีแต่ความสุขความสบายใจ ขอให้ทุกความเหนื่อย ทุกความเศร้าหายไปกับปีนี้นะ ปีหน้าขอให้เราเริ่มต้นใหม่ด้วยกันอย่างสวยงาม ไม่ค่อยบอกรักไม่ได้แปลว่าไม่รักนะ🫶🏻',
  closing: 'รักเธอที่สุดเลย',
  sender: 'จาก Jan',
};

const $ = (id) => document.getElementById(id);

function showScreen(id) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.add('hidden'));
  $(id).classList.remove('hidden');
}

// =========================================
// 1) ระบบพลุ (Canvas Fireworks)
// =========================================
const fxCanvas = $('fx-canvas');
const fxCtx = fxCanvas.getContext('2d');
let rockets = [];
let particles = [];
let fireworksOn = false;

function resizeFx() {
  fxCanvas.width = window.innerWidth;
  fxCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeFx);
resizeFx();

function launchRocket() {
  rockets.push({
    x: Math.random() * fxCanvas.width * 0.8 + fxCanvas.width * 0.1,
    y: fxCanvas.height + 10,
    vx: (Math.random() - 0.5) * 1.4,
    vy: -(Math.random() * 4 + 8.5),
    targetY: Math.random() * fxCanvas.height * 0.35 + fxCanvas.height * 0.1,
    hue: Math.random() * 360,
  });
}

function explode(x, y, hue) {
  const count = 46;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.15;
    const speed = Math.random() * 3.8 + 1.2;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      decay: Math.random() * 0.015 + 0.012,
      hue: hue + (Math.random() * 30 - 15),
    });
  }
}

function animateFx() {
  if (fireworksOn) {
    // ใช้ destination-out เพื่อให้เห็นพื้นหลังไล่สีม่วงน้ำเงินทะลุพลุ
    fxCtx.globalCompositeOperation = 'destination-out';
    fxCtx.fillStyle = 'rgba(0, 0, 0, 0.2)';
    fxCtx.fillRect(0, 0, fxCanvas.width, fxCanvas.height);
    fxCtx.globalCompositeOperation = 'lighter';

    if (Math.random() < 0.055) launchRocket();

    rockets = rockets.filter((r) => {
      r.x += r.vx;
      r.y += r.vy;
      r.vy += 0.08;
      fxCtx.fillStyle = `hsl(${r.hue}, 100%, 75%)`;
      fxCtx.beginPath();
      fxCtx.arc(r.x, r.y, 2.5, 0, Math.PI * 2);
      fxCtx.fill();
      if (r.y <= r.targetY || r.vy >= 0) {
        explode(r.x, r.y, r.hue);
        return false;
      }
      return true;
    });

    particles = particles.filter((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.045;
      p.alpha -= p.decay;
      if (p.alpha <= 0) return false;
      fxCtx.fillStyle = `hsla(${p.hue}, 100%, 72%, ${p.alpha})`;
      fxCtx.beginPath();
      fxCtx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
      fxCtx.fill();
      return true;
    });
  }
  requestAnimationFrame(animateFx);
}
animateFx();

// =========================================
// 2) ลำดับการเปลี่ยนฉาก (กดหน้าแรก -> นับถอยหลัง -> พลุ)
// =========================================
$('start-btn').addEventListener('click', () => {
    const bgm = $('bgm');
  bgm.volume = 0.5; // ความดัง 0.1 (เบา) ถึง 1.0 (ดังสุด)
  bgm.play().catch(() => {});
  showScreen('screen-countdown');
  let n = 3;
  const el = $('count-num');
  el.textContent = n;

  const timer = setInterval(() => {
    n--;
    if (n > 0) {
      el.textContent = n;
      el.style.animation = 'none';
      void el.offsetWidth; // รีเซ็ตอนิเมชันตัวเลข
      el.style.animation = 'pop 0.9s ease';
    } else {
      clearInterval(timer);
      fireworksOn = true;
      showScreen('screen-hero');
      launchRocket();
      setTimeout(() => launchRocket(), 450);
      setTimeout(() => $('open-card-btn').classList.add('show'), 2200);
    }
  }, 1000);
});

$('open-card-btn').addEventListener('click', () => {
  showScreen('screen-puzzle');
  initPuzzle();
});

// =========================================
// 3) มินิเกมจิ๊กซอว์ 3x3 (ตัดขอบโค้งตัวต่อจริง)
// =========================================
const hEdges = [[1, -1, 1], [-1, 1, -1]];
const vEdges = [[1, -1], [-1, 1], [1, -1]];

function getEdges(r, c) {
  return {
    top: r === 0 ? 0 : -hEdges[r - 1][c],
    bottom: r === 2 ? 0 : hEdges[r][c],
    left: c === 0 ? 0 : -vEdges[r][c - 1],
    right: c === 2 ? 0 : vEdges[r][c],
  };
}

function drawEdge(ctx, x1, y1, x2, y2, dir, tabSize) {
  if (dir === 0) {
    ctx.lineTo(x2, y2);
    return;
  }
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const nx = (dy / len) * dir * tabSize;
  const ny = (-dx / len) * dir * tabSize;
  const p = (t, n) => [x1 + dx * t + nx * n, y1 + dy * t + ny * n];

  ctx.lineTo(...p(0.35, 0));
  ctx.bezierCurveTo(...p(0.43, 0), ...p(0.33, 0.65), ...p(0.40, 0.85));
  ctx.bezierCurveTo(...p(0.45, 1.08), ...p(0.55, 1.08), ...p(0.60, 0.85));
  ctx.bezierCurveTo(...p(0.67, 0.65), ...p(0.57, 0), ...p(0.65, 0));
  ctx.lineTo(x2, y2);
}

function tracePiecePath(ctx, x, y, w, h, edges, tabSize) {
  ctx.beginPath();
  ctx.moveTo(x, y);
  drawEdge(ctx, x, y, x + w, y, edges.top, tabSize);
  drawEdge(ctx, x + w, y, x + w, y + h, edges.right, tabSize);
  drawEdge(ctx, x + w, y + h, x, y + h, edges.bottom, tabSize);
  drawEdge(ctx, x, y + h, x, y, edges.left, tabSize);
  ctx.closePath();
}

let sourceCanvas = document.createElement('canvas');
let order = [];
let selectedSlot = null;
let puzzleLocked = false;
let pieceW, pieceH, boardW, boardH, tabSize, pad;

function drawSamplePhoto(ctx, w, h) {
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#5a6fa8');
  sky.addColorStop(0.55, '#e8a8a8');
  sky.addColorStop(1, '#f4d6b3');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = '#fff5cc';
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.44, h * 0.14, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#3b3c6e';
  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.lineTo(0, h * 0.68);
  ctx.quadraticCurveTo(w * 0.25, h * 0.5, w * 0.5, h * 0.68);
  ctx.quadraticCurveTo(w * 0.78, h * 0.48, w, h * 0.7);
  ctx.lineTo(w, h);
  ctx.fill();

  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.font = `bold ${Math.round(h * 0.11)}px Itim, sans-serif`;
  ctx.textAlign = 'center';
  ctx.fillText('ใส่รูปคู่ของคุณตรงนี้', w / 2, h * 0.85);
}

function initPuzzle() {
  boardW = Math.min(390, Math.floor(window.innerWidth * 0.86));
  pieceW = Math.floor(boardW / 3);
  pieceH = Math.floor((boardW * 0.68) / 3);
  boardW = pieceW * 3;
  boardH = pieceH * 3;
  tabSize = Math.min(pieceW, pieceH) * 0.23;
  pad = Math.ceil(tabSize * 1.25);

  sourceCanvas.width = boardW;
  sourceCanvas.height = boardH;
  const sCtx = sourceCanvas.getContext('2d');

  const startBoard = () => {
    order = [0, 1, 2, 3, 4, 5, 6, 7, 8];
    do {
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
    } while (order.every((v, i) => v === i));

    selectedSlot = null;
    puzzleLocked = false;
    renderPuzzle();
  };

  if (CONFIG.photoUrl.trim()) {
    const img = new Image();
    img.onload = () => {
      const ir = img.width / img.height;
      const br = boardW / boardH;
      let sx = 0, sy = 0, sw = img.width, sh = img.height;
      if (ir > br) {
        sw = img.height * br;
        sx = (img.width - sw) / 2;
      } else {
        sh = img.width / br;
        sy = (img.height - sh) / 2;
      }
      sCtx.drawImage(img, sx, sy, sw, sh, 0, 0, boardW, boardH);
      startBoard();
    };
    img.onerror = () => {
      drawSamplePhoto(sCtx, boardW, boardH);
      startBoard();
    };
    img.src = CONFIG.photoUrl;
  } else {
    drawSamplePhoto(sCtx, boardW, boardH);
    startBoard();
  }
}

function renderPuzzle() {
  const board = $('puzzle-board');
  board.innerHTML = '';
  board.style.gridTemplateColumns = `repeat(3, ${pieceW}px)`;
  board.style.gridTemplateRows = `repeat(3, ${pieceH}px)`;

  order.forEach((origIdx, slotIdx) => {
    const origR = Math.floor(origIdx / 3);
    const origC = origIdx % 3;

    const slot = document.createElement('div');
    slot.className = 'piece-slot' + (selectedSlot === slotIdx ? ' selected' : '');

    const c = document.createElement('canvas');
    c.width = pieceW + pad * 2;
    c.height = pieceH + pad * 2;
    c.style.left = `-${pad}px`;
    c.style.top = `-${pad}px`;

    const ctx = c.getContext('2d');
    ctx.save();
    tracePiecePath(ctx, pad, pad, pieceW, pieceH, getEdges(origR, origC), tabSize);
    ctx.clip();
    ctx.drawImage(sourceCanvas, pad - origC * pieceW, pad - origR * pieceH);
    ctx.restore();

    tracePiecePath(ctx, pad, pad, pieceW, pieceH, getEdges(origR, origC), tabSize);
    ctx.strokeStyle = selectedSlot === slotIdx ? '#ffd166' : 'rgba(255,255,255,0.55)';
    ctx.lineWidth = selectedSlot === slotIdx ? 2.5 : 1.5;
    ctx.stroke();

    slot.appendChild(c);
    slot.addEventListener('click', () => onSlotTap(slotIdx));
    board.appendChild(slot);
  });
}

function onSlotTap(slotIdx) {
  if (puzzleLocked) return;
  if (selectedSlot === null) {
    selectedSlot = slotIdx;
    renderPuzzle();
    return;
  }
  if (selectedSlot === slotIdx) {
    selectedSlot = null;
    renderPuzzle();
    return;
  }
  // สลับตำแหน่ง 2 ชิ้น
  [order[selectedSlot], order[slotIdx]] = [order[slotIdx], order[selectedSlot]];
  selectedSlot = null;
  renderPuzzle();

  if (order.every((v, i) => v === i)) {
    puzzleLocked = true;
    setTimeout(openFinalCard, 600);
  }
}

// =========================================
// 4) การ์ดโพลารอยด์ + พิมพ์ข้อความทีละตัว
// =========================================
function openFinalCard() {
  const pCanvas = $('polaroid-canvas');
  pCanvas.width = boardW;
  pCanvas.height = boardH;
  pCanvas.getContext('2d').drawImage(sourceCanvas, 0, 0);

  showScreen('screen-card');
  startTyping();
}

function typeLine(el, text, speed) {
  return new Promise((resolve) => {
    el.textContent = '';
    const chars = Array.from(text); // รองรับอีโมจิไม่ขาดครึ่ง
    let i = 0;
    const tick = () => {
      if (i < chars.length) {
        el.textContent += chars[i++];
        setTimeout(tick, speed);
      } else {
        resolve();
      }
    };
    tick();
  });
}

async function startTyping() {
  await typeLine($('letter-title'), CONFIG.title, 55);
  await typeLine($('letter-body'), CONFIG.body, 38);
  await typeLine($('letter-closing'), CONFIG.closing, 50);
  await typeLine($('letter-sender'), CONFIG.sender, 70);
}
