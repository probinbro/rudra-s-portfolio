/* ============================================================
   Rudra Mojumder — Portfolio
   Core data, rendering, and interaction engine
   ============================================================ */

const defaultConfig = {
  hero_name: "Rudra Mojumder",
  hero_title: "websites that make an entrance",
  hero_tagline:
    "Full-stack developer available for hire. I design, build, and ship fast, accessible, thoroughly-animated web experiences — from a static landing page to a full product with a real backend. If you can dream up a site, I can build it.",
  about_text:
    "I'm a web developer with a passion for building interfaces that feel intentional — where every pixel, interaction, and line of code earns its place. I bridge the gap between design and engineering, shipping products that look beautiful and perform flawlessly.",
  cp_text:
    "Beyond web development, I actively participate in competitive programming challenges. I enjoy solving complex algorithmic problems, optimizing for time and space complexity, and competing in contests that sharpen my problem-solving skills.",
  contact_email: "r17.gfx@gmail.com",
  cv_url: "Assets/Rudra_Mojumder_CV.png",
};

const services = [
  {
    icon: "layout-template",
    title: "Frontend Engineering",
    desc: "Pixel-accurate, responsive interfaces built in React, Next.js, or Vue — with the kind of motion design that makes a site feel alive, not just styled.",
    tags: ["React / Next.js", "Tailwind", "GSAP / Framer Motion", "Accessibility"],
  },
  {
    icon: "server",
    title: "Backend & APIs",
    desc: "The part clients don't see but always feel — solid Node.js services, REST/GraphQL APIs, auth, and databases that hold up under real traffic.",
    tags: ["Node.js / Express", "PostgreSQL / MongoDB", "REST & Auth", "Third-party integrations"],
  },
  {
    icon: "layers",
    title: "Full-Stack Product Builds",
    desc: "From a Figma file to a deployed product — I connect design, frontend, and backend into one shippable system instead of three disconnected handoffs.",
    tags: ["Design → Code", "Admin panels", "Dashboards", "E-commerce"],
  },
  {
    icon: "shield-check",
    title: "Deployment & Ongoing Support",
    desc: "Launch day isn't the finish line. I handle hosting, CI/CD, performance tuning, and stick around for fixes, features, and scaling as you grow.",
    tags: ["CI/CD & Hosting", "Core Web Vitals", "SEO", "Maintenance & Support"],
  },
];

const techStack = [
  { icon: "code", label: "React" },
  { icon: "zap", label: "Next.js" },
  { icon: "type", label: "TypeScript" },
  { icon: "server", label: "Node.js" },
  { icon: "wind", label: "Tailwind" },
  { icon: "palette", label: "Figma" },
  { icon: "database", label: "PostgreSQL" },
  { icon: "git-branch", label: "Git" },
];

const projects = [
  { num: "01", title: "Emergency Blood Network", desc: "A platform for connecting blood donors and recipients in emergency situations.", tags: ["React Framework", "MongoDB", "Firebase"], year: "2026", url: "https://blooddonorsearching.pages.dev/", image: "https://i.ibb.co.com/whMGKYxp/Screenshot-2026-08-18-215509.png", type: "website" },
  { num: "02", title: "Tourism Bangladesh", desc: "A platform for promoting tourism in Bangladesh with a focus on user experience and accessibility.", tags: ["JavaScript", "MongoDB", "Firebase"], year: "2026", url: "https://tourism-bangladesh.netlify.app/", image: "https://i.ibb.co.com/FMWrhF6/Screenshot-2026-05-06-210424.png", type: "website" },
  { num: "03", title: "English Janala", desc: "An interactive platform for learning English vocabulary through engaging exercises.", tags: ["JavaScript", "HTML", "TailwindCSS"], year: "2025", url: "https://english-vocabularies-learning-janala.netlify.app/", image: "https://i.ibb.co.com/zWcJthss/Screenshot-2026-05-06-211012.png", type: "website" },
  { num: "04", title: "Mobile Banking", desc: "A secure and user-friendly mobile banking application.", tags: ["JavaScript", "HTML", "TailwindCSS"], year: "2025", url: "https://payooo-mobile-bank-project.netlify.app/", image: "https://i.ibb.co.com/1JfKw563/Screenshot-2026-05-06-211437.png", type: "website" },
  { num: "05", title: "Emergency Services BD", desc: "A platform for connecting users with emergency services in Bangladesh.", tags: ["JavaScript", "HTML", "TailwindCSS"], year: "2025", url: "https://emergency-services-bd.netlify.app/", image: "https://i.ibb.co.com/hRWf75g0/Screenshot-2026-05-06-211333.png", type: "website" },
  { num: "06", title: "Expense Tracker - Mobile App", desc: "A web application for tracking personal expenses and managing budgets effectively.", tags: ["JavaScript", "React native"], year: "2026", url: "https://emergency-services-bd.netlify.app/", image: "https://i.ibb.co.com/67MK6KM3/expensetracker.png", type: "app" },
  { num: "07", title: "Orbric Clothes", desc: "A storefront concept built around fast product browsing and a clean checkout flow.", tags: ["JavaScript", "HTML"], year: "2026", url: "https://therudrabro.github.io/Orbric/", image: "https://i.ibb.co.com/1YFCkVGW/Screenshot-2026-07-24-130358.png", type: "website" },
];

