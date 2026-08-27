/* ============================================================
   Arcade — three small games:
   1. Debug Dash  — canvas endless runner, jump over bugs
   2. Speed Coder — typing speed test with real code snippets
   3. Memory Match — flip-card pairs game
   ============================================================ */

(function () {
  /* ---------------- Tab switching ---------------- */
  const tabs = document.querySelectorAll(".arcade-tab-btn");
  const panels = document.querySelectorAll(".arcade-panel");
  if (tabs.length) {
    tabs[0].classList.add("active");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        const game = tab.dataset.game;
        panels.forEach((p) => p.classList.toggle("hidden", p.dataset.gamePanel !== game));
        if (game === "memory" && !window.__mmInit) initMemoryMatch();
      });
    });
  }

  /* ============================================================
     1. DEBUG DASH
     ============================================================ */
  (function debugDash() {
    const canvas = document.getElementById("dd-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const overlay = document.getElementById("dd-overlay");
    const startBtn = document.getElementById("dd-start");
    const scoreEl = document.getElementById("dd-score");
    const bestEl = document.getElementById("dd-best");

    const BEST_KEY = "dd_best_score";
    let best = Number(localStorage.getItem(BEST_KEY) || 0);
    bestEl.textContent = best;

    let W = canvas.width, H = canvas.height;
    const groundY = H - 40;

    let player, obstacles, speed, score, raf, running, gravityPull;

    function reset() {
      player = { x: 70, y: groundY - 34, w: 30, h: 34, vy: 0, jumping: false };
      obstacles = [];
      speed = 5.5;
      gravityPull = 0.85;
      score = 0;
      running = true;
    }

    function spawnObstacle() {
      const h = 26 + Math.random() * 20;
      obstacles.push({ x: W + 20, y: groundY - h, w: 22, h, hue: Math.random() > 0.5 ? "#ff5f7a" : "#3a8fff" });
    }

    let spawnTimer = 0;
    function update() {
      if (!running) return;
      score += 1;
      speed += 0.0025;

      player.vy += gravityPull;
      player.y += player.vy;
      if (player.y > groundY - player.h) {
        player.y = groundY - player.h;
        player.vy = 0;
        player.jumping = false;
      }

      spawnTimer -= 1;
      if (spawnTimer <= 0) {
        spawnObstacle();
        spawnTimer = Math.max(38, 80 - speed * 3) + Math.random() * 30;
      }

      obstacles.forEach((o) => (o.x -= speed));
      obstacles = obstacles.filter((o) => o.x + o.w > -10);

      for (const o of obstacles) {
        if (
          player.x < o.x + o.w &&
          player.x + player.w > o.x &&
          player.y < o.y + o.h &&
          player.y + player.h > o.y
        ) {
          return gameOver();
        }
      }

      draw();
      raf = requestAnimationFrame(update);
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      // ground
      ctx.strokeStyle = "rgba(212,255,58,0.3)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(W, groundY);
      ctx.stroke();

      // player (terminal cursor block)
      ctx.fillStyle = "#d4ff3a";
      ctx.shadowColor = "#d4ff3a";
      ctx.shadowBlur = 12;
      ctx.fillRect(player.x, player.y, player.w, player.h);
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#0a0a0a";
      ctx.font = "16px monospace";
      ctx.fillText(">_", player.x + 3, player.y + 22);

      // obstacles (bugs)
      obstacles.forEach((o) => {
        ctx.fillStyle = o.hue;
        ctx.beginPath();
        ctx.roundRect(o.x, o.y, o.w, o.h, 6);
        ctx.fill();
        ctx.fillStyle = "#0a0a0a";
        ctx.font = "12px monospace";
        ctx.fillText("!", o.x + o.w / 2 - 3, o.y + o.h / 2 + 4);
      });

      scoreEl.textContent = Math.floor(score / 10);
    }

    function jump() {
      if (!running) return;
      if (!player.jumping) {
        player.vy = -14.5;
        player.jumping = true;
      }
    }

    function gameOver() {
      running = false;
      cancelAnimationFrame(raf);
      const finalScore = Math.floor(score / 10);
      if (finalScore > best) {
        best = finalScore;
        localStorage.setItem(BEST_KEY, best);
        bestEl.textContent = best;
      }
      overlay.classList.remove("hidden-overlay");
      overlay.innerHTML = `
        <p class="font-display text-2xl mb-2">Game over</p>
        <p class="text-neutral-400 text-sm mb-1">Score: <span class="text-[var(--accent)]">${finalScore}</span></p>
        <p class="text-neutral-500 text-xs mb-5">Best: ${best}</p>
        <button id="dd-start" class="magnetic px-5 py-2.5 rounded-full bg-[var(--accent)] text-black font-mono text-xs">play again</button>`;
      document.getElementById("dd-start").addEventListener("click", startGame);
    }

    function startGame() {
      overlay.classList.add("hidden-overlay");
      reset();
      draw();
      raf = requestAnimationFrame(update);
    }

    startBtn?.addEventListener("click", startGame);
    canvas.addEventListener("click", jump);
    window.addEventListener("keydown", (e) => {
      if (e.code === "Space" && !overlay.classList.contains("hidden-overlay")) {
        e.preventDefault();
        startGame();
      } else if (e.code === "Space") {
        e.preventDefault();
        jump();
      }
    });
    canvas.addEventListener("touchstart", (e) => { e.preventDefault(); jump(); }, { passive: false });
  })();

  /* ============================================================
     2. SPEED CODER
     ============================================================ */
  (function speedCoder() {
    const snippetEl = document.getElementById("sc-snippet");
    const inputEl = document.getElementById("sc-input");
    if (!snippetEl || !inputEl) return;
    const wpmEl = document.getElementById("sc-wpm");
    const accEl = document.getElementById("sc-acc");
    const timeEl = document.getElementById("sc-time");
    const bestEl = document.getElementById("sc-best");
    const resetBtn = document.getElementById("sc-reset");

    const BEST_KEY = "sc_best_wpm";
    let best = Number(localStorage.getItem(BEST_KEY) || 0);
    bestEl.textContent = best;

    const snippets = [
      "const build = (idea) => ship(idea, { fast: true, clean: true });",
      "function debounce(fn, delay) { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), delay); }; }",
      "app.get('/api/projects', async (req, res) => res.json(await Project.find()));",
      "export const useTheme = () => useContext(ThemeContext);",
      "const isEven = (n) => n % 2 === 0;",
      "SELECT id, title FROM projects WHERE published = true ORDER BY year DESC;",
      "git commit -m 'feat: add live build animation to hero'",
      "const sum = arr.reduce((total, n) => total + n, 0);",
    ];

    let current = "";
    let startTime = null;
    let timerInterval = null;

    function pickSnippet() {
      current = snippets[Math.floor(Math.random() * snippets.length)];
      snippetEl.textContent = current;
      inputEl.value = "";
      startTime = null;
      wpmEl.textContent = "0";
      accEl.textContent = "100%";
      timeEl.textContent = "0.0s";
      clearInterval(timerInterval);
      inputEl.disabled = false;
      inputEl.focus();
    }

    function computeAccuracy(typed) {
      let correct = 0;
      for (let i = 0; i < typed.length; i++) if (typed[i] === current[i]) correct++;
      return typed.length ? Math.round((correct / typed.length) * 100) : 100;
    }

    inputEl.addEventListener("input", () => {
      const typed = inputEl.value;
      if (!startTime) {
        startTime = Date.now();
        timerInterval = setInterval(() => {
          timeEl.textContent = ((Date.now() - startTime) / 1000).toFixed(1) + "s";
        }, 100);
      }
      accEl.textContent = computeAccuracy(typed) + "%";

      if (typed === current) {
        clearInterval(timerInterval);
        const elapsedMin = (Date.now() - startTime) / 60000;
        const words = current.length / 5;
        const wpm = Math.round(words / Math.max(elapsedMin, 0.01));
        wpmEl.textContent = wpm;
        timeEl.textContent = ((Date.now() - startTime) / 1000).toFixed(1) + "s";
        inputEl.disabled = true;
        if (wpm > best) {
          best = wpm;
          localStorage.setItem(BEST_KEY, best);
          bestEl.textContent = best;
        }
      }
    });

    resetBtn?.addEventListener("click", pickSnippet);
    pickSnippet();
  })();

  /* ============================================================
     3. MEMORY MATCH  (lazy-inited on first tab click)
     ============================================================ */
  window.initMemoryMatch = function initMemoryMatch() {
    window.__mmInit = true;
    const grid = document.getElementById("mm-grid");
    if (!grid) return;
    const movesEl = document.getElementById("mm-moves");
    const timeEl = document.getElementById("mm-time");
    const bestEl = document.getElementById("mm-best");
    const resetBtn = document.getElementById("mm-reset");

    const BEST_KEY = "mm_best_moves";
    let best = Number(localStorage.getItem(BEST_KEY) || 0);
    bestEl.textContent = best || "–";

    const icons = ["⚛️", "🟢", "🔷", "🐘", "🎨", "🚀", "🛠️", "🧠"];
    let cards, flipped, matches, moves, timer, seconds, locked;

    function shuffle(arr) {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    }

    function setup() {
      cards = shuffle([...icons, ...icons]);
      flipped = [];
      matches = 0;
      moves = 0;
      seconds = 0;
      locked = false;
      movesEl.textContent = "0";
      timeEl.textContent = "0s";
      clearInterval(timer);
      timer = setInterval(() => { seconds++; timeEl.textContent = seconds + "s"; }, 1000);

      grid.innerHTML = cards
        .map((icon, i) => `<div class="mm-card" data-idx="${i}" data-icon="${icon}"><span class="mm-face">${icon}</span></div>`)
        .join("");

      grid.querySelectorAll(".mm-card").forEach((el) => el.addEventListener("click", () => flip(el)));
    }

    function flip(el) {
      if (locked || el.classList.contains("flipped") || el.classList.contains("matched")) return;
      el.classList.add("flipped");
      flipped.push(el);

      if (flipped.length === 2) {
        moves++;
        movesEl.textContent = moves;
        const [a, b] = flipped;
        if (a.dataset.icon === b.dataset.icon) {
          a.classList.add("matched");
          b.classList.add("matched");
          flipped = [];
          matches++;
          if (matches === icons.length) finish();
        } else {
          locked = true;
          setTimeout(() => {
            a.classList.remove("flipped");
            b.classList.remove("flipped");
            flipped = [];
            locked = false;
          }, 700);
        }
      }
    }

    function finish() {
      clearInterval(timer);
      if (!best || moves < best) {
        best = moves;
        localStorage.setItem(BEST_KEY, best);
        bestEl.textContent = best;
      }
    }

    resetBtn?.addEventListener("click", setup);
    setup();
  };
})();
