(function initT3Mastery() {
  "use strict";
  const D = window.T3_DATA;
  const KEY = "t3_code_mastery_v1";

  const defaultState = {
    lang: "hu",
    theme: "dark",
    view: "mental",
    mmId: "env",
    modId: "m01",
    decId: "d1",
    modsDone: {},
    drillsDone: {},
    quizDone: {},
    t3cfg: {
      mode: "worktree",
      setup: true,
      dynPort: true,
      preview: true,
      stopOnSettle: true,
      cleanCache: true,
      multiRepo: false,
      devCmd: "npm run dev"
    }
  };

  let S = load();
  function load() {
    try {
      const r = localStorage.getItem(KEY);
      if (!r) return structuredClone(defaultState);
      const p = JSON.parse(r);
      return { ...structuredClone(defaultState), ...p, t3cfg: { ...defaultState.t3cfg, ...(p.t3cfg || {}) } };
    } catch { return structuredClone(defaultState); }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} }

  const t = (o) => (typeof o === "string" ? o : (o?.[S.lang] ?? o?.hu ?? o?.en ?? ""));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const UI = {
    hu: {
      sub: "v0.1.14 · Mentális modell, példák, laborok · HU / EN / 中文",
      searchPh: "Keresés (worktree, /side, delegate_task, t3.json, Tailscale...)",
      hdCore: "Áttekintés & Laborok",
      hdMods: "10 Tanulási Modul",
      nav_mental: "Mentális Modell (6 Réteg)",
      nav_modules: "10 Modul & Példák",
      nav_playbooks: "5 Éles Playbook",
      nav_labs: "Döntési Labor & t3.json",
      nav_cheats: "Puskák (Billentyűk & CLI)",
      nav_quiz: "10 Gyakorlat & 15 Kvíz",
      progLbl: "Elsajátítás",
      mmTag: "T3 CODE v0.1.14 · MENTÁLIS MODELL & LÉNYEG",
      mmTitle: "Értsd meg a 6 alapfogalmat — és minden gomb értelmet nyer!",
      mmSub: "A T3 Code egy nyílt forráskódú (MIT) ügynök-vezérlőpult (Agent Harness Control Plane), amely egyetlen helyi szerver mögé rendezi a Claude Code, Codex, Antigravity, Cursor és Grok ügynökeidet. Kattints bármelyik rétegre alább!",
      mmGotcha: "⚠️ Kritikus szabály / Buktató:",
      isCol: "✅ Ami A T3 Code",
      isntCol: "❌ Ami NEM a T3 Code",
      copy: "Másolás",
      copied: "Vágólapra másolva!",
      markDone: "✓ Modul elsajátítva",
      doneLbl: "✔ Elsajátítva",
      essenceLbl: "💡 A lényeg 2 mondatban:",
      pitfallLbl: "⚠️ Gyakori hiba & profi tipp:",
      prev: "← Előző modul",
      next: "Következő modul →",
      pbTag: "5 ÉLES, NAPI HASZNÁLATÚ MUNKAFOLYAMAT",
      pbTitle: "Hogyan használd a T3 Code-ot profi szinten a mindennapokban?",
      pbWhen: "Mikor használd:",
      labTag: "INTERAKTÍV DÖNTÉSI SZIMULÁTOR & t3.json GENERÁTOR",
      labTitle: "Mit tegyek, ha...? + Élő `t3.json` Készítő",
      labPick: "Válassz egy valós helyzetet — azonnal megkapod a legtisztább T3 Code lépést:",
      labAction: "🎯 Legjobb lépés:",
      labWhy: "Miért ez a nyerő:",
      t3BuilderTitle: "🛠 Élő `t3.json` Konfiguráció-Generátor",
      t3BuilderSub: "Pipáld ki a projekted jellemzőit, és másold ki a kész `t3.json` fájlt a repód gyökerébe!",
      downloadT3: "⬇ t3.json letöltése",
      cheatTag: "GYORSPUSKÁK — BILLENTYŰKOMBINÁCIÓK & CLI",
      cheatTitle: "Mindennapi gyorsbillentyűk & `t3` CLI parancsok",
      scCol1: "Billentyű / Szintaxis",
      scCol2: "Funkció",
      cliCol1: "CLI Parancs",
      cliCol2: "Mire való?",
      quizTag: "GYAKORLAT & TUDÁSELLENŐRZÉS",
      quizTitle: "10 Kézhezálló Gyakorlat & 15 Kérdéses Mester-Kvíz",
      drillsTitle: "✅ 10 Lépéses Gyakorlati Lista (pipálható)",
      quizSubTitle: "🎯 15 Kérdéses Tudáspróba",
      correctMsg: "✅ Helyes!",
      wrongMsg: "❌ Nem egészen — nézd meg újra!",
      searchTitle: "Keresési találatok",
      noHits: "Nincs találat erre a kifejezésre.",
      sourceCredit: "Kibővítve és interaktívvá téve Flavio Copes T3 Code (v0.1.14) útmutatója alapján."
    },
    en: {
      sub: "v0.1.14 · Mental Model, Examples & Labs · EN / HU / 中文",
      searchPh: "Search (worktree, /side, delegate_task, t3.json, Tailscale...)",
      hdCore: "Overview & Labs",
      hdMods: "10 Learning Modules",
      nav_mental: "Mental Model (6 Layers)",
      nav_modules: "10 Modules & Examples",
      nav_playbooks: "5 Pro Playbooks",
      nav_labs: "Decision Lab & t3.json",
      nav_cheats: "Cheat Sheets (Keys & CLI)",
      nav_quiz: "10 Drills & 15-Q Quiz",
      progLbl: "Mastery",
      mmTag: "T3 CODE v0.1.14 · MENTAL MODEL & CORE ESSENCE",
      mmTitle: "Master 6 Core Concepts — And Every Button Clicks Into Place",
      mmSub: "T3 Code is a free, MIT-licensed Agent Harness Control Plane that places Claude Code, Codex, Antigravity, Cursor, and Grok behind one local server and unified interface. Click any layer below!",
      mmGotcha: "⚠️ Critical Rule / Gotcha:",
      isCol: "✅ What T3 Code IS",
      isntCol: "❌ What T3 Code ISN'T",
      copy: "Copy",
      copied: "Copied to clipboard!",
      markDone: "✓ Mark Understood",
      doneLbl: "✔ Understood",
      essenceLbl: "💡 The Essence in 2 Sentences:",
      pitfallLbl: "⚠️ Common Pitfall & Pro Tip:",
      prev: "← Previous Module",
      next: "Next Module →",
      pbTag: "5 BATTLE-TESTED DAILY PLAYBOOKS",
      pbTitle: "How to Get 5× More Out of T3 Code Every Day",
      pbWhen: "When to use:",
      labTag: "INTERACTIVE DECISION SIMULATOR & LIVE t3.json BUILDER",
      labTitle: "What Should I Do When...? + Live `t3.json` Builder",
      labPick: "Pick a real-world situation to see the cleanest T3 Code move:",
      labAction: "🎯 Best Move:",
      labWhy: "Why this wins:",
      t3BuilderTitle: "🛠 Live `t3.json` Configuration Builder",
      t3BuilderSub: "Toggle your project needs below and copy/download a schema-valid `t3.json` for your repo root!",
      downloadT3: "⬇ Download t3.json",
      cheatTag: "QUICK-REFERENCE CHEAT SHEETS",
      cheatTitle: "Daily Keyboard Shortcuts & `t3` CLI Reference",
      scCol1: "Shortcut / Syntax",
      scCol2: "Action",
      cliCol1: "CLI Command",
      cliCol2: "Purpose",
      quizTag: "HANDS-ON DRILLS & MASTERY QUIZ",
      quizTitle: "10 Practice Drills & 15-Question Mastery Check",
      drillsTitle: "✅ 10 Hands-On Practice Checklist",
      quizSubTitle: "🎯 15-Question Mastery Quiz",
      correctMsg: "✅ Spot on!",
      wrongMsg: "❌ Not quite — try again!",
      searchTitle: "Search Results",
      noHits: "No matches found for that query.",
      sourceCredit: "Expanded into an interactive trilingual studio based on Flavio Copes's T3 Code (v0.1.14) deep dive."
    },
    zh: {
      sub: "v0.1.14 · 核心心智模型、实战示例与交互实验 · 中文 / EN / HU",
      searchPh: "搜索（worktree、/side、delegate_task、t3.json、Tailscale…）",
      hdCore: "概览与实验室",
      hdMods: "10 节精讲模块",
      nav_mental: "核心心智模型（6 层）",
      nav_modules: "10 大模块与示例",
      nav_playbooks: "5 大实战剧本",
      nav_labs: "决策模拟与 t3.json 生成",
      nav_cheats: "速查表（快捷键 & CLI）",
      nav_quiz: "10 项演练 & 15 题测验",
      progLbl: "掌握进度",
      mmTag: "T3 CODE v0.1.14 · 核心心智模型与精髓",
      mmTitle: "掌握 6 个核心概念，整个界面瞬间融会贯通",
      mmSub: "T3 Code 是免费开源（MIT）的 Agent 控制平面，用一台本地服务器统一编排 Claude Code、Codex、Antigravity、Cursor 与 Grok。点击下方任意层级查看详情！",
      mmGotcha: "⚠️ 关键避坑提醒：",
      isCol: "✅ T3 Code 是什么",
      isntCol: "❌ T3 Code 不是什么",
      copy: "复制",
      copied: "已复制到剪贴板！",
      markDone: "✓ 标记已掌握",
      doneLbl: "✔ 已掌握",
      essenceLbl: "💡 两句话抓重点：",
      pitfallLbl: "⚠️ 常见误区与高手技巧：",
      prev: "← 上一模块",
      next: "下一模块 →",
      pbTag: "5 套真实高频实战剧本",
      pbTitle: "如何把 T3 Code 的日常效率拉满？",
      pbWhen: "适用场景：",
      labTag: "交互式排障决策器 & 实时 t3.json 生成器",
      labTitle: "遇到问题怎么选？+ 实时 `t3.json` 构建器",
      labPick: "选择一个真实开发场景，立刻查看最干净的 T3 Code 处理方式：",
      labAction: "🎯 最佳操作：",
      labWhy: "原因解析：",
      t3BuilderTitle: "🛠 实时 `t3.json` 配置生成器",
      t3BuilderSub: "勾选你的项目特性，一键生成并下载可直接提交到仓库根目录的 `t3.json`！",
      downloadT3: "⬇ 下载 t3.json",
      cheatTag: "随手速查手册",
      cheatTitle: "高频快捷键与 `t3` CLI 命令速查",
      scCol1: "快捷键 / 语法",
      scCol2: "功能说明",
      cliCol1: "CLI 命令",
      cliCol2: "用途",
      quizTag: "动手演练与掌握度自测",
      quizTitle: "10 项动手实战 & 15 题综合测验",
      drillsTitle: "✅ 10 项实战演练清单（可勾选）",
      quizSubTitle: "🎯 15 题综合掌握度测验",
      correctMsg: "✅ 回答正确！",
      wrongMsg: "❌ 再想想，重试一次！",
      searchTitle: "搜索结果",
      noHits: "未找到匹配内容。",
      sourceCredit: "基于 Flavio Copes《T3 Code (v0.1.14) 深度指南》扩展制作的三语交互式学习工坊。"
    }
  };
  const u = (k) => UI[S.lang][k];

  let toastTimer = null;
  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg; el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2400);
  }
  function copyText(txt) {
    navigator.clipboard?.writeText(txt).then(() => toast(u("copied"))).catch(() => {
      const ta = document.createElement("textarea"); ta.value = txt;
      document.body.appendChild(ta); ta.select(); document.execCommand("copy");
      ta.remove(); toast(u("copied"));
    });
  }

  function calcMastery() {
    const total = D.modules.length + D.drills.length + D.quiz.length;
    const done = Object.values(S.modsDone).filter(Boolean).length
      + Object.values(S.drillsDone).filter(Boolean).length
      + Object.values(S.quizDone).filter(Boolean).length;
    return Math.round((done / total) * 100);
  }

  function buildT3Json() {
    const c = S.t3cfg;
    const obj = {
      "$schema": "https://t3.codes/schema/t3.json",
      "defaultThreadEnvMode": c.mode
    };
    if (c.mode === "worktree") obj.worktreeSubmodules = "top-level";
    if (c.multiRepo) obj.ignoreRepositories = ["vendor/legacy-sdk"];
    const scripts = [];
    if (c.setup) {
      scripts.push({
        name: "Prepare worktree",
        command: 'npm ci && cp "$T3CODE_PROJECT_ROOT/.env.local.example" .env.local',
        icon: "configure",
        runOnWorktreeCreate: true,
        async: false
      });
    }
    const devScript = {
      name: "Dev server",
      command: c.dynPort && !c.devCmd.includes("--port") ? `${c.devCmd} -- --port 0` : c.devCmd,
      icon: "play"
    };
    if (c.preview) {
      if (!c.dynPort) devScript.previewUrl = "http://localhost:3000";
      devScript.autoOpenPreview = true;
    }
    if (c.stopOnSettle) devScript.stopOnSettle = true;
    scripts.push(devScript);
    scripts.push({ name: "Run tests", command: "npm test", icon: "test" });
    if (c.cleanCache) {
      scripts.push({
        name: "Clean build cache",
        command: "rm -rf .next dist",
        icon: "debug",
        runOnSettle: true
      });
    }
    obj.scripts = scripts;
    return JSON.stringify(obj, null, 2);
  }

  function updateChrome() {
    document.documentElement.lang = S.lang === "zh" ? "zh-CN" : S.lang;
    document.documentElement.setAttribute("data-theme", S.theme);
    document.getElementById("bSub").textContent = u("sub");
    document.getElementById("searchBox").placeholder = u("searchPh");
    document.getElementById("hdCore").textContent = u("hdCore");
    document.getElementById("hdMods").textContent = u("hdMods");
    document.getElementById("progLbl").textContent = u("progLbl");
    const pct = calcMastery();
    document.getElementById("progVal").textContent = `${pct}%`;
    document.getElementById("progFill").style.width = `${pct}%`;

    document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = u(el.dataset.i18n); });
    document.querySelectorAll(".lang-btn").forEach(b => b.classList.toggle("active", b.dataset.lang === S.lang));
    document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.view === S.view));

    document.getElementById("modNav").innerHTML = D.modules.map(m => {
      const act = S.view === "modules" && S.modId === m.id;
      const ok = !!S.modsDone[m.id];
      return `<button class="${act ? "active" : ""}" data-open-mod="${m.id}"><span>${m.no}. ${esc(t(m.title))}</span>${ok ? '<span class="mod-done">✓</span>' : ""}</button>`;
    }).join("");
  }

  function renderMental() {
    const sel = D.mentalModel.find(x => x.id === S.mmId) || D.mentalModel[0];
    return `
      <section class="hero">
        <div class="eyebrow">${u("mmTag")}</div>
        <h1>${u("mmTitle")}</h1>
        <p>${u("mmSub")}</p>
        <div class="mm-stack">
          ${D.mentalModel.map(n => `
            <button class="mm-node ${n.id === sel.id ? "active" : ""}" data-mm="${n.id}">
              <div class="mm-num">LAYER ${n.num}</div>
              <div class="mm-name">${esc(t(n.name))}</div>
              <div class="mm-short">${esc(t(n.short))}</div>
            </button>
          `).join("")}
        </div>
      </section>

      <article class="card gold">
        <span class="chip gold">LAYER ${sel.num}</span>
        <h2 style="margin-top:8px">${esc(t(sel.name))}</h2>
        <p>${esc(t(sel.what))}</p>
        <div class="callout rose"><strong>${u("mmGotcha")}</strong> ${esc(t(sel.gotcha))}</div>
        <div class="code-box">
          <div class="code-hd"><span>${esc(t(sel.exampleTitle))}</span><button class="btn small" data-copy-raw="${esc(sel.example)}">${u("copy")}</button></div>
          <pre>${esc(sel.example)}</pre>
        </div>
      </article>

      <article class="card">
        <h2>${u("isCol")} vs. ${u("isntCol")}</h2>
        <div class="tbl-wrap">
          <table>
            <thead><tr><th>${u("isCol")}</th><th>${u("isntCol")}</th></tr></thead>
            <tbody>
              ${D.isVsIsnt.map(r => `<tr><td>${esc(t(r.is))}</td><td>${esc(t(r.isnt))}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
        <div class="btn-row">
          <button class="btn primary" data-goto="modules">📘 ${u("nav_modules")} →</button>
          <button class="btn gold" data-goto="playbooks">⚡ ${u("nav_playbooks")} →</button>
          <button class="btn green" data-goto="labs">🛠 ${u("nav_labs")} →</button>
        </div>
      </article>
      <p class="muted" style="text-align:center">${u("sourceCredit")} · <a href="https://flaviocopes.com/t3-code/#the-mental-model" target="_blank" rel="noopener" style="color:var(--accent)">flaviocopes.com/t3-code</a></p>
    `;
  }

  function renderModule() {
    const idx = Math.max(0, D.modules.findIndex(m => m.id === S.modId));
    const m = D.modules[idx];
    const done = !!S.modsDone[m.id];
    const prev = D.modules[idx - 1], next = D.modules[idx + 1];

    return `
      <div class="btn-row" style="margin:0 0 16px">
        ${D.modules.map(x => `<button class="btn small ${x.id === m.id ? "primary" : ""}" data-open-mod="${x.id}">${x.no}${S.modsDone[x.id] ? "✓" : ""}</button>`).join("")}
      </div>

      <article class="card accent">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap">
          <div>
            <span class="chip accent">MODUL ${m.no} / 10</span>
            <span class="chip gold">${esc(m.tag)}</span>
            <h1 style="margin:8px 0 6px;font-size:24px">${esc(t(m.title))}</h1>
          </div>
          <button class="btn small ${done ? "green" : "primary"}" data-toggle-mod="${m.id}">${done ? u("doneLbl") : u("markDone")}</button>
        </div>

        <div class="callout"><strong>${u("essenceLbl")}</strong> ${esc(t(m.essence))}</div>

        <ul style="padding-left:20px;margin:14px 0">
          ${m.points.map(p => `<li style="margin-bottom:8px;font-size:14px">${esc(t(p))}</li>`).join("")}
        </ul>

        <div class="code-box">
          <div class="code-hd"><span>${esc(t(m.exampleTitle))}</span><button class="btn small" data-copy-mod="${m.id}">${u("copy")}</button></div>
          <pre>${esc(m.code)}</pre>
        </div>

        <div class="callout gold"><strong>${u("pitfallLbl")}</strong> ${esc(t(m.pitfall))}</div>

        <div class="btn-row" style="justify-content:space-between">
          ${prev ? `<button class="btn" data-open-mod="${prev.id}">${u("prev")}</button>` : "<span></span>"}
          ${next ? `<button class="btn primary" data-open-mod="${next.id}">${u("next")}</button>` : `<button class="btn green" data-goto="playbooks">⚡ ${u("nav_playbooks")} →</button>`}
        </div>
      </article>
    `;
  }

  function renderPlaybooks() {
    return `
      <section class="hero">
        <div class="eyebrow">${u("pbTag")}</div>
        <h1>${u("pbTitle")}</h1>
      </section>
      ${D.playbooks.map((p, i) => `
        <article class="card gold">
          <span class="chip gold">PLAYBOOK #${p.num}</span>
          <span class="chip accent">${esc(p.badge)}</span>
          <h2 style="margin-top:8px">${esc(t(p.title))}</h2>
          <p class="muted"><strong>${u("pbWhen")}</strong> ${esc(t(p.when))}</p>
          <ol style="padding-left:20px;margin:10px 0">
            ${p.steps.map(st => `<li style="margin-bottom:6px;font-size:13.8px">${esc(t(st))}</li>`).join("")}
          </ol>
          <div class="code-box">
            <div class="code-hd"><span>Copy-Paste Prompt / Command</span><button class="btn small" data-copy-pb="${i}">${u("copy")}</button></div>
            <pre>${esc(p.prompt)}</pre>
          </div>
        </article>
      `).join("")}
    `;
  }

  function renderLabs() {
    const sel = D.decisions.find(d => d.id === S.decId) || D.decisions[0];
    const t3txt = buildT3Json();
    const c = S.t3cfg;

    return `
      <section class="hero">
        <div class="eyebrow">${u("labTag")}</div>
        <h1>${u("labTitle")}</h1>
        <p>${u("labPick")}</p>
        <div class="btn-row">
          ${D.decisions.map((d, i) => `<button class="btn small ${d.id === sel.id ? "primary" : ""}" data-dec="${d.id}">#${i + 1} ${esc(t(d.situation).slice(0, 46))}…</button>`).join("")}
        </div>
      </section>

      <article class="card green">
        <p class="muted" style="margin-top:0">${esc(t(sel.situation))}</p>
        <h2>${u("labAction")} <span style="color:var(--green)">${esc(t(sel.action))}</span></h2>
        <p><strong>${u("labWhy")}</strong> ${esc(t(sel.why))}</p>
        <div class="code-box">
          <div class="code-hd"><span>Exact Command / Action</span><button class="btn small" data-copy-raw="${esc(sel.cmd)}">${u("copy")}</button></div>
          <pre>${esc(sel.cmd)}</pre>
        </div>
      </article>

      <article class="card accent">
        <h2>${u("t3BuilderTitle")}</h2>
        <p class="muted">${u("t3BuilderSub")}</p>
        <div class="toggle-grid">
          <label class="toggle-item"><input type="checkbox" id="cfgWorktree" ${c.mode === "worktree" ? "checked" : ""}/> Isolated Worktrees (<code>worktree</code>)</label>
          <label class="toggle-item"><input type="checkbox" id="cfgSetup" ${c.setup ? "checked" : ""}/> Auto <code>npm ci</code> + <code>.env</code> (<code>runOnWorktreeCreate</code>)</label>
          <label class="toggle-item"><input type="checkbox" id="cfgDynPort" ${c.dynPort ? "checked" : ""}/> Dynamic Port (<code>--port 0</code>)</label>
          <label class="toggle-item"><input type="checkbox" id="cfgPreview" ${c.preview ? "checked" : ""}/> Auto-Open Preview Browser</label>
          <label class="toggle-item"><input type="checkbox" id="cfgStop" ${c.stopOnSettle ? "checked" : ""}/> Stop Server on Settle (<code>stopOnSettle</code>)</label>
          <label class="toggle-item"><input type="checkbox" id="cfgClean" ${c.cleanCache ? "checked" : ""}/> Clean Build Cache (<code>runOnSettle</code>)</label>
          <label class="toggle-item"><input type="checkbox" id="cfgMulti" ${c.multiRepo ? "checked" : ""}/> Multi-Repo (<code>ignoreRepositories</code>)</label>
        </div>
        <div class="code-box">
          <div class="code-hd">
            <span>t3.json (Repo Root)</span>
            <div style="display:flex;gap:6px">
              <button class="btn small" id="copyT3Btn">${u("copy")}</button>
              <button class="btn small primary" id="dlT3Btn">${u("downloadT3")}</button>
            </div>
          </div>
          <pre id="t3Out">${esc(t3txt)}</pre>
        </div>
      </article>
    `;
  }

  function renderCheats() {
    return `
      <section class="hero">
        <div class="eyebrow">${u("cheatTag")}</div>
        <h1>${u("cheatTitle")}</h1>
        <p class="muted"><code>mod</code> = <strong>Cmd (⌘)</strong> on macOS · <strong>Ctrl</strong> on Windows/Linux. Customize in <code>~/.t3/userdata/keybindings.json</code>.</p>
      </section>

      <article class="card">
        <h2>⌨ Keyboard Shortcuts &amp; Composer Syntax</h2>
        <div class="tbl-wrap">
          <table>
            <thead><tr><th>${u("scCol1")}</th><th>${u("scCol2")}</th></tr></thead>
            <tbody>
              ${D.shortcuts.map(s => `<tr><td><kbd>${esc(s.key)}</kbd></td><td>${esc(t(s))}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </article>

      <article class="card accent">
        <h2>💻 <code>t3</code> CLI Reference</h2>
        <div class="tbl-wrap">
          <table>
            <thead><tr><th>${u("cliCol1")}</th><th>${u("cliCol2")}</th></tr></thead>
            <tbody>
              ${D.cliCommands.map(c => `<tr><td><code>${esc(c.cmd)}</code></td><td>${esc(t(c))}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </article>
    `;
  }

  function renderQuiz() {
    const qSolved = Object.values(S.quizDone).filter(Boolean).length;
    return `
      <section class="hero">
        <div class="eyebrow">${u("quizTag")}</div>
        <h1>${u("quizTitle")}</h1>
        <span class="chip green">Drills: ${Object.values(S.drillsDone).filter(Boolean).length} / ${D.drills.length}</span>
        <span class="chip accent">Quiz: ${qSolved} / ${D.quiz.length}</span>
      </section>

      <article class="card green">
        <h2>${u("drillsTitle")}</h2>
        <ul class="check-list">
          ${D.drills.map((dr, i) => {
            const ok = !!S.drillsDone[dr.id];
            return `<li class="${ok ? "done" : ""}"><input type="checkbox" data-drill="${dr.id}" ${ok ? "checked" : ""}/><span><strong>#${i + 1}.</strong> ${esc(t(dr))}</span></li>`;
          }).join("")}
        </ul>
      </article>

      <h2 style="margin:22px 0 10px">${u("quizSubTitle")} (${qSolved} / ${D.quiz.length})</h2>
      ${D.quiz.map((q, qi) => {
        const solved = !!S.quizDone[qi];
        return `
          <article class="card ${solved ? "green" : ""}">
            <div style="font-weight:700;font-size:14.5px;margin-bottom:8px">${qi + 1}. ${esc(t(q.q))} ${solved ? "✅" : ""}</div>
            ${q.opts.map((o, oi) => `
              <button class="opt-btn ${solved && oi === q.ans ? "ok" : ""}" data-qi="${qi}" data-oi="${oi}">
                ${String.fromCharCode(65 + oi)}. ${esc(t(o))}
              </button>
            `).join("")}
            <div id="qfb_${qi}" style="margin-top:8px;font-size:13px">${solved ? `<span style="color:var(--green);font-weight:700">${u("correctMsg")} ${esc(t(q.exp))}</span>` : ""}</div>
          </article>
        `;
      }).join("")}
    `;
  }

  function renderSearch(q) {
    const ql = q.toLowerCase();
    const hits = [];
    D.modules.forEach(m => {
      const hay = `${t(m.title)} ${t(m.essence)} ${m.points.map(t).join(" ")} ${m.code}`.toLowerCase();
      if (hay.includes(ql)) hits.push({ kind: `Modul ${m.no}`, title: t(m.title), snippet: t(m.essence), act: `mod:${m.id}` });
    });
    D.playbooks.forEach(p => {
      const hay = `${t(p.title)} ${t(p.when)} ${p.steps.map(t).join(" ")} ${p.prompt}`.toLowerCase();
      if (hay.includes(ql)) hits.push({ kind: `Playbook #${p.num}`, title: t(p.title), snippet: t(p.when), act: "view:playbooks" });
    });
    D.decisions.forEach(d => {
      const hay = `${t(d.situation)} ${t(d.action)} ${t(d.why)} ${d.cmd}`.toLowerCase();
      if (hay.includes(ql)) hits.push({ kind: "Decision Lab", title: t(d.situation), snippet: t(d.action), act: `dec:${d.id}` });
    });
    D.shortcuts.forEach(s => {
      const hay = `${s.key} ${t(s)}`.toLowerCase();
      if (hay.includes(ql)) hits.push({ kind: "Shortcut", title: s.key, snippet: t(s), act: "view:cheats" });
    });

    return `
      <section class="hero">
        <div class="eyebrow">${u("searchTitle")}</div>
        <h1>"${esc(q)}" (${hits.length})</h1>
      </section>
      ${hits.length ? hits.map(h => `
        <article class="card">
          <span class="chip accent">${esc(h.kind)}</span>
          <h3 style="margin-top:6px">${esc(h.title)}</h3>
          <p class="muted">${esc(h.snippet)}</p>
          <button class="btn small primary" data-hit="${esc(h.act)}">Open →</button>
        </article>
      `).join("") : `<div class="card"><p class="muted">${u("noHits")}</p></div>`}
    `;
  }

  function render() {
    updateChrome();
    const q = document.getElementById("searchBox").value.trim();
    const main = document.getElementById("main");
    if (q.length >= 2) main.innerHTML = renderSearch(q);
    else if (S.view === "mental") main.innerHTML = renderMental();
    else if (S.view === "modules") main.innerHTML = renderModule();
    else if (S.view === "playbooks") main.innerHTML = renderPlaybooks();
    else if (S.view === "labs") main.innerHTML = renderLabs();
    else if (S.view === "cheats") main.innerHTML = renderCheats();
    else if (S.view === "quiz") main.innerHTML = renderQuiz();
    bindMain();
  }

  function bindMain() {
    const main = document.getElementById("main");
    main.querySelectorAll("[data-mm]").forEach(b => b.addEventListener("click", () => { S.mmId = b.dataset.mm; save(); render(); }));
    main.querySelectorAll("[data-dec]").forEach(b => b.addEventListener("click", () => { S.decId = b.dataset.dec; save(); render(); }));
    main.querySelectorAll("[data-goto]").forEach(b => b.addEventListener("click", () => { S.view = b.dataset.goto; save(); render(); window.scrollTo(0, 0); }));
    main.querySelectorAll("[data-open-mod]").forEach(b => b.addEventListener("click", () => { S.view = "modules"; S.modId = b.dataset.openMod; save(); render(); window.scrollTo(0, 0); }));
    main.querySelectorAll("[data-toggle-mod]").forEach(b => b.addEventListener("click", () => {
      const id = b.dataset.toggleMod; S.modsDone[id] = !S.modsDone[id]; save(); render();
    }));
    main.querySelectorAll("[data-copy-raw]").forEach(b => b.addEventListener("click", () => copyText(b.dataset.copyRaw)));
    main.querySelectorAll("[data-copy-mod]").forEach(b => b.addEventListener("click", () => {
      const m = D.modules.find(x => x.id === b.dataset.copyMod); if (m) copyText(m.code);
    }));
    main.querySelectorAll("[data-copy-pb]").forEach(b => b.addEventListener("click", () => {
      const p = D.playbooks[Number(b.dataset.copyPb)]; if (p) copyText(p.prompt);
    }));
    main.querySelectorAll("[data-drill]").forEach(cb => cb.addEventListener("change", () => {
      S.drillsDone[cb.dataset.drill] = cb.checked; save();
      cb.closest("li").classList.toggle("done", cb.checked);
      updateChrome();
    }));
    main.querySelectorAll("[data-qi]").forEach(b => b.addEventListener("click", () => {
      const qi = Number(b.dataset.qi), oi = Number(b.dataset.oi), q = D.quiz[qi];
      const fb = document.getElementById(`qfb_${qi}`);
      if (oi === q.ans) {
        S.quizDone[qi] = true; save(); b.classList.add("ok");
        fb.innerHTML = `<span style="color:var(--green);font-weight:700">${u("correctMsg")} ${esc(t(q.exp))}</span>`;
        updateChrome();
      } else {
        b.classList.add("bad");
        fb.innerHTML = `<span style="color:var(--rose);font-weight:700">${u("wrongMsg")}</span>`;
      }
    }));
    main.querySelectorAll("[data-hit]").forEach(b => b.addEventListener("click", () => {
      document.getElementById("searchBox").value = "";
      const [kind, id] = b.dataset.hit.split(":");
      if (kind === "mod") { S.view = "modules"; S.modId = id; }
      else if (kind === "dec") { S.view = "labs"; S.decId = id; }
      else { S.view = id; }
      save(); render(); window.scrollTo(0, 0);
    }));

    // Live t3.json builder controls
    const syncCfg = () => {
      const elW = document.getElementById("cfgWorktree");
      if (!elW) return;
      S.t3cfg.mode = elW.checked ? "worktree" : "local";
      S.t3cfg.setup = document.getElementById("cfgSetup").checked;
      S.t3cfg.dynPort = document.getElementById("cfgDynPort").checked;
      S.t3cfg.preview = document.getElementById("cfgPreview").checked;
      S.t3cfg.stopOnSettle = document.getElementById("cfgStop").checked;
      S.t3cfg.cleanCache = document.getElementById("cfgClean").checked;
      S.t3cfg.multiRepo = document.getElementById("cfgMulti").checked;
      save();
      document.getElementById("t3Out").textContent = buildT3Json();
    };
    ["cfgWorktree", "cfgSetup", "cfgDynPort", "cfgPreview", "cfgStop", "cfgClean", "cfgMulti"].forEach(id => {
      document.getElementById(id)?.addEventListener("change", syncCfg);
    });
    document.getElementById("copyT3Btn")?.addEventListener("click", () => copyText(buildT3Json()));
    document.getElementById("dlT3Btn")?.addEventListener("click", () => {
      const blob = new Blob([buildT3Json()], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob), a = document.createElement("a");
      a.href = url; a.download = "t3.json"; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1200);
      toast("t3.json downloaded!");
    });
  }

  document.querySelectorAll(".lang-btn").forEach(b => b.addEventListener("click", () => { S.lang = b.dataset.lang; save(); render(); }));
  document.getElementById("themeBtn").addEventListener("click", () => { S.theme = S.theme === "dark" ? "light" : "dark"; save(); updateChrome(); });
  document.getElementById("brandHome").addEventListener("click", () => { S.view = "mental"; document.getElementById("searchBox").value = ""; save(); render(); });
  document.getElementById("menuBtn").addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));
  document.getElementById("searchBox").addEventListener("input", () => render());
  document.querySelectorAll(".nav-btn").forEach(b => b.addEventListener("click", () => {
    document.getElementById("searchBox").value = "";
    S.view = b.dataset.view; document.getElementById("sidebar").classList.remove("open");
    save(); render(); window.scrollTo(0, 0);
  }));
  document.getElementById("modNav").addEventListener("click", e => {
    const b = e.target.closest("[data-open-mod]");
    if (!b) return;
    document.getElementById("searchBox").value = "";
    S.view = "modules"; S.modId = b.dataset.openMod;
    document.getElementById("sidebar").classList.remove("open");
    save(); render(); window.scrollTo(0, 0);
  });

  // Refero + Figma UX enhancements: reading progress bar, Cmd+K / '/' search shortcut, Esc close, Back-to-Top
  const progEl = document.createElement("div");
  progEl.className = "read-progress";
  document.body.prepend(progEl);

  const tc = document.querySelector(".tc");
  if (tc && !tc.querySelector(".search-kbd")) {
    const k = document.createElement("kbd");
    k.className = "search-kbd";
    k.textContent = "⌘K";
    tc.appendChild(k);
  }

  const topBtn = document.createElement("button");
  topBtn.className = "back-top-btn";
  topBtn.type = "button";
  topBtn.setAttribute("aria-label", "Back to top");
  topBtn.textContent = "↑";
  topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.body.appendChild(topBtn);

  window.addEventListener("scroll", () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progEl.style.width = h > 0 ? Math.min(100, (window.scrollY / h) * 100) + "%" : "0%";
    topBtn.classList.toggle("show", window.scrollY > 360);
  }, { passive: true });

  document.addEventListener("keydown", (e) => {
    const sb = document.getElementById("searchBox");
    const tag = (document.activeElement?.tagName || "").toLowerCase();
    if (((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") || (e.key === "/" && tag !== "input" && tag !== "textarea")) {
      if (sb) { e.preventDefault(); sb.focus(); sb.select(); }
    } else if (e.key === "Escape") {
      document.getElementById("sidebar")?.classList.remove("open");
      if (document.activeElement === sb) { sb.value = ""; sb.blur(); render(); }
    }
  });

  render();
})();