const skills = [
  { name: "Frontend Development", level: 95, tag: "React / Next / Vue" },
  { name: "UI / UX Design", level: 88, tag: "Figma / Design Systems" },
  { name: "Backend & APIs", level: 82, tag: "Node / Postgres / REST" },
  { name: "Animation & Motion", level: 78, tag: "GSAP / Framer Motion" },
  { name: "TypeScript", level: 90, tag: "Types / Generics" },
  { name: "Performance & SEO", level: 85, tag: "Core Web Vitals" },
];

let previewMode = true;
let activeFilter = "all";

/* ---------------- Renderers ---------------- */

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  let filtered = projects.filter((p) => activeFilter === "all" || p.type === activeFilter);
  if (previewMode) filtered = filtered.slice(0, 4);

  grid.innerHTML = filtered
    .map(
      (p) => `
    <a href="${p.url}" target="_blank" rel="noopener noreferrer"
      class="project-card tilt-card reveal-io relative noise-border bg-[var(--surface)] rounded-2xl overflow-hidden block group">
      <div class="overflow-hidden">
        <img src="${p.image}" loading="lazy" alt="${p.title} preview"
          class="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700">
      </div>
      <div class="p-8 md:p-10">
        <div class="flex justify-between mb-10">
          <span class="font-mono text-xs text-neutral-500">${p.num} — ${p.year}</span>
          <div class="arrow-btn w-10 h-10 rounded-full border border-neutral-700 flex items-center justify-center group-hover:bg-[var(--accent)] group-hover:border-[var(--accent)] transition-all">
            <i data-lucide="arrow-up-right" class="w-4 h-4 group-hover:text-black"></i>
          </div>
        </div>
        <h3 class="font-display text-3xl mb-3 group-hover:text-[var(--accent)] transition-colors">${p.title}</h3>
        <p class="text-neutral-400 text-sm mb-6">${p.desc}</p>
        <div class="flex flex-wrap gap-2">
          ${p.tags.map((t) => `<span class="font-mono text-xs px-3 py-1 rounded-full border border-neutral-800 text-neutral-400">${t}</span>`).join("")}
        </div>
      </div>
    </a>`
    )
    .join("");

  if (window.lucide) lucide.createIcons();
  initTilt(".project-card");
  initScrollReveal();
}

function renderServices() {
  const grid = document.getElementById("services-grid");
  if (!grid) return;

  grid.innerHTML = services
    .map(
      (s) => `
    <div class="service-card tilt-card reveal-io">
      <div class="service-icon"><i data-lucide="${s.icon}" class="w-5 h-5"></i></div>
      <h3 class="font-display text-2xl mb-3">${s.title}</h3>
      <p class="text-neutral-400 text-sm leading-relaxed mb-5">${s.desc}</p>
      <div class="flex flex-wrap gap-2">
        ${s.tags.map((t) => `<span class="font-mono text-xs px-3 py-1 rounded-full border border-neutral-800 text-neutral-400">${t}</span>`).join("")}
      </div>
    </div>`
    )
    .join("");

  if (window.lucide) lucide.createIcons();
  initTilt(".service-card", true);
  initScrollReveal();
}

function renderSkills() {
  const grid = document.getElementById("skills-grid");
  if (!grid) return;

  grid.innerHTML = skills
    .map(
      (s, i) => `
    <div class="py-4 border-b border-neutral-900">
      <div class="flex items-baseline justify-between mb-2">
        <div>
          <span class="font-display text-xl">${s.name}</span>
          <span class="font-mono text-xs text-neutral-600 ml-3">${s.tag}</span>
        </div>
        <span class="font-mono text-xs text-[var(--accent)]">${s.level}%</span>
      </div>
      <div class="h-[2px] bg-neutral-900 rounded-full overflow-hidden">
        <div class="skill-bar-fill h-full bg-[var(--accent)]" style="width: ${s.level}%; animation-delay: ${0.1 * i}s"></div>
      </div>
    </div>`
    )
    .join("");
}

