/* ============================================================
   ROBO — Rudra's studio assistant
   A rule-based chat widget: answers questions about services,
   work, and skills, and helps a visitor start a project inquiry
   (which opens a pre-filled email — nothing is sent silently).
   ============================================================ */

(function () {
  const CONTACT_EMAIL = "r17.gfx@gmail.com";
  const STORAGE_KEY = "robo_chat_log_v1";

  const launcher = document.getElementById("robo-launcher");
  const panel = document.getElementById("robo-panel");
  const closeBtn = document.getElementById("robo-close");
  const messagesEl = document.getElementById("robo-messages");
  const chipsEl = document.getElementById("robo-chips");
  const form = document.getElementById("robo-form");
  const input = document.getElementById("robo-input");

  if (!launcher || !panel || !messagesEl) return;

  // Multi-step "hire me" flow state
  let flow = null; // { step: 'name'|'email'|'brief', data: {} }

  function addMessage(text, from, opts) {
    opts = opts || {};
    const bubble = document.createElement("div");
    bubble.className = `robo-msg ${from}`;
    bubble.textContent = text;
    messagesEl.appendChild(bubble);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    if (!opts.skipSave) saveLog(text, from);
    return bubble;
  }

  function addBotHTML(html) {
    const bubble = document.createElement("div");
    bubble.className = "robo-msg bot";
    bubble.innerHTML = html;
    messagesEl.appendChild(bubble);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function showTyping() {
    const t = document.createElement("div");
    t.className = "robo-typing";
    t.id = "robo-typing-indicator";
    t.innerHTML = "<span></span><span></span><span></span>";
    messagesEl.appendChild(t);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return t;
  }

  function botReply(text, delay) {
    const typing = showTyping();
    return new Promise((resolve) => {
      setTimeout(() => {
        typing.remove();
        addMessage(text, "bot");
        resolve();
      }, delay || 500 + Math.min(text.length * 8, 900));
    });
  }

  function setChips(list) {
    chipsEl.innerHTML = "";
    list.forEach((label) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "robo-chip";
      chip.textContent = label;
      chip.addEventListener("click", () => handleUserInput(label));
      chipsEl.appendChild(chip);
    });
  }

  function saveLog(text, from) {
    try {
      const log = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "[]");
      log.push({ text, from, t: Date.now() });
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(log.slice(-40)));
    } catch (e) { /* storage unavailable — non-fatal */ }
  }

  function scrollToSel(sel) {
    document.querySelector(sel)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ---------------- Intents ---------------- */

  const DEFAULT_CHIPS = ["What can you build?", "See projects", "Hire Rudra", "Play a game", "Get the CV"];

  async function handleUserInput(raw) {
    const text = raw.trim();
    if (!text) return;
    addMessage(text, "user");
    input.value = "";

    if (flow) return handleFlowStep(text);

    const q = text.toLowerCase();

    if (/^(hi|hey|hello|yo|sup)\b/.test(q)) {
      await botReply("Hey! I'm ROBO — I can tell you what Rudra builds, show off projects, or help you kick off a project inquiry. What are you after?");
      setChips(DEFAULT_CHIPS);
      return;
    }

    if (/(hire|quote|project|inquiry|estimate|budget|build me|need a (site|website|app))/.test(q)) {
      return startHireFlow();
    }

    if (/(send|email|mail|reach|contact)/.test(q)) {
      await botReply("I can open a pre-filled email for you right now — I don't send anything myself, but I'll get everything ready so one click does it. Want to start?");
      setChips(["Yes, let's start", "Just show me the email", "Not now"]);
      return;
    }

    if (/(service|what.*(do|build|offer)|frontend|backend|full.?stack)/.test(q)) {
      await botReply("Rudra covers the full stack: frontend (React/Next.js, animation-heavy UI), backend (Node.js, REST APIs, databases), full-stack product builds end to end, and ongoing support after launch. Want me to jump you to the Services section?");
      setChips(["Show me Services", "See projects instead", "Hire Rudra"]);
      return;
    }

    if (/(project|work|portfolio|example|case study)/.test(q)) {
      scrollToSel("#work");
      await botReply("Scrolled you to the Work section — Emergency Blood Network and Tourism Bangladesh are two good ones to start with. Filter by Website or App up top.");
      setChips(["Hire Rudra", "What tech does he use?", "Play a game"]);
      return;
    }

    if (/(skill|stack|tech|tools|language|framework)/.test(q)) {
      scrollToSel("#skills");
      await botReply("Core stack: React/Next.js/Vue on the frontend, Node.js + PostgreSQL on the backend, plus TypeScript, GSAP/Framer Motion for animation, and solid Core Web Vitals/SEO practice.");
      setChips(["Show me Services", "Hire Rudra", "See projects"]);
      return;
    }

    if (/(cv|resume)/.test(q)) {
      document.getElementById("cv-download-btn")?.click();
      await botReply("Downloading the CV now — check your downloads folder.");
      setChips(DEFAULT_CHIPS);
      return;
    }

    if (/(game|play|arcade|fun|bored)/.test(q)) {
      scrollToSel("#arcade");
      await botReply("The Arcade has three: Debug Dash (dodge bugs), Speed Coder (typing speed test), and Memory Match. Have fun — I'll be here when you're back.");
      setChips(DEFAULT_CHIPS);
      return;
    }

    if (/(price|cost|how much|rate)/.test(q)) {
      await botReply("Pricing depends on scope — a landing page and a full-stack product with a backend aren't the same job. Tell me what you're building and Rudra will get back to you with a real quote, not a guess.");
      setChips(["Start a project inquiry", "See projects", "Show me Services"]);
      return;
    }

    if (/(availab|when can|timeline)/.test(q)) {
      await botReply("Rudra's currently available for new projects — the fastest way to lock in a timeline is to send over a quick brief.");
      setChips(["Start a project inquiry", "See projects"]);
      return;
    }

    if (/(who are you|what are you|robo)/.test(q)) {
      await botReply("I'm ROBO, a small rule-based assistant built into this site — no external AI service, just a friendly script that knows this portfolio inside out. I can route you around the site or help you start a message to Rudra.");
      setChips(DEFAULT_CHIPS);
      return;
    }

    if (/yes|start|sure|ok(ay)?/.test(q) && messagesEl.textContent.includes("kick off a project inquiry")) {
      return startHireFlow();
    }

    await botReply("Not sure I caught that — try asking about services, projects, the tech stack, or say \"hire Rudra\" and I'll help you send a message.");
    setChips(DEFAULT_CHIPS);
  }

  async function startHireFlow() {
    flow = { step: "name", data: {} };
    await botReply("Love it. First — what's your name?");
    setChips([]);
  }

  async function handleFlowStep(text) {
    if (flow.step === "name") {
      flow.data.name = text;
      flow.step = "email";
      await botReply(`Nice to meet you, ${text.split(" ")[0]}. What's the best email to reach you at?`);
      return;
    }
    if (flow.step === "email") {
      const looksLikeEmail = /\S+@\S+\.\S+/.test(text);
      flow.data.email = text;
      flow.step = "brief";
      await botReply(looksLikeEmail
        ? "Got it. Now, in a sentence or two — what do you want built?"
        : "That doesn't quite look like an email, but no worries — what do you want built?");
      return;
    }
    if (flow.step === "brief") {
      flow.data.brief = text;
      const { name, email, brief } = flow.data;
      const subject = `New project inquiry from ${name}`;
      const body = `${brief}\n\n— ${name} (${email})`;
      const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      // Mirror the details into the visible contact form too, as a fallback path.
      const fName = document.getElementById("form-name");
      const fEmail = document.getElementById("form-email");
      const fMsg = document.getElementById("form-message");
      if (fName) fName.value = name;
      if (fEmail) fEmail.value = email;
      if (fMsg) fMsg.value = brief;

      await botReply("Perfect — I've put that together. Click below to open it in your email app (nothing sends automatically).");
      addBotHTML(`<a href="${mailto}" class="inline-block font-mono text-xs px-4 py-2 rounded-full bg-[var(--accent)] text-black mt-1">open pre-filled email →</a>`);
      await botReply(`I also filled in the contact form down in the Contact section in case that's easier — or just email ${CONTACT_EMAIL} directly.`);
      setChips(["Take me to the contact form", "Ask something else"]);
      flow = null;
      return;
    }
  }

  /* ---------------- Wiring ---------------- */

  function openPanel() {
    panel.classList.remove("hidden");
    if (window.lucide) lucide.createIcons();
    if (!messagesEl.dataset.greeted) {
      messagesEl.dataset.greeted = "1";
      botReply("Hi, I'm ROBO 👋 — Rudra's studio assistant. Ask me what he builds, browse the work, or say \"hire Rudra\" to start a project inquiry.", 500);
      setChips(DEFAULT_CHIPS);
    }
    input?.focus();
  }
  function closePanel() { panel.classList.add("hidden"); }

  launcher.addEventListener("click", () => {
    panel.classList.contains("hidden") ? openPanel() : closePanel();
  });
  closeBtn?.addEventListener("click", closePanel);

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    handleUserInput(input.value);
  });

  chipsEl?.addEventListener("click", (e) => {
    if (e.target.textContent === "Take me to the contact form") {
      closePanel();
      scrollToSel("#contact");
    }
  });

  // Gentle proactive nudge, once per session, if the visitor hasn't opened it.
  setTimeout(() => {
    if (panel.classList.contains("hidden") && !sessionStorage.getItem("robo_nudged")) {
      sessionStorage.setItem("robo_nudged", "1");
      launcher.classList.add("robo-launcher-pulse-strong");
    }
  }, 12000);
})();
