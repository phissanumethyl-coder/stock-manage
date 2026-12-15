/* =========================================================
   xmas-theme.js — ธีมคริสต์มาส สำหรับระบบเบิกผ้าม่าน Sale Meidea
   วิธีใช้: วาง <script src="xmas-theme.js"></script> ไว้ก่อนปิด </body> (หลัง script อื่นทั้งหมด)
   เปิดเองอัตโนมัติ 1 ธ.ค. – 7 ม.ค. (ทดสอบนอกช่วง: window.XMAS_FORCE = true ก่อนโหลด)
   รวมงาน: โครงสร้างปลอดภัย + ไฟกะพริบ + หิมะ interactive + ปุ่มหิมะกระจาย
   ========================================================= */
(function () {
  'use strict';
  var now = new Date(), M = now.getMonth() + 1, D = now.getDate();
  if (!window.XMAS_FORCE && !(M === 12 || (M === 1 && D <= 7))) return;
  if (window.__xmasLoaded) return;
  window.__xmasLoaded = true;


  var LS = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isTouch = matchMedia('(pointer: coarse)').matches;
  var $ = function (s) { return document.querySelector(s); };

  /* ---------------- CSS ---------------- */
  var css = [
  "body.xmas .login-container.vibrant{background:linear-gradient(135deg,#0b3d2e 0%,#145a32 45%,#7a0f1c 100%)!important}",
  "@keyframes xmas-twinkle{0%,100%{opacity:.35;transform:scale(1)}50%{opacity:.95;transform:scale(1.08)}}",
  "body.xmas .v-shape{animation:xmas-twinkle 3s ease-in-out infinite!important;filter:blur(2px)}",
  "body.xmas .v-shape1,body.xmas .v-shape5{background:#ff4d4d!important;box-shadow:0 0 40px #ff4d4d}",
  "body.xmas .v-shape2{background:#ffd700!important;box-shadow:0 0 40px #ffd700;animation-delay:.6s!important}",
  "body.xmas .v-shape3{background:#4caf50!important;box-shadow:0 0 40px #4caf50;animation-delay:1.2s!important}",
  "body.xmas .v-shape4{background:#fff!important;box-shadow:0 0 40px #fff;animation-delay:1.8s!important}",
  "body.xmas .v-shape5{animation-delay:2.4s!important}",

  "body.xmas .login-card{border:2px solid #d4a017!important;position:relative;overflow:visible!important}",
  "body.xmas .vibrant-emblem{background:linear-gradient(135deg,#c8102e,#e53935,#1f7a3a)!important;position:relative;overflow:visible!important;cursor:pointer;user-select:none}",
  "body.xmas .vibrant-title{background:linear-gradient(135deg,#c8102e,#e53935,#d4a017)!important;-webkit-background-clip:text!important;background-clip:text!important;white-space:normal!important}",
  "body.xmas .vibrant-title::before{content:'\\1F384';font-size:.8em;margin-right:6px;-webkit-text-fill-color:initial}",

  "body.xmas .btn-vibrant{background:linear-gradient(135deg,#c8102e 0%,#e53935 45%,#1f7a3a 100%)!important;background-size:180% auto!important;border:none!important;box-shadow:0 6px 20px rgba(200,16,46,.4)!important;position:relative;overflow:visible!important;transition:transform .15s,box-shadow .2s,background-position .4s!important}",
  "body.xmas .btn-vibrant:hover{background-position:right center!important;transform:translateY(-2px)!important;box-shadow:0 10px 30px rgba(212,160,23,.55)!important}",

  ".xmas-santa{position:absolute;top:-24px;right:-20px;width:40px;height:40px;transform:rotate(18deg);pointer-events:none;z-index:3}",
  ".xmas-santa .face{display:block;font-size:34px;line-height:40px;text-align:center}",
  ".xmas-santa .hand{position:absolute;bottom:-8px;font-size:15px;opacity:0;transition:all .35s cubic-bezier(.3,1.5,.6,1)}",
  ".xmas-santa .hand.l{left:3px}",
  ".xmas-santa .hand.r{right:3px;transform:scaleX(-1)}",
  "body.xmas-peek .xmas-santa .hand{opacity:1;bottom:13px}",

  ".xmas-countdown{display:table;margin:10px auto 0;padding:6px 14px;border-radius:999px;background:rgba(200,16,46,.08);color:#a50d26;font-size:13px;text-align:center}",
  ".xmas-countdown b{font-weight:600;color:#c8102e}",

  ".xmas-lights{position:absolute;top:-8px;left:22px;right:22px;height:20px;display:flex;justify-content:space-between;cursor:pointer;z-index:2}",
  ".xmas-lights::before{content:'';position:absolute;top:2px;left:-6px;right:-6px;height:2px;background:#2e4d2e;border-radius:2px}",
  ".xmas-lights span{position:relative;margin-top:3px;width:9px;height:13px;border-radius:50% 50% 45% 45%;background:var(--c);box-shadow:0 0 8px var(--c)}",
  ".xmas-lights.mode-0 span{animation:xmas-twinkle 1.6s ease-in-out infinite;animation-delay:calc(var(--i) * -.37s)}",
  ".xmas-lights.mode-1 span{animation:xmas-chase 1.4s steps(1) infinite;animation-delay:calc(var(--i) * .1s)}",
  "@keyframes xmas-chase{0%{opacity:1}50%{opacity:.15}}",

  ".xmas-canvas{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:10001}",

  ".xmas-snow-toggle{position:fixed;right:16px;bottom:16px;width:44px;height:44px;border-radius:50%;border:none;background:rgba(255,255,255,.9);box-shadow:0 4px 14px rgba(0,0,0,.2);font-size:20px;cursor:pointer;z-index:10002}",
  ".xmas-snow-toggle.off{opacity:.55;filter:grayscale(1)}",
  ".xmas-snow-toggle.hidden{display:none}",

  ".xmas-sleigh{position:fixed;top:14%;left:100vw;font-size:46px;white-space:nowrap;z-index:10002;pointer-events:none;animation:xmas-fly 5s linear forwards}",
  "@keyframes xmas-fly{0%{transform:translate(0,0)}25%{transform:translate(-35vw,-20px)}50%{transform:translate(-70vw,10px)}75%{transform:translate(-105vw,-15px)}100%{transform:translate(calc(-100vw - 320px),0)}}",

  ".xmas-gift-overlay{position:fixed;inset:0;background:rgba(10,30,20,.55);backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;z-index:10000;animation:xmas-fade .3s}",
  ".xmas-gift-overlay.out{opacity:0;transition:opacity .3s}",
  "@keyframes xmas-fade{from{opacity:0}}",
  ".xmas-gift-box{position:relative;background:#fff;border:2px solid #d4a017;border-radius:24px;padding:32px 28px 24px;width:min(340px,88vw);text-align:center;font-family:inherit;box-shadow:0 20px 60px rgba(0,0,0,.3)}",
  ".xmas-gift-close{position:absolute;top:10px;right:12px;border:none;background:none;font-size:18px;color:#888;cursor:pointer}",
  ".xmas-gift-icon{font-size:84px;line-height:1;cursor:pointer;display:inline-block;animation:xmas-wobble 1.2s ease-in-out infinite}",
  "@keyframes xmas-wobble{0%,100%{transform:rotate(0)}20%{transform:rotate(-10deg)}40%{transform:rotate(8deg)}60%{transform:rotate(-5deg)}80%{transform:rotate(3deg)}}",
  ".xmas-gift-hint{margin-top:10px;color:#6e6e73;font-size:14px}",
  ".xmas-gift-msg{display:none;margin-top:14px;font-size:18px;font-weight:500;color:#a50d26;line-height:1.5}",
  ".xmas-gift-ok{display:none;margin:18px auto 0;padding:10px 22px;border:none;border-radius:999px;background:#1f7a3a;color:#fff;font-family:inherit;font-size:15px;cursor:pointer}",
  ".xmas-gift-overlay.opened .xmas-gift-icon{animation:none;transform:scale(1.1)}",
  ".xmas-gift-overlay.opened .xmas-gift-hint{display:none}",
  ".xmas-gift-overlay.opened .xmas-gift-msg,.xmas-gift-overlay.opened .xmas-gift-ok{display:block}",


  "@media (prefers-reduced-motion: reduce){body.xmas .v-shape,.xmas-lights span,.xmas-gift-icon{animation:none!important}}"
  ].join("\n");
  var style = document.createElement('style');
  style.id = 'xmas-style';
  style.textContent = css;
  document.head.appendChild(style);
  document.body.classList.add('xmas');

  var loginPage = $('#loginPage');
  var card = $('.login-card');
  var emblem = $('.vibrant-emblem');
  var loginVisible = function () { return !!loginPage && loginPage.getClientRects().length > 0; };

  /* (เอาต้นคริสต์มาส + garland ขอบบนออกแล้ว) */
  function syncScenery() {}

  /* ---------------- ข้อความต้อนรับ ---------------- */
  var greet = $('.login-logo p');
  if (greet) greet.textContent = 'Merry Christmas & Happy New Year';

  /* ---------------- 1) ซานต้าปิดตาตอนพิมพ์รหัสผ่าน ---------------- */
  if (emblem) {
    var santa = document.createElement('div');
    santa.className = 'xmas-santa';
    santa.innerHTML = '<span class="face">🎅</span><span class="hand l">🧤</span><span class="hand r">🧤</span>';
    emblem.appendChild(santa);
  }
  var pw = $('#loginForm input[type="password"]');
  if (pw) {
    pw.addEventListener('focus', function () { document.body.classList.add('xmas-peek'); });
    pw.addEventListener('blur', function () { document.body.classList.remove('xmas-peek'); });
  }

  /* ---------------- 2) นับถอยหลัง ---------------- */
  var cd = document.createElement('div');
  cd.className = 'xmas-countdown';
  var status = $('#loginStockStatus');
  if (status) status.insertAdjacentElement('afterend', cd);
  else if (card) card.prepend(cd);
  function tick() {
    var n = new Date(), y = n.getFullYear(), m = n.getMonth(), d = n.getDate();
    if (m === 0) { cd.textContent = d === 1 ? 'Happy New Year ' + y + '!' : 'สวัสดีปีใหม่ ' + y; return; }
    if (m === 11 && d === 25) { cd.textContent = 'Merry Christmas!'; return; }
    var isXmas = m === 11 && d < 25;
    var target = isXmas ? new Date(y, 11, 25) : new Date(y + 1, 0, 1);
    var label = isXmas ? 'ถึงคริสต์มาส' : 'ถึงปีใหม่ ' + (y + 1);
    var s = Math.max(0, Math.floor((target - n) / 1000));
    var dd = Math.floor(s / 86400), hh = Math.floor((s % 86400) / 3600), mm = Math.floor((s % 3600) / 60), ss = s % 60;
    cd.innerHTML = 'อีก <b>' + dd + '</b> วัน <b>' + hh + '</b> ชม. <b>' + mm + '</b> นาที <b>' + ss + '</b> วิ ' + label;
  }
  tick();
  setInterval(tick, 1000);

  /* ---------------- canvas: หิมะ + ประกาย + พลุกระดาษ + หิมะขอบปุ่ม ---------------- */
  var cv = document.createElement('canvas');
  cv.className = 'xmas-canvas';
  document.body.appendChild(cv);
  var ctx = cv.getContext('2d');
  var W = 0, H = 0;
  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  addEventListener('resize', resize);

  var MAX_FLAKES = isTouch ? 45 : 110;
  var flakes = [], parts = [];
  var savedSnow = LS.get('xmas-snow');
  var snowOn = savedSnow ? savedSnow === '1' : !reduceMotion;
  var mouse = { x: -9999, y: -9999 };
  addEventListener('pointermove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  document.addEventListener('mouseleave', function () { mouse.x = mouse.y = -9999; });

  function newFlake(anywhere) {
    return { x: Math.random() * W, y: anywhere ? Math.random() * H : -10,
      r: 1 + Math.random() * 2.8, vy: 0.4 + Math.random() * 1.1, vx: 0,
      sway: Math.random() * 6.28, o: 0.4 + Math.random() * 0.6 };
  }

  var SPARK = ['❄', '✨', '⭐', '❅'];
  function burst(x, y, n) {
    n = reduceMotion ? Math.ceil(n / 3) : n;
    for (var i = 0; i < n; i++) {
      var a = Math.random() * Math.PI * 2, sp = 1.5 + Math.random() * 3.5;
      parts.push({ type: 'spark', x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1, life: 1,
        decay: 0.018 + Math.random() * 0.02, ch: SPARK[(Math.random() * SPARK.length) | 0], size: 10 + Math.random() * 12 });
    }
  }
  /* หิมะกระจายตามขอบปุ่ม (ใช้ตอน hover) — เกล็ดหิมะเล็กฟุ้งรอบกรอบปุ่ม */
  function snowEdge(rect, n) {
    n = reduceMotion ? Math.ceil(n / 3) : n;
    for (var i = 0; i < n; i++) {
      var side = Math.random();
      var px, py;
      if (side < 0.5) { px = rect.left + Math.random() * rect.width; py = Math.random() < 0.5 ? rect.top : rect.bottom; }
      else { px = Math.random() < 0.5 ? rect.left : rect.right; py = rect.top + Math.random() * rect.height; }
      var ang = Math.random() * Math.PI * 2, sp = 0.6 + Math.random() * 2.2;
      parts.push({ type: 'spark', x: px, y: py, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 0.6, life: 1,
        decay: 0.02 + Math.random() * 0.025, ch: Math.random() < 0.7 ? '❄' : '❅', size: 8 + Math.random() * 8 });
    }
  }
  var CONF = ['#c8102e', '#ffd700', '#1f7a3a', '#4fc3f7', '#ff6fa8', '#ffffff'];
  function confetti(x, y) {
    var n = reduceMotion ? 40 : 140;
    for (var i = 0; i < n; i++) {
      var a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.3, sp = 4 + Math.random() * 9;
      parts.push({ type: 'conf', x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1,
        decay: 0.006 + Math.random() * 0.006, c: CONF[(Math.random() * CONF.length) | 0],
        w: 6 + Math.random() * 6, h: 3 + Math.random() * 4, rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.3 });
    }
  }

  /* ปุ่มเปิด-ปิดหิมะ */
  var toggle = document.createElement('button');
  toggle.className = 'xmas-snow-toggle';
  toggle.type = 'button';
  toggle.textContent = '❄';
  function syncToggle() {
    toggle.classList.toggle('off', !snowOn);
    toggle.title = snowOn ? 'ปิดหิมะ' : 'เปิดหิมะ';
    toggle.setAttribute('aria-label', toggle.title);
  }
  syncToggle();
  toggle.addEventListener('click', function () {
    snowOn = !snowOn;
    LS.set('xmas-snow', snowOn ? '1' : '0');
    if (!snowOn) flakes.length = 0;
    syncToggle();
  });
  document.body.appendChild(toggle);

  /* หิมะกระจายตามขอบปุ่มเข้าสู่ระบบ ตอน hover (ทุก ~120ms ระหว่าง hover) */
  var loginBtn = $('.btn-vibrant');
  if (loginBtn && !isTouch) {
    var hoverTimer = null;
    loginBtn.addEventListener('mouseenter', function () {
      if (hoverTimer) return;
      var emit = function () { if (loginVisible()) snowEdge(loginBtn.getBoundingClientRect(), 5); };
      emit();
      hoverTimer = setInterval(emit, 120);
    });
    loginBtn.addEventListener('mouseleave', function () {
      if (hoverTimer) { clearInterval(hoverTimer); hoverTimer = null; }
    });
  }

  /* เปลี่ยนไอคอนนำหน้าปุ่มจาก sparkle เป็นเกล็ดหิมะ (เฉพาะถ้าเจอ) ไม่ยุ่งข้อความหลัก */
  function xmasFixBtnIcon() {
    if (!loginBtn) return;
    var t = loginBtn.textContent || '';
    if (t.indexOf('\u2728') !== -1) {
      loginBtn.innerHTML = loginBtn.innerHTML.replace('\u2728', '\u2744');
    }
  }
  xmasFixBtnIcon();
  setTimeout(xmasFixBtnIcon, 1200);

  /* 3) คลิกที่ว่างบนหน้า login แล้วมีประกายแตก */
  document.addEventListener('pointerdown', function (e) {
    if (!loginVisible()) return;
    if (e.target.closest('input,button,select,textarea,a,label,.xmas-lights,.vibrant-emblem')) return;
    burst(e.clientX, e.clientY, 16);
  });

  /* ---------------- 4) ไฟประดับคลิกเปลี่ยนจังหวะ ---------------- */
  if (card) {
    var lights = document.createElement('div');
    lights.className = 'xmas-lights mode-0';
    lights.title = 'คลิกเพื่อเปลี่ยนจังหวะไฟ';
    var colors = ['#ff3b3b', '#ffd700', '#3ddc6a', '#4fc3f7'];
    for (var li = 0; li < 14; li++) {
      var b = document.createElement('span');
      b.style.setProperty('--c', colors[li % 4]);
      b.style.setProperty('--i', li);
      lights.appendChild(b);
    }
    var mode = 0;
    lights.addEventListener('click', function (e) {
      mode = (mode + 1) % 3;
      lights.className = 'xmas-lights mode-' + mode;
      burst(e.clientX, e.clientY, 10);
    });
    card.appendChild(lights);
  }

  /* ---------------- 5) กดโลโก้ 5 ครั้ง → ลากเลื่อนซานต้า ---------------- */
  if (emblem) {
    var clicks = 0, timer;
    emblem.addEventListener('click', function () {
      clicks++;
      emblem.animate([{ transform: 'scale(1)' }, { transform: 'scale(.9)' }, { transform: 'scale(1)' }], { duration: 180 });
      clearTimeout(timer);
      timer = setTimeout(function () { clicks = 0; }, 1500);
      if (clicks >= 5) { clicks = 0; sleigh(); }
    });
  }
  function sleigh() {
    if (document.querySelector('.xmas-sleigh')) return;
    var s = document.createElement('div');
    s.className = 'xmas-sleigh';
    s.textContent = '🦌🦌🛷🎅';
    document.body.appendChild(s);
    var trail = setInterval(function () {
      var r = s.getBoundingClientRect();
      if (r.right > 0) burst(r.right - 10, r.top + r.height / 2, 2);
    }, 90);
    setTimeout(function () { clearInterval(trail); s.remove(); }, 5100);
  }

  /* ---------------- 6) กล่องของขวัญหลัง login (วันละครั้ง) ---------------- */
  var ny = M === 1 ? now.getFullYear() : now.getFullYear() + 1;
  var GREETINGS = [
    'ขอให้ยอดขายผ้าม่านปังทั้งปี ' + ny + '!',
    'ขอให้เบิกสต๊อกครบ ไม่ขาด ไม่เกิน ตลอดปี',
    'ขอให้ลูกค้าเยอะจนเบิกผ้าแทบไม่ทัน',
    'ขอให้ปีใหม่มีแต่เรื่องดีๆ ส่องเข้ามา เหมือนแสงลอดม่าน',
    'ขอให้สุขภาพแข็งแรง ทำงานสนุกทุกวัน',
    'ขอให้ทุกออเดอร์ราบรื่น ไม่มีตีกลับ',
    'Merry Christmas! ขอให้วันนี้เป็นวันที่ดีนะ'
  ];
  function showGift(force) {
    var today = new Date().toDateString();
    if (!force && LS.get('xmas-gift') === today) return;
    if (document.querySelector('.xmas-gift-overlay')) return;
    LS.set('xmas-gift', today);

    var ov = document.createElement('div');
    ov.className = 'xmas-gift-overlay';
    ov.innerHTML =
      '<div class="xmas-gift-box" role="dialog" aria-label="ของขวัญคริสต์มาส">' +
      '<button class="xmas-gift-close" type="button" aria-label="ปิด">✕</button>' +
      '<div class="xmas-gift-icon" role="button" tabindex="0" aria-label="เปิดของขวัญ">🎁</div>' +
      '<div class="xmas-gift-hint">แตะเพื่อเปิดของขวัญ</div>' +
      '<div class="xmas-gift-msg"></div>' +
      '<button class="xmas-gift-ok" type="button">ไปทำงานกันต่อ</button></div>';
    document.body.appendChild(ov);

    var onKey = function (e) { if (e.key === 'Escape') close(); };
    function close() {
      document.removeEventListener('keydown', onKey);
      ov.classList.add('out');
      setTimeout(function () { ov.remove(); }, 300);
    }
    document.addEventListener('keydown', onKey);
    ov.querySelector('.xmas-gift-close').onclick = close;
    ov.querySelector('.xmas-gift-ok').onclick = close;
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });

    var icon = ov.querySelector('.xmas-gift-icon');
    var open = function () {
      if (ov.classList.contains('opened')) return;
      ov.classList.add('opened');
      icon.textContent = '🎉';
      ov.querySelector('.xmas-gift-msg').textContent = GREETINGS[(Math.random() * GREETINGS.length) | 0];
      var r = icon.getBoundingClientRect();
      confetti(r.left + r.width / 2, r.top + r.height / 2);
    };
    icon.addEventListener('click', open);
    icon.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  }
  window.xmasShowGift = function () { showGift(true); };

  var wasLogin = loginVisible();
  setTimeout(function () { if (!loginVisible()) showGift(false); }, 1500);

  /* ---------------- loop หลัก ---------------- */
  var frame = 0;
  function loop() {
    frame++;
    ctx.clearRect(0, 0, W, H);
    var onLogin = loginVisible();

    if (frame % 20 === 0) {
      toggle.classList.toggle('hidden', !onLogin);
      syncScenery();
      if (wasLogin && !onLogin) setTimeout(function () { showGift(false); }, 600);
      wasLogin = onLogin;
    }

    if (snowOn && onLogin) {
      if (flakes.length === 0) for (var k = 0; k < MAX_FLAKES; k++) flakes.push(newFlake(true));
      ctx.fillStyle = '#fff';
      for (var fi = 0; fi < flakes.length; fi++) {
        var f = flakes[fi];
        var dx = f.x - mouse.x, dy = f.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 10000 && d2 > 1) {
          var d = Math.sqrt(d2), force = (1 - d / 100) * 2.2;
          f.vx += (dx / d) * force;
          f.y += (dy / d) * force * 0.6;
        }
        f.vx *= 0.94;
        f.sway += 0.02;
        f.x += f.vx + Math.sin(f.sway) * 0.35;
        f.y += f.vy;
        if (f.y > H + 10 || f.x < -20 || f.x > W + 20) { var nf = newFlake(false); f.x = nf.x; f.y = nf.y; f.r = nf.r; f.vy = nf.vy; f.vx = nf.vx; f.sway = nf.sway; f.o = nf.o; }
        ctx.globalAlpha = f.o;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, 6.283);
        ctx.fill();
      }
    } else if (flakes.length) {
      flakes.length = 0;
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (var pi = parts.length - 1; pi >= 0; pi--) {
      var p = parts[pi];
      p.life -= p.decay;
      if (p.life <= 0 || p.y > H + 40) { parts.splice(pi, 1); continue; }
      ctx.globalAlpha = Math.min(1, p.life * 1.5);
      if (p.type === 'spark') {
        p.vy += 0.06; p.vx *= 0.97; p.x += p.vx; p.y += p.vy;
        ctx.fillStyle = '#fff';
        ctx.font = p.size + 'px sans-serif';
        ctx.fillText(p.ch, p.x, p.y);
      } else {
        p.vy += 0.18; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