function renderMarquee() {
  const track = document.getElementById("marquee-track");
  if (!track) return;
  const chip = (t) => `
    <span class="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-neutral-800 bg-neutral-900/50 font-mono text-sm text-neutral-300">
      <i data-lucide="${t.icon}" class="w-4 h-4 text-[var(--accent)]"></i> ${t.label}
    </span>`;
  track.innerHTML = techStack.map(chip).join("") + techStack.map(chip).join("");
  if (window.lucide) lucide.createIcons();
}

function updateUI(config) {
  const name = config.hero_name || defaultConfig.hero_name;
  const firstName = name.split(" ")[0];

  const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };

  setText("nav-name", firstName.toLowerCase() + ".dev");
  setText("hero-name", firstName);
  setText("hero-title", config.hero_title || defaultConfig.hero_title);
  setText("hero-tagline", config.hero_tagline || defaultConfig.hero_tagline);
  setText("about-text", config.about_text || defaultConfig.about_text);
  setText("cp-text", config.cp_text || defaultConfig.cp_text);
  setText("footer-name", name);

  const email = config.contact_email || defaultConfig.contact_email;
  setText("contact-email-text", email);
  const heroEmailLink = document.getElementById("hero-email-link");
  if (heroEmailLink) heroEmailLink.href = `mailto:${email}`;

  const cvUrl = config.cv_url || defaultConfig.cv_url;
  const cvBtn = document.getElementById("cv-download-btn");
  const cvBtnMobile = document.getElementById("cv-download-mobile-btn");

  function downloadCV(url) {
    const a = document.createElement("a");
    a.href = url;
    a.download = "Rudra-Mojumder-CV.png";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  [cvBtn, cvBtnMobile].forEach((btn) => {
    if (!btn) return;
    if (cvUrl) {
      btn.onclick = () => downloadCV(cvUrl);
    } else {
      btn.onclick = null;
      btn.classList.add("cursor-not-allowed", "opacity-50");
    }
  });

  document.title = `${name} — Web Developer`;
}

/* ---------------- Scroll reveal (IntersectionObserver) ---------------- */

let scrollObserver;
function initScrollReveal() {
  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal-io").forEach((el) => el.classList.add("in-view"));
    return;
  }
  if (!scrollObserver) {
    scrollObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            scrollObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
  }
  document.querySelectorAll(".reveal-io:not(.io-bound)").forEach((el) => {
    el.classList.add("io-bound");
    scrollObserver.observe(el);
  });
}

/* ---------------- Tilt effect ---------------- */

function initTilt(selector, radial) {
  document.querySelectorAll(selector).forEach((card) => {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = "1";
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = ((y / rect.height) - 0.5) * -6;
      const ry = ((x / rect.width) - 0.5) * 6;
      card.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      if (radial) {
        card.style.setProperty("--mx", `${(x / rect.width) * 100}%`);
        card.style.setProperty("--my", `${(y / rect.height) * 100}%`);
      }
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(700px) rotateX(0) rotateY(0) translateY(0)";
    });
  });
}

/* ---------------- Custom cursor ---------------- */

function initCursor() {
  const dot = document.getElementById("cursor-dot");
  const ring = document.getElementById("cursor-ring");
  if (!dot || !ring || window.matchMedia("(hover: none)").matches) return;

  let mx = 0, my = 0, rx = 0, ry = 0;
  window.addEventListener("mousemove", (e) => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`;
  });

  function loop() {
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
    requestAnimationFrame(loop);
  }
  loop();

  document.addEventListener("mouseover", (e) => {
    if (e.target.closest("a, button, input, textarea, .magnetic, .mm-card, .arcade-tab-btn")) {
      ring.classList.add("hovering");
    }
  });
  document.addEventListener("mouseout", (e) => {
    if (e.target.closest("a, button, input, textarea, .magnetic, .mm-card, .arcade-tab-btn")) {
      ring.classList.remove("hovering");
    }
  });
  document.addEventListener("mousedown", () => ring.classList.add("clicking"));
  document.addEventListener("mouseup", () => ring.classList.remove("clicking"));
}

/* ---------------- Magnetic buttons ---------------- */

function initMagnetic() {
  document.querySelectorAll(".magnetic").forEach((el) => {
    if (el.dataset.magBound) return;
    el.dataset.magBound = "1";
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * 0.2}px, ${y * 0.3}px)`;
    });
    el.addEventListener("mouseleave", () => { el.style.transform = "translate(0,0)"; });
  });
}

/* ---------------- Scroll progress bar ---------------- */

function initScrollProgress() {
  const bar = document.getElementById("scroll-progress");
  if (!bar) return;
  window.addEventListener("scroll", () => {
    const h = document.documentElement;
    const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    bar.style.width = `${scrolled}%`;
  });
}

/* ---------------- Boot sequence ---------------- */

function runBoot() {
  const screen = document.getElementById("boot-screen");
  const linesEl = document.getElementById("boot-lines");
  if (!screen || !linesEl) { startBuildAnimation(); return; }

  const finish = () => {
    screen.classList.add("done");
    startBuildAnimation();
  };

  if (sessionStorage.getItem("robo_booted") === "1") {
    screen.classList.add("done");
    startBuildAnimation();
    return;
  }

  const script = [
    "$ whoami",
    "> rudra_mojumder — full-stack developer",
    "$ ./init_portfolio.sh --client-ready",
    "> loading design system ... done",
    "> compiling animations ... done",
    "> ready.",
  ];

  const failSafe = setTimeout(finish, 4500);
  screen.addEventListener("click", () => { clearTimeout(failSafe); finish(); });

  let out = "";
  let li = 0;

  function typeLine() {
    if (li >= script.length) {
      sessionStorage.setItem("robo_booted", "1");
      clearTimeout(failSafe);
      setTimeout(finish, 450);
      return;
    }
    const line = script[li];
    const isPrompt = line.startsWith("$");
    let ci = 0;
    const speed = 18;
    (function typeChar() {
      if (ci <= line.length) {
        const partial = line.slice(0, ci);
        linesEl.innerHTML = out + (isPrompt ? partial : `<span class="dim">${partial}</span>`) + '<span class="caret">&nbsp;</span>';
        ci++;
        setTimeout(typeChar, speed);
      } else {
        out += (isPrompt ? line : `<span class="dim">${line}</span>`) + "\n";
        li++;
        setTimeout(typeLine, 120);
      }
    })();
  }
  typeLine();
}

/* ---------------- Hero "live build" animation ---------------- */

function startBuildAnimation() {
  const codeEl = document.getElementById("build-code");
  const previewEl = document.getElementById("build-preview");
  const previewCard = document.getElementById("build-preview-card");
  if (!codeEl) return;

  const lines = [
    { plain: 'export default function Hero() {', html: '<span class="tok-kw">export default function</span> <span class="tok-tag">Hero</span>() {' },
    { plain: '  return (', html: '&nbsp;&nbsp;<span class="tok-kw">return</span> (' },
    { plain: '    <Header>', html: '&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span class="tok-tag">Header</span>&gt;' },
    { plain: '      <Name value="Rudra Mojumder" />', html: '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span class="tok-tag">Name</span> <span class="tok-attr">value</span>=<span class="tok-str">"Rudra Mojumder"</span> /&gt;' },
    { plain: '      <Role value="Full-Stack Web Developer" />', html: '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span class="tok-tag">Role</span> <span class="tok-attr">value</span>=<span class="tok-str">"Full-Stack Web Developer"</span> /&gt;' },
    { plain: '      <CTA text="Let\'s build yours" href="#contact" />', html: '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span class="tok-tag">CTA</span> <span class="tok-attr">text</span>=<span class="tok-str">"Let\'s build yours"</span> <span class="tok-attr">href</span>=<span class="tok-str">"#contact"</span> /&gt;' },
    { plain: '    </Header>', html: '&nbsp;&nbsp;&nbsp;&nbsp;&lt;/<span class="tok-tag">Header</span>&gt;' },
    { plain: '  );', html: '&nbsp;&nbsp;);' },
    { plain: '}', html: '}' },
    { plain: '// ✓ compiled in 42ms — shipped to production', html: '<span class="tok-cmt">// ✓ compiled in 42ms — shipped to production</span>' },
  ];

  let html = "";
  let li = 0;

  function typeLine() {
    if (li >= lines.length) {
      codeEl.innerHTML = html;
      if (previewEl) previewEl.classList.remove("hidden");
      if (previewCard) {
        previewCard.innerHTML = `
          <p class="font-mono text-[10px] text-neutral-500 mb-2">&lt;Header /&gt;</p>
          <p class="font-display text-xl text-white mb-1">Rudra Mojumder</p>
          <p class="font-mono text-xs text-[var(--accent)] mb-3">Full-Stack Web Developer</p>
          <span class="inline-block font-mono text-[11px] px-3 py-1.5 rounded-full bg-[var(--accent)] text-black">Let's build yours →</span>`;
      }
      return;
    }
    const line = lines[li];
    let ci = 0;
    const speed = line.plain.startsWith("//") ? 8 : 14;
    (function typeChar() {
      if (ci <= line.plain.length) {
        codeEl.innerHTML = html + line.plain.slice(0, ci).replace(/</g, "&lt;") + '<span id="build-caret">&nbsp;</span>';
        ci++;
        setTimeout(typeChar, speed);
      } else {
        html += line.html + "\n";
        li++;
        setTimeout(typeLine, 90);
      }
    })();
  }

  setTimeout(typeLine, 300);
}

/* ---------------- Command bar ---------------- */

function initCommandBar() {
  const backdrop = document.getElementById("cmdbar-backdrop");
  const input = document.getElementById("cmdbar-input");
  const results = document.getElementById("cmdbar-results");
  if (!backdrop || !input || !results) return;

  const actions = [
    { label: "Go to Services", hint: "section", run: () => scrollToSel("#services") },
    { label: "Go to Work", hint: "section", run: () => scrollToSel("#work") },
    { label: "Go to About", hint: "section", run: () => scrollToSel("#about") },
    { label: "Go to Education", hint: "section", run: () => scrollToSel("#education") },
    { label: "Go to Skills", hint: "section", run: () => scrollToSel("#skills") },
    { label: "Go to Arcade", hint: "section", run: () => scrollToSel("#arcade") },
    { label: "Go to Contact", hint: "section", run: () => scrollToSel("#contact") },
    { label: "Download CV", hint: "action", run: () => document.getElementById("cv-download-btn")?.click() },
    { label: "Copy email address", hint: "action", run: () => document.getElementById("copy-btn")?.click() },
    { label: "Play Debug Dash", hint: "arcade", run: () => { scrollToSel("#arcade"); document.querySelector('[data-game="dash"]')?.click(); } },
    { label: "Chat with ROBO", hint: "assistant", run: () => document.getElementById("robo-launcher")?.click() },
  ];

  function scrollToSel(sel) {
    document.querySelector(sel)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  let activeIdx = 0;
  function renderResults(filter) {
    const f = filter.trim().toLowerCase();
    const filtered = actions.filter((a) => a.label.toLowerCase().includes(f));
    activeIdx = 0;
    results.innerHTML = filtered
      .map((a, i) => `<div class="cmdbar-item${i === 0 ? " active" : ""}" data-idx="${i}"><span>${a.label}</span><span class="opacity-50">${a.hint}</span></div>`)
      .join("") || `<div class="cmdbar-item">No matches</div>`;
    results._filtered = filtered;
  }

  function open() {
    backdrop.classList.remove("hidden");
    input.value = "";
    renderResults("");
    setTimeout(() => input.focus(), 10);
  }
  function close() { backdrop.classList.add("hidden"); }

  document.addEventListener("keydown", (e) => {
    const tag = document.activeElement.tagName;
    const typing = tag === "INPUT" || tag === "TEXTAREA";
    if (e.key === "/" && !typing) { e.preventDefault(); open(); }
    else if (e.key === "Escape") close();
  });

  backdrop.addEventListener("click", (e) => { if (e.target === backdrop) close(); });
  input.addEventListener("input", () => renderResults(input.value));
  results.addEventListener("click", (e) => {
    const item = e.target.closest(".cmdbar-item");
    if (!item) return;
    const a = results._filtered[Number(item.dataset.idx)];
    if (a) { a.run(); close(); }
  });
  input.addEventListener("keydown", (e) => {
    const items = results._filtered || [];
    if (e.key === "Enter" && items[activeIdx]) { items[activeIdx].run(); close(); }
    if (e.key === "ArrowDown") { activeIdx = Math.min(activeIdx + 1, items.length - 1); highlight(); }
    if (e.key === "ArrowUp") { activeIdx = Math.max(activeIdx - 1, 0); highlight(); }
  });
  function highlight() {
    [...results.children].forEach((el, i) => el.classList.toggle("active", i === activeIdx));
  }
}

/* ---------------- Hero grid canvas (subtle parallax dots) ---------------- */

function initHeroGrid() {
  const canvas = document.getElementById("hero-grid");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w, h, mx = 0, my = 0;

  function resize() {
    const parent = canvas.parentElement;
    w = canvas.width = parent.clientWidth;
    h = canvas.height = parent.clientHeight;
  }
  resize();
  window.addEventListener("resize", resize);
  canvas.parentElement.addEventListener("mousemove", (e) => {
    const rect = canvas.parentElement.getBoundingClientRect();
    mx = e.clientX - rect.left; my = e.clientY - rect.top;
  });

  const spacing = 42;
  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (let x = 0; x < w + spacing; x += spacing) {
      for (let y = 0; y < h + spacing; y += spacing) {
        const dx = x - mx, dy = y - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const influence = Math.max(0, 1 - dist / 220);
        const r = 1 + influence * 1.8;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = influence > 0.05 ? `rgba(212,255,58,${0.08 + influence * 0.35})` : "rgba(255,255,255,0.035)";
        ctx.fill();
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
}

/* ---------------- Init ---------------- */

function setActiveButton(activeId) {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.remove("border-[var(--accent)]", "text-[var(--accent)]");
    btn.classList.add("border-neutral-700", "text-neutral-400");
  });
  const activeBtn = document.getElementById(activeId);
  if (!activeBtn) return;
  activeBtn.classList.remove("border-neutral-700", "text-neutral-400");
  activeBtn.classList.add("border-[var(--accent)]", "text-[var(--accent)]");
}

document.addEventListener("DOMContentLoaded", () => {
  renderMarquee();
  renderServices();
  renderProjects();
  renderSkills();
  updateUI(defaultConfig);
  if (window.lucide) lucide.createIcons();

  initCursor();
  initMagnetic();
  initScrollProgress();
  initHeroGrid();
  initCommandBar();
  initScrollReveal();
  runBoot();

  document.getElementById("copy-btn")?.addEventListener("click", async () => {
    const email = document.getElementById("contact-email-text").textContent;
    try {
      await navigator.clipboard.writeText(email);
      showToast("Email copied!");
    } catch (e) {
      showToast("Copy failed — email is " + email);
    }
  });

  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const closeMenuBtn = document.getElementById("close-menu-btn");
  menuBtn?.addEventListener("click", () => mobileMenu.classList.remove("-translate-x-full"));
  closeMenuBtn?.addEventListener("click", () => mobileMenu.classList.add("-translate-x-full"));
  mobileMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => mobileMenu.classList.add("-translate-x-full"));
  });

  const contactForm = document.getElementById("contact-form");
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const formStatus = document.getElementById("form-status");
    const sendBtn = contactForm.querySelector('button[type="submit"]');
    const name = document.getElementById("form-name").value.trim();
    const email = document.getElementById("form-email").value.trim();
    const message = document.getElementById("form-message").value.trim();
    const to = defaultConfig.contact_email;

    const subject = `New project inquiry from ${name}`;
    const body = `${message}\n\n— ${name} (${email})`;
    const mailto = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    sendBtn.disabled = true;
    const originalText = document.getElementById("send-btn-text").textContent;
    document.getElementById("send-btn-text").textContent = "opening email...";
    formStatus.textContent = "";

    window.location.href = mailto;

    setTimeout(() => {
      formStatus.textContent = `If your email app didn't open, write directly to ${to}.`;
      formStatus.style.color = "var(--accent)";
      sendBtn.disabled = false;
      document.getElementById("send-btn-text").textContent = originalText;
    }, 900);
  });

  document.getElementById("filter-all")?.addEventListener("click", () => {
    previewMode = false; activeFilter = "all"; setActiveButton("filter-all"); renderProjects();
  });
  document.getElementById("filter-website")?.addEventListener("click", () => {
    previewMode = false; activeFilter = "website"; setActiveButton("filter-website"); renderProjects();
  });
  document.getElementById("filter-app")?.addEventListener("click", () => {
    previewMode = false; activeFilter = "app"; setActiveButton("filter-app"); renderProjects();
  });

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href");
      if (href.length > 1) {
        const target = document.querySelector(href);
        if (target) { e.preventDefault(); target.scrollIntoView({ behavior: "smooth", block: "start" }); }
      }
    });
  });

  initScrollReveal();
});

function showToast(text) {
  const toast = document.getElementById("toast");
  const toastText = document.getElementById("toast-text");
  if (!toast || !toastText) return;
  toastText.textContent = text;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}
