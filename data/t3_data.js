window.T3_DATA = {
  // ===========================================================================
  // 1. THE 6-LAYER MENTAL MODEL (Interactive Explorer)
  // ===========================================================================
  mentalModel: [
    {
      id: "env", num: "01",
      name: { hu: "Environment (Környezet)", en: "Environment", zh: "Environment（运行环境）" },
      short: { hu: "A lokális/távoli T3 Code szerver + gép", en: "One T3 Code server + host machine", zh: "单个 T3 Code 服务器与宿主机" },
      what: {
        hu: "Egy futó T3 Code szerver és a mögötte álló gép (pl. MacBook Pro vagy egy mindig bekapcsolt Linux VPS). Övé a fájlrendszer, a Git-állapot, a terminálok, a hitelesítő adatok és a helyi SQLite adatbázis. A desktop/web/mobil kliens CSAK nézet — a munkát mindig az Environment végzi!",
        en: "One running T3 Code server and the physical/virtual machine behind it (e.g., your MacBook Pro or an always-on Linux VPS). It owns files, Git state, terminals, credentials, and the local SQLite database. Desktop/web/mobile clients are pure views — the Environment does all execution!",
        zh: "指一台运行中的 T3 Code 服务器及其背后的主机（如 MacBook Pro 或 24 小时在线的 Linux VPS）。它拥有文件系统、Git 状态、终端、凭据和本地 SQLite 数据库。桌面/网页/移动端只是视图层，所有工作都在 Environment 上执行。"
      },
      gotcha: {
        hu: "Ha becsukod a MacBookod fedelét, a rajta futó lokális Environment megáll. Ha éjszakai vagy mobilról vezérelt ügynököket akarsz, telepítsd a szervert egy mindig futó Linux dobozra (`t3 up` + `t3 service protect`)!",
        en: "Close your laptop lid and its local Environment sleeps. For overnight or phone-steered agents, run T3 Code on an always-on Linux box or Mac Mini (`t3 up` + `t3 service protect`).",
        zh: "合上笔记本盖子，本地 Environment 就会休眠。如需后台持续运行或手机远程控制，请部署在常开 Linux 主机上（`t3 up` + `t3 service protect`）。"
      },
      exampleTitle: { hu: "Példa: Szerver indítása & távoli elérés ellenőrzése", en: "Example: Start server & check status", zh: "示例：启动服务与检查环境状态" },
      example: `t3 status --json\nt3 serve --tailscale-serve\nt3 service install && t3 service protect`
    },
    {
      id: "proj", num: "02",
      name: { hu: "Project (Projekt)", en: "Project", zh: "Project（项目）" },
      short: { hu: "1 Git repó vagy több-repós mappa + t3.json", en: "Single repo or multi-repo folder + t3.json", zh: "单仓库或多仓库目录 + t3.json" },
      what: {
        hu: "Az Environment által figyelt mappa (pl. `~/dev/saas`). A v0.1.12 óta NEM csak egyetlen Git repó lehet: lehet több repót tartalmazó szülőmappa (`api/`, `web/`, `shared/`), külső `--track` mappa (akár 128 db), vagy almodul — egyetlen közös `t3.json` automatizálással!",
        en: "A directory tracked by an Environment (e.g. `~/dev/saas`). Since v0.1.12, a project can be a single Git repo, a parent folder holding multiple repos (`api/`, `web/`, `shared/`), external tracked folders (`--track`), or submodules — governed by one checked-in `t3.json`.",
        zh: "由 Environment 追踪的目录（如 `~/dev/saas`）。自 v0.1.12 起，不仅支持单个 Git 仓库，还可以是包含多个子仓库的目录（如 `api/`、`web/`）或通过 `--track` 关联的外部目录，并由根目录 `t3.json` 统一配置脚本。"
      },
      gotcha: {
        hu: "Több-repós mappában CSAK a szülőmappa gyökerében lévő `t3.json` töltődik be, az egyes al-repók saját `t3.json` fájljai nem!",
        en: "In a multi-repo parent folder, ONLY the root project folder's `t3.json` is loaded — not `t3.json` files nested inside child repos.",
        zh: "在多仓库文件夹中，只会加载父目录根部的 `t3.json`，子仓库内的 `t3.json` 不会被自动加载。"
      },
      exampleTitle: { hu: "Példa: Több-repós projekt hozzáadása CLI-ból", en: "Example: Add multi-repo project from CLI", zh: "示例：通过 CLI 添加多仓库项目" },
      example: `t3 project add ~/dev/shop --track ~/dev/shared-types\n# A felesleges nagy vendor repó kizárása t3.json-ban:\n# "ignoreRepositories": ["vendor/legacy-sdk"]`
    },
    {
      id: "ws", num: "03",
      name: { hu: "Workspace (Munkaterület)", en: "Workspace", zh: "Workspace（工作区）" },
      short: { hu: "Aktuális checkout VAGY izolált Git worktree", en: "Current checkout OR isolated Git worktree", zh: "当前检出目录 或 独立 Git Worktree" },
      what: {
        hu: "A pontos könyvtár, amelyet a szál szerkeszt. Két módja van: (1) **Current checkout** (egy író egyszerre, látja a nem commitolt lokális fájljaidat), vagy (2) **Isolated Git worktree** (saját mappa + saját branch, közös Git adatbázissal — így 4 ügynök dolgozhat párhuzamosan ütközés nélkül!).",
        en: "The exact directory a thread edits. Two modes: (1) **Current checkout** (one writer at a time, sees your uncommitted edits), or (2) **Isolated Git worktree** (dedicated folder + branch sharing Git's object DB — letting 4 agents work in parallel without overwriting each other!).",
        zh: "线程实际编辑的目录，分为两种模式：(1) **Current checkout**（当前目录，同时只允许一个写线程，能看到未提交改动）；(2) **Isolated Git worktree**（独立分支与目录，共享 Git 对象库，可让多个 Agent 并行开发互不干扰）。"
      },
      gotcha: {
        hu: "A Git worktree CSAK a fájlokat és brancheket izolálja — a `localhost:3000` portot, a lokális Postgres adatbázist és a Docker konténerneveket NEM! Használj `--port 0`-t és `stopOnSettle: true`-t!",
        en: "Git worktrees isolate files and branches — NOT port 3000, local Postgres, or Docker container names! Always use `--port 0` and `stopOnSettle: true`.",
        zh: "Worktree 只隔离文件与分支，不隔离 3000 端口、本地 Postgres 或 Docker 容器名！务必配合 `--port 0` 与 `stopOnSettle: true`。"
      },
      exampleTitle: { hu: "Példa: Checkout átalakítása worktree-vé menet közben", en: "Example: Promote checkout to worktree mid-thread", zh: "示例：中途将当前目录迁移至独立 Worktree" },
      example: `# Ha egy kis javítás nagy átírássá nőtt:\n"Move this thread into an isolated Git worktree using t3_worktree_handoff\n and continue implementing the auth refactor there."`
    },
    {
      id: "thread", num: "04",
      name: { hu: "Thread (Szál)", en: "Thread", zh: "Thread（任务线程）" },
      short: { hu: "1 feladat tartós beszélgetése + PR/Issue/Diff", en: "Persistent conversation for 1 task + PR/Diff", zh: "单个任务的持久化会话 + PR/Issue/Diff" },
      what: {
        hu: "Egyetlen konkrét feladat tartós otthona: tárolja a modell/szolgáltató állapotot, üzeneteket, jóváhagyásokat, csatolt issue-t és PR-t. Ha bezárod a böngészőt vagy appot, a Thread zavartalanul tovább él (és fut!) a szerveren.",
        en: "The persistent home for one task: holds provider/model state, messages, approvals, diffs, linked issues, and linked PRs. Closing the desktop or web client never kills the thread — it lives on the server.",
        zh: "单个任务的持久化会话容器，保存模型状态、对话记录、审批、Diff、关联 Issue 与 PR。关闭客户端不会中断线程，它始终在服务器端继续运行。"
      },
      gotcha: {
        hu: "Ne zsúfolj 5 különböző feladatot egyetlen hosszú szálba! 1 feladat = 1 szál. Ha elágaznál, használj Fork-ot vagy új Worktree szálat (`Cmd+Enter` háttérben indít és nyit egy új szálat!).",
        en: "Never cram 5 unrelated tasks into one mega-thread! 1 task = 1 thread. Use Fork or `Cmd+Enter` (background dispatch) to spin up clean parallel threads.",
        zh: "切勿把 5 个不相关任务塞进同一长线程！坚持「1 任务 = 1 线程」，善用 Fork 或 `Cmd+Enter` 后台派发新线程。"
      },
      exampleTitle: { hu: "Példa: Szál indítása közvetlenül terminálból", en: "Example: Script a thread from your shell", zh: "示例：从命令行脚本启动并等待线程" },
      example: `t3 thread start --project ~/dev/app --prompt "Audit auth middleware for IDOR bugs"\nt3 thread list`
    },
    {
      id: "turn", num: "05",
      name: { hu: "Turn + Checkpoint", en: "Turn + Checkpoint", zh: "Turn（轮次）+ 检查点" },
      short: { hu: "1 kérés–válasz kör rejtett Git mentésponttal", en: "1 user–agent cycle wrapped in hidden Git ref", zh: "带隐藏 Git 快照的单次交互轮次" },
      what: {
        hu: "Minden egyes kérés–válasz kört a T3 Code automatikusan becsomagol egy rejtett lokális Git checkpointba (`refs/t3/checkpoints/`). Így körönként nézheted a diffet, és bármelyik korábbi üzenetnél 1 kattintással időutazhatsz (**Edit from here → Revert files too**).",
        en: "Every single user–agent turn is wrapped in hidden local Git checkpoints (`refs/t3/checkpoints/`). You can inspect exact per-turn diffs and time-travel back to any earlier message (**Edit from here → Revert files too**).",
        zh: "每次用户-Agent 交互轮次都会自动封装隐藏的本地 Git 检查点（`refs/t3/checkpoints/`）。你可以逐轮查看 Diff，并在任意历史消息处一键回溯（**Edit from here → Revert files too**）。"
      },
      gotcha: {
        hu: "A `Revert files too` CSAK izolált worktree-ben működik, és biztonságból visszautasítja a futást, ha két aktív szál osztozik ugyanazon a mappán! A checkpointok soha nem pusholódnak remote-ra — fontos munkát mindig commitolj!",
        en: "`Revert files too` ONLY works in an isolated worktree (refuses if two active threads share the directory). Checkpoints never push to remote — always commit real milestones!",
        zh: "`Revert files too` 仅在独立 Worktree 中可用（若两线程共享目录会被拒绝）。检查点不会推送到远程，重要成果仍需正常 Git Commit！"
      },
      exampleTitle: { hu: "Példa: Elcsúszott szál tiszta megmentése", en: "Example: Recovering a drifted thread cleanly", zh: "示例：优雅挽救跑偏的线程" },
      example: `# NE pazarolj tokeneket 5 javító promttal!\n# 1) Kód + chat visszaállítása: Edit from here -> Revert files too\n# 2) Kód megtartása, tiszta chat: /clear\n# 3) Másik ötlet kipróbálása: Fork from earlier turn`
    },
    {
      id: "prov", num: "06",
      name: { hu: "Provider (Ügynök-motor)", en: "Provider", zh: "Provider（底层代理引擎）" },
      short: { hu: "Claude Code, Codex, Antigravity, Cursor, Grok, ACP", en: "Claude Code, Codex, Antigravity, Cursor, Grok, ACP", zh: "Claude Code、Codex、Antigravity、Cursor、Grok、ACP" },
      what: {
        hu: "A háttérben futó valódi kódoló-ügynök (harness). A T3 Code NEM egy buta egységesítő wrapper: megmaradnak az adott motor natív modelljei, reasoning effort szintjei, Plan módja és jogosultsági ellenőrzői — ráadásul **szálon belül is válthatsz** vagy **`delegate_task`-kal áthívhatsz** egy másik modellcsaládba!",
        en: "The actual coding-agent harness running underneath. T3 Code is NOT a dumb generic wrapper: native models, reasoning effort, Plan mode, and safety classifiers stay intact — AND you can switch providers mid-thread or invoke another model family via `delegate_task`!",
        zh: "底层真正执行的编码代理运行时。T3 Code 并非简陋套壳：各家原生模型、推理强度、Plan 模式与安全审查均完整保留，且支持线程中途切换引擎或用 `delegate_task` 跨引擎委派任务！"
      },
      gotcha: {
        hu: "A T3 Code NEM ad el tokeneket: a saját meglévő előfizetéseidet / CLI bejelentkezéseidet (`claude auth login`, Codex, Google AI Pro Antigravity) használja! A szálcímeket és commit-üzeneteket viszont tedd át egy gyors Text Generatorra (pl. Ollama / OpenRouter), hogy ne drága ügynök-köröket égess!",
        en: "T3 Code sells ZERO tokens: it uses your own existing CLI logins/subscriptions. Offload thread titles & commit messages to a cheap/local Text Generator (Ollama / OpenAI / OpenRouter) so you stop burning coding-agent turns!",
        zh: "T3 Code 不售卖 Token，直接复用你已有的订阅或本地 CLI 登录。务必将标题生成与 Commit 信息外包给廉价/本地 Text Generator（如 Ollama），避免浪费昂贵的编码代理额度！"
      },
      exampleTitle: { hu: "Példa: Kereszt-szolgáltatói második vélemény (delegate_task)", en: "Example: Cross-provider 2nd opinion via delegate_task", zh: "示例：用 delegate_task 发起跨引擎代码复核" },
      example: `# Claude Code vagy Codex szálban, commit előtt:\n"Use delegate_task to launch TWO independent read-only reviewers:\n 1) Antigravity (Gemini) checking edge cases & security in the uncommitted diff\n 2) Codex/Claude checking test coverage & regressions.\n Compare both reports here before we commit."`
    }
  ],

  // ===========================================================================
  // 2. IS vs ISN'T (Quick Essence)
  // ===========================================================================
  isVsIsnt: [
    {
      is:   { hu: "Helyi ügynök-vezérlőpult (Agent Harness Control Plane)", en: "Local Agent Harness Control Plane above your CLIs", zh: "凌驾于各家 CLI 之上的本地 Agent 控制平面" },
      isnt: { hu: "NEM token-szolgáltató (saját előfizetéseidet / kulcsaidat használja)", en: "NOT a model/token vendor (bring your own subs/keys)", zh: "不是模型或 Token 供应商（自带订阅或密钥）" }
    },
    {
      is:   { hu: "Egységes felület párhuzamos worktree-khez, diffekhez és PR-okhoz", en: "Unified UI for parallel worktrees, 4-scope diffs & PRs", zh: "统一管理并行 Worktree、四维 Diff 与 PR 的控制台" },
      isnt: { hu: "NEM felhős sandbox (ha alszik a géped, megáll a szerver)", en: "NOT a hosted cloud sandbox (laptop sleeps = server stops)", zh: "不是云端托管沙盒（本机休眠即停止）" }
    },
    {
      is:   { hu: "Központi MCP Gateway + rejtett Git checkpoint időgép", en: "Central MCP Gateway (v0.1.14) + hidden Git checkpoints", zh: "集中式 MCP 网关 (v0.1.14) + 隐藏 Git 检查点时光机" },
      isnt: { hu: "NEM önálló biztonsági fal (Full access = teljes gép-hozzáférés!)", en: "NOT a security sandbox on its own (Full access = full shell!)", zh: "本身不是安全隔离沙箱（Full access 拥有本机完整权限）" }
    },
    {
      is:   { hu: "Kereszt-ügynöki delegálás & többgép-átadás (Mac ↔ Linux ↔ Mobil)", en: "Cross-provider delegation & cross-machine handoffs", zh: "跨引擎委派协作与跨设备无缝接力（Mac/Linux/手机）" },
      isnt: { hu: "NEM lokális LLM-motor (promptjaid a választott felhőbe mennek, kivéve Ollama/OpenCode)", en: "NOT a local inference engine (unless pointed at Ollama/LM Studio)", zh: "不是本地推理引擎（除非手动指向 Ollama / LM Studio）" }
    }
  ],

  // ===========================================================================
  // 3. 10 EXPANDED LEARNABLE MODULES WITH CONCRETE EXAMPLES
  // ===========================================================================
  modules: [
    {
      id: "m01", no: "01", tag: "Core",
      title: { hu: "A Mentális Modell & Első Biztonságos Indítás", en: "The Mental Model & Safe First Run", zh: "心智模型与首次安全启动" },
      essence: {
        hu: "Ha 1 ügynököt futtatsz, elég a terminál. Amint 3–5 párhuzamos feladat fut, szétcsúszik, melyik ág kié, ki vár jóváhagyásra, és melyik szerver melyik porton fut. A T3 Code ezt egyetlen helyi vezérlőpultba rendezi: `Environment → Project → Workspace → Thread → Turn (+Checkpoint) → Provider`.",
        en: "Running 1 CLI agent is easy. Running 4 in parallel turns into branch/port/approval chaos. T3 Code unifies everything via one local control plane: `Environment → Project → Workspace → Thread → Turn (+Checkpoint) → Provider`.",
        zh: "单开一个 CLI 代理很简单，但同时跑 4 个就会陷入分支、端口与审批混乱。T3 Code 用六层模型统一掌控：`Environment → Project → Workspace → Thread → Turn (+Checkpoint) → Provider`。"
      },
      points: [
        { hu: "Telepítés Macen 10 mp alatt: `brew install --cask t3-code` vagy CLI-ból `curl -fsSL https://t3.codes/install.sh | sh`.", en: "Install in 10s on macOS: `brew install --cask t3-code` or CLI `curl -fsSL https://t3.codes/install.sh | sh`.", zh: "macOS 10 秒安装：`brew install --cask t3-code` 或 CLI `curl -fsSL https://t3.codes/install.sh | sh`。" },
        { hu: "Első próba mindig **Supervised** módban, **csak olvasható (read-only)** promttal induljon — így fájl-módosítás nélkül ellenőrzöd a szolgáltatót és a streaminget!", en: "Always run your first test in **Supervised** mode with a **read-only prompt** — verifying provider startup, file reads, and persistence with zero risk.", zh: "首次在真实仓库测试务必选择 **Supervised** 模式并发送**只读提示词**，零风险验证引擎启动、文件读取与持久化。" },
        { hu: "Gyors kísérleti szál projekt nélkül is indítható: `Cmd+Alt+N` (Start without a project).", en: "Start a scratch thread without adding a repo anytime via `Cmd+Alt+N`.", zh: "随时可用 `Cmd+Alt+N` 启动无项目的临时实验线程。" }
      ],
      exampleTitle: { hu: "Első biztonságos bemelegítő prompt (másold be új repónál!)", en: "First Safe Warm-Up Prompt (copy into any new repo)", zh: "首次安全热身提示词（适用于任何新仓库）" },
      code: `Read this repository and trace how a request flows from the HTTP route\nto the database layer. List the 5 most important files and any test commands.\nDo NOT edit any files or run destructive commands.`,
      pitfall: {
        hu: "Tipp: A v0.1.0+ (V2) szerverek és régi V1 kliensek nem kompatibilisek — mindig frissítsd együtt a szervert, a desktop appot és a mobil appot (`t3 update`)!",
        en: "Gotcha: V2 servers (v0.1.0+) reject old V1 clients — always update server, desktop app, and mobile app (2.0+) together via `t3 update`.",
        zh: "注意：V2 服务端（v0.1.0+）不兼容旧版 V1 客户端，务必通过 `t3 update` 同步更新服务端、桌面端与移动端。"
      }
    },
    {
      id: "m02", no: "02", tag: "Setup",
      title: { hu: "Szolgáltatók, Központi MCP Gateway & Text Generator Spórolás", en: "Providers, Central MCP Gateway & Text Generators", zh: "多引擎接入、集中式 MCP 网关与文本生成器省钱法" },
      essence: {
        hu: "A v0.1.14 két óriási profi funkciót hozott: (1) Egyetlen helyen kezelheted az MCP szervereket és skilleket MINDEN ügynököd számára (Claude, Codex, Antigravity, Cursor, Grok), (2) a szálcímeket, branch-neveket és commit-üzeneteket kiszervezheted egy filléres vagy lokális (Ollama / LM Studio) Text Generatorra!",
        en: "v0.1.14 delivers two massive force multipliers: (1) manage MCP servers & hidden skills ONCE across Claude, Codex, Antigravity, Cursor, and Grok via the local OAuth MCP gateway (`/mcp/up/<name>`), and (2) offload titles, branch names, and commit messages to a fast cheap API or local Ollama/LM Studio!",
        zh: "v0.1.14 带来两大提效利器：(1) 通过本地 OAuth MCP 网关（`/mcp/up/<name>`）一处配置即同步给 Claude、Codex、Antigravity 等全部引擎；(2) 将标题、分支名与 Commit 信息外包给低价 API 或本地 Ollama/LM Studio！"
      },
      points: [
        { hu: "Kapcsold be: `Settings → Labs → MCP gateway` → `Settings → Tools` alatt 1 kattintással importálhatod a Claude/Codex/Antigravity meglévő MCP-it!", en: "Enable `Settings → Labs → MCP gateway`, then open `Settings → Tools` to import existing MCP servers discovered from Claude, Codex, Antigravity, and Cursor.", zh: "开启 `Settings → Labs → MCP gateway`，即可在 `Settings → Tools` 中一键导入各代理已有的 MCP 服务。" },
        { hu: "Soha ne tegyél nyers API kulcsot a `settings.json`-ba! Használj `${OPENAI_API_KEY}` vagy `${env:NAME}` hivatkozást (a login shellből töltődik be), vagy 1Password integrációt!", en: "Never hardcode raw keys in `settings.json`! Use `${NAME}` or `${env:NAME}` (loaded from your login shell) or 1Password + `request_secret`.", zh: "切勿将明文密钥写入 `settings.json`！使用 `${NAME}`、`${env:NAME}`（自动从登录 Shell 注入）或 1Password 引用。" },
        { hu: "Spórolási aranytipp: `Settings → Providers → Text generators → Add generator` → Custom OpenAI-compatible: `http://localhost:11434/v1` (Ollama) vagy `http://localhost:1234/v1` (LM Studio)!", en: "Token-saver gold: add local Ollama (`http://localhost:11434/v1`) or LM Studio (`http://localhost:1234/v1`) as a Text Generator for titles, commits, and PR drafts. (Only PR Review Guides still need Codex/Claude.)", zh: "省额度秘籍：把本地 Ollama（`http://localhost:11434/v1`）或 LM Studio 设为 Text Generator 负责标题与 Commit（仅 PR Review Guide 仍需 Codex/Claude）。" }
      ],
      exampleTitle: { hu: "Példa: Központi MCP & zajszűrés (~/.t3/userdata/settings.json)", en: "Example: Central MCP & skill filtering (~/.t3/userdata/settings.json)", zh: "示例：集中配置 MCP 与屏蔽冗余 Skill" },
      code: `{\n  "mcpServers": {\n    "refero": {\n      "url": "https://api.refero.design/mcp",\n      "headers": { "Authorization": "Bearer \${REFERO_MCP_TOKEN}" }\n    },\n    "postgres-ro": {\n      "command": "npx",\n      "args": ["-y", "@modelcontextprotocol/server-postgres", "\${DATABASE_RO_URL}"]\n    }\n  },\n  "disabledSkills": ["noisy-legacy-skill"]\n}`,
      pitfall: {
        hu: "Ha új MCP szervert vagy skillt telepítettél, futtasd a Command Palette-ből (`Cmd+K`) a **Restart agent session** parancsot, különben a futó szál még nem látja!",
        en: "After installing a new MCP server or skill, trigger **Restart agent session** from `Cmd+K` so the active thread reloads it!",
        zh: "安装新 MCP 或 Skill 后，记得通过 `Cmd+K` 执行 **Restart agent session** 让当前会话生效！"
      }
    },
    {
      id: "m03", no: "03", tag: "Speed",
      title: { hu: "Composer Mesterfogások: /side, /btw, Queue vs. Steer & SnapShots", en: "Composer Power: /side, /btw, Queue vs. Steer & SnapShots", zh: "输入框高阶技巧：/side、队列/转向控制与 SnapShots" },
      essence: {
        hu: "A profi T3 Code használó SOHA nem bámulja tétlenül a pörgő spinnert! Miközben az ügynök dolgozik, sorba állíthatod a következő lépést (**Queue**), menet közben módosíthatod az irányát (**Steer**), oldalchatben kérdezhetsz kontextus-szennyezés nélkül (`/side` vagy `/btw`), vagy 2 Shift lenyomással beküldhetsz egy UI-hibát akadálymentességi fával együtt (**SnapShots**)!",
        en: "Pro T3 Code users never sit staring at a spinner! While a turn runs, you can **Queue** the next instruction, **Steer** mid-flight, ask side questions without polluting context (`/side` or `/btw`), dispatch in background (`Cmd+Enter`), or double-tap both Shift keys to drop a **SnapShot** (screenshot + accessibility tree)!",
        zh: "高手从不干等转圈！Agent 运行期间你可以**排队**后续任务（Queue）、中途**纠偏**（Steer）、用 `/side` 或 `/btw` 侧边提问不污染主上下文，还能双按 Shift 发送自带无障碍树信息的 **SnapShot**！"
      },
      points: [
        { hu: "**`/side` vagy `/btw` (Oldalchat):** Gyors mellékkérdés („Mi ez a regex?”) anélkül, hogy bepiszkítaná a fő szál kontextusablakát!", en: "**`/side` or `/btw` (Side chat):** Ask a quick tangent ('What does this regex do?') without bloating the main coding thread!", zh: "**`/side` 或 `/btw`（侧边问答）：** 随时提旁支问题而不污染主编码线程上下文！" },
        { hu: "**Queue vs. Steer menet közben:** Ha fut egy kör, `Cmd+Enter` megfordítja az alapértelmezett Queue/Steer módot arra az egy üzenetre; `Cmd+Shift+Enter` azonnal Steer-ré lépteti elő a legrégebbi sorban álló üzenetet; `Option+Up` szerkeszti!", en: "**Live Queue vs. Steer:** While running, `Cmd+Enter` flips Queue↔Steer for one message; `Cmd+Shift+Enter` promotes the oldest queued message to immediate Steer; `Option+Up` edits it!", zh: "**实时排队与纠偏：** 运行中按 `Cmd+Enter` 临时切换 Queue/Steer，`Cmd+Shift+Enter` 将队列消息立刻提升为 Steer，`Option+Up` 修改排队消息。" },
        { hu: "**Nagy beillesztés & Kép-jelölés (v0.1.14):** 32 KiB feletti paste automatikusan fájl-csatolmány lesz (`Cmd+Shift+V` inline tartja); képekre szabadkézzel rajzolhatsz nyilat/szöveget küldés előtt! **Dupla Shift** = SnapShot (kép + ablak szövegfa)!", en: "**Attachments & SnapShots (v0.1.14):** Pasting ≥32 KiB auto-attaches as a file (`Cmd+Shift+V` forces inline); draw arrows/labels directly on attached images; tap **both Shift keys** for a global SnapShot with app accessibility text!", zh: "**大文本与图片批注 (v0.1.14)：** 粘贴 ≥32 KiB 自动转附件（`Cmd+Shift+V` 强制内联）；支持在图片上直接画箭头批注；同时按**左右 Shift** 触发带界面文本树的全局 SnapShot！" }
      ],
      exampleTitle: { hu: "Példa: Composer szintaxis & élő vezérlési szekvencia", en: "Example: Composer syntax & live steering sequence", zh: "示例：输入框快捷语法与实时调度流程" },
      code: `# 1) Fő feladat indítása háttérben + új szál nyitása: Cmd+Enter\n"Refactor the checkout API to return typed Zod errors and update unit tests."\n\n# 2) Miközben fut, mellékkérdés kontextus-szennyezés nélkül:\n/side Which HTTP status code does our Stripe webhook handler expect on retry?\n\n# 3) Sorba állítás (Queue) a kör végére:\n"Now run npm test and summarize any remaining failing snapshots."\n\n# 4) Kontextus tömörítése vagy tiszta lap:\n/compact   # összefoglalja az előzményt\n/clear     # megtartja a fájlokat, új tiszta agent-sessiont indít`,
      pitfall: {
        hu: "Ha elszállt a gondolatmeneted írás közben, `Cmd+S` elmenti (stash-eli) a piszkozatodat a csatolmányokkal együtt, és később ugyanazzal visszahozhatod!",
        en: "Need to pivot mid-draft? Hit `Cmd+S` to stash your entire composer draft + attachments and restore it later!",
        zh: "写到一半想先处理别的事？按 `Cmd+S` 暂存当前草稿与全部附件，稍后一键恢复！"
      }
    },
    {
      id: "m04", no: "04", tag: "Parallel",
      title: { hu: "Párhuzamos Git Worktree-k & Több-Repós Projektek (v0.1.12)", en: "Parallel Git Worktrees & Multi-Repo Projects", zh: "并行 Git Worktree 与多仓库项目" },
      essence: {
        hu: "Ez a T3 Code igazi szuperereje: ugyanazon a repón egyszerre 3–4 ügynök dolgozhat egymástól izolált Git worktree-kben (saját mappa + saját branch), miközben a v0.1.12 óta egyetlen worktree-szál akár egyszerre szerkeszthet `api/`, `web/` és `shared/` repókat közös branch-en!",
        en: "T3 Code's true superpower: run 3–4 parallel agents on the same repo in isolated Git worktrees (own folder + branch), and since v0.1.12 span `api/`, `web/`, and `shared/` repos together on one synchronized branch in a single thread!",
        zh: "T3 Code 的核心王牌：同一仓库同时开 3–4 个隔离 Worktree 并行开发；自 v0.1.12 起更支持单线程跨 `api/`、`web/`、`shared/` 多仓库同步建分支联动修改！"
      },
      points: [
        { hu: "**Mikor Current Checkout?** Ha csak 1 író kell, vagy látnia kell a nem commitolt helyi módosításaidat (a többi szál ilyenkor legyen szigorúan read-only!).", en: "**When Current Checkout?** When you want 1 writer seeing your uncommitted local edits (keep any sibling threads read-only!).", zh: "**何时用 Current Checkout？** 仅需单写手且要读取本地未提交改动时（其他同目录线程请保持只读）。" },
        { hu: "**Mikor New Worktree?** Minden párhuzamos feature, bugfix vagy kísérlet esetén! Kapcsold be Macen: `Settings → Labs → Fast worktree checkout` (APFS copy-on-write, 2× gyorsabb!).", en: "**When New Worktree?** Every parallel feature, bugfix, or experiment! On macOS, enable `Settings → Labs → Fast worktree checkout` (APFS copy-on-write = 2× faster!).", zh: "**何时用 New Worktree？** 所有并行功能、修复与实验！macOS 强烈建议开启 `Labs → Fast worktree checkout`（APFS 写时复制，速度翻倍）。" },
        { hu: "**Közös port-ütközés elkerülése:** A worktree-k NEM izolálják a 3000-es portot! Használj `--port 0` (vagy dinamikus portot) + `stopOnSettle: true` + `Automatically pull` beállítást!", en: "**Avoid port/DB collisions:** Worktrees don't isolate port 3000 or Postgres! Use `--port 0`, `stopOnSettle: true`, and enable `Automatically pull` for clean base branches.", zh: "**避免端口冲突：** Worktree 不隔离 3000 端口或本地数据库！用 `--port 0` 与 `stopOnSettle: true` 自动清理进程。" }
      ],
      exampleTitle: { hu: "Példa: 3 párhuzamos szál egyetlen napon (ütközés nélkül)", en: "Example: 3 parallel threads in one afternoon (zero collisions)", zh: "示例：一下午零冲突并行跑 3 个线程" },
      code: `# Szál A (Worktree: feat/stripe-webhooks) -> Claude Sonnet 5.5\n# Szál B (Worktree: fix/mobile-nav)       -> Codex (gyors UI fix)\n# Szál C (Current checkout, READ-ONLY)    -> Antigravity (architektúra audit)\n\n# Gyorsbillentyű előző worktree újrahasznosításához:\nCmd+Shift+L   # Reuse previous worktree directly\nCmd+Shift+X   # Workspace váltó (Current checkout <-> New worktree)`,
      pitfall: {
        hu: "Ha több-repós mappában a repókon KÍVÜL eső fájlokat (pl. gyökér `README.md`) szerkesztesz, azok közös hivatkozások (nem másolatok), így minden szálban megváltoznak!",
        en: "In a plain multi-repo folder, files outside individual Git repos are shared links (not copies), so editing them affects every thread!",
        zh: "在普通多仓库父目录中，位于各子仓库之外的根级文件是共享链接而非副本，修改会影响所有线程！"
      }
    },
    {
      id: "m05", no: "05", tag: "Safety",
      title: { hu: "Jogosultsági Módok, Plan Mode & Checkpoint Időutazás", en: "Permissions, Plan Mode & Checkpoint Time-Travel", zh: "权限模式、Plan 规划模式与检查点时光机" },
      essence: {
        hu: "A T3 Code különválasztja a **Jogosultsági módot** (*mit futtathat engedély nélkül*) és az **Interakciós módot** (*Normal vs. Plan*). Ha pedig a 4. körben rossz irányba fordul a szál, **NE vitatkozz vele több promttal** — használd a 4 tiszta visszaállító mozdulat egyikét!",
        en: "T3 Code separates **Permission Mode** (*what can run without asking*) from **Interaction Mode** (*Normal vs. Plan*). And when a thread drifts on Turn 4, **stop arguing with broken context** — use one of the 4 clean recovery moves!",
        zh: "T3 Code 严格区分**权限模式**（能否自动执行）与**交互模式**（Normal vs. Plan）。当第 4 轮思路跑偏时，别再用纠偏提示词浪费 Token，直接用 4 种标准回滚动作！"
      },
      points: [
        { hu: "**4 Jogosultsági mód (`Cmd+Shift+A`):** `Supervised` (mindenre kérdez) · `Auto-accept edits` (fájlok OK, shell kérdez) · `Auto` (natív biztonsági bíráló) · `Full access` (csak eldobható worktree-ben!).", en: "**4 Permission Modes (`Cmd+Shift+A`):** `Supervised` (asks all) · `Auto-accept edits` (edits auto, shell asks) · `Auto` (native safety reviewer) · `Full access` (disposable worktrees only!).", zh: "**4 种权限模式（`Cmd+Shift+A`）：** `Supervised`（全审批）· `Auto-accept edits`（自动改文件、命令审批）· `Auto`（原生安全审查）· `Full access`（仅限隔离 Worktree）。" },
        { hu: "**Plan Mode:** Több fájlt érintő architektúra-váltásnál mindig kapcsold be — az ügynök előbb felderít és tervet ír, 0 fájlt érintve! Egysoros javításnál hagyd ki.", en: "**Plan Mode:** Switch to Plan whenever a task touches multiple subsystems so the agent maps out a plan before touching a single file. Skip for trivial 1-liners.", zh: "**Plan 模式：** 涉及多模块改造时必开，先出方案再动代码；一行小修直接跳过。" },
        { hu: "**4 Tiszta Visszaállítás:** (1) Rossz kód + rossz irány → `Edit from here → Revert files too`, (2) Jó kód, túl hosszú chat → `/clear` vagy `Revert and keep changes`, (3) B-terv tesztelése → `Fork`, (4) Másik modell kell → Provider switch / Handoff!", en: "**4 Clean Recovery Moves:** (1) Bad code + bad drift → `Edit from here → Revert files too`; (2) Good code, noisy chat → `/clear` or `Revert & keep changes`; (3) Try Plan B → `Fork`; (4) Need a smarter brain → Mid-thread Provider Handoff!", zh: "**4 种干净挽救术：** (1) 代码思路全错 → `Edit from here → Revert files too`；(2) 代码不错仅上下文乱 → `/clear`；(3) 试 B 方案 → `Fork`；(4) 换更强模型 → 中途无缝切换引擎。" }
      ],
      exampleTitle: { hu: "Példa: Biztonságos Plan → Implementáció munkafolyamat", en: "Example: Safe Plan → Execute workflow", zh: "示例：安全的先规划再执行流程" },
      code: `# 1. Új worktree szál + Plan mód bekapcsolva\n"Design a migration from session cookies to JWT refresh tokens across api/ and web/.\n List affected files, rollback risks, and test cases. Do NOT write code yet."\n\n# 2. Ha tetszik a terv -> válts Normal módra + Auto-accept edits:\n"Approved. Implement steps 1–3 only, then run the auth test suite."\n\n# 3. Ha egy jóváhagyási kártya (Approval) várakozik, de módosítanál:\n# Írj be választ a composerbe -> automatikusan elutasítja a kártyát és átirányítja az ügynököt!`,
      pitfall: {
        hu: "Figyelem: az új szálak alapértelmezésben `Full access`-szel indulnak! Állítsd át `Settings → Threads → New threads → Permissions` alatt `Auto` vagy `Supervised`-ra, amíg tanulod!",
        en: "Warning: new threads default to `Full access`! Change the global default under `Settings → Threads → New threads → Permissions` to `Auto` or `Supervised` while learning.",
        zh: "警告：新建线程默认为 `Full access`！建议先在 `Settings → Threads → New threads → Permissions` 改成 `Auto` 或 `Supervised`。"
      }
    },
    {
      id: "m06", no: "06", tag: "Multi-AI",
      title: { hu: "Multi-Provider Orchestráció, delegate_task & Handoff", en: "Multi-Provider Orchestration & Portable Handoffs", zh: "多引擎协同、delegate_task 委派与上下文交接" },
      essence: {
        hu: "A legtöbben csak füles chat-ablakként használják a T3 Code-ot. Az igazi áttörés ott kezdődik, amikor **egy munkafolyamaton belül kombinálod a modellcsaládokat**: pl. Claude/Codex kódol, majd **`delegate_task`-kal áthívja az Antigravity-t (Gemini) és egy másik ügynököt** független diff-auditra, vagy szál közben váltasz szolgáltatót!",
        en: "Most users treat T3 Code as tabbed chats. The real leap happens when you **combine model families in one workflow**: e.g., Claude/Codex implements while calling `delegate_task` to summon **Antigravity (Gemini)** + a second harness for independent diff review — or switching providers mid-thread!",
        zh: "多数人只把 T3 Code 当多标签聊天框，真正的跃迁在于**同一任务联动多模型家族**：如 Claude/Codex 主写代码，通过 `delegate_task` 派出 **Antigravity (Gemini)** 与另一引擎并行复核 Diff，或中途无痛换引擎！"
      },
      points: [
        { hu: "**`delegate_task` párhuzamos al-ügynökök:** A fő szál elindíthat más engedélyezett szolgáltatókat akár saját worktree-ben is, majd összehasonlítja a jelentéseiket!", en: "**Cross-provider `delegate_task`:** Any supported parent thread can spin up child tasks on other providers (even in separate worktrees) and synthesize their findings!", zh: "**跨引擎 `delegate_task`：** 主线程可并行派发子任务给其他引擎（可选独立 Worktree），并自动汇总对比报告。" },
        { hu: "**Antigravity delegálás (Dec 1 Terms OK):** A Google dec. 1-i feltételei kifejezetten engedélyezik, hogy Codexből/Claude Code-ból delegálj kód-review-t, bug-vadászatot vagy képernyőkép-elemzést Antigravity (Gemini) felé!", en: "**Antigravity delegation (Dec 1 Terms compliant):** Explicitly permitted on Google AI Pro/Ultra — keep Claude/Codex driving while delegating diff reviews, log digging, or visual checks to Antigravity!", zh: "**合规调用 Antigravity：** Google 12 月条款明确允许由 Claude/Codex 向 Antigravity 委派代码复核、日志排查或视觉分析任务！" },
        { hu: "**Hordozható Handoff (szálközi váltás):** Ha szolgáltatót váltasz szál közben, a T3 Code a legfontosabb előzményeket átviszi (`T3CODE_CONTEXT_HANDOFF_TOKEN_CAP=16000`, állítható 1k–64k között), és a legújabb promptodat SOHA nem csonkolja!", en: "**Portable Mid-Thread Handoff:** Switch providers mid-thread anytime — T3 Code transfers a budgeted context summary (`T3CODE_CONTEXT_HANDOFF_TOKEN_CAP=16000`) while NEVER truncating your newest prompt!", zh: "**便携式跨引擎交接：** 中途切换引擎时自动按预算携带核心历史（默认 `T3CODE_CONTEXT_HANDOFF_TOKEN_CAP=16000`），且绝不截断你的最新指令！" }
      ],
      exampleTitle: { hu: "Példa: Kockázatos PR dupla független auditja (3 modellcsalád)", en: "Example: Dual Independent Audit Across 3 Model Families", zh: "示例：高风险改动的三模型家族交叉复核" },
      code: `# Fő szál: Claude Opus 5.5 befejezte a fizetési modul átírását.\n# Következő üzenet ugyanebben a szálban:\n\n"Before we commit, call delegate_task in parallel:\n - Subagent 1 (Antigravity / Gemini): Read-only security & race-condition audit\n   of our uncommitted git diff.\n - Subagent 2 (Codex): Read-only check for missing edge-case tests & type bugs.\nPresent a side-by-side table of findings where both agree vs. disagree."`,
      pitfall: {
        hu: "Ha a delegált al-ügynök engedélyt kér (Approval), a jóváhagyási kártyája közvetlenül a szülő szálban jelenik meg — onnan tudod elfogadni vagy elutasítani!",
        en: "When a delegated subagent needs shell approval, its Approval card surfaces right inside your parent thread!",
        zh: "子代理需要权限审批时，审批卡片会直接弹出在父线程中，无需切屏！"
      }
    },
    {
      id: "m07", no: "07", tag: "Review",
      title: { hu: "Diff-nézetek, Beépített Böngésző, Emulátorok & PR Watch", en: "4 Diff Scopes, Built-in Browser, Simulators & PR Watch", zh: "四维 Diff、内置浏览器、模拟器与 PR 自动看护" },
      essence: {
        hu: "A T3 Code-ból ki sem kell lépned az Issue-tól a merge-elt PR-ig: 4 diff-nézetet kapsz (körönkénti, commit, teljes változás, PR), beépített böngészőt és élő iOS/Android emulátort, automatikus **PR Review Guide**-ot és **PR Watch**-ot, amely felébreszti az ügynököt, ha elbukik a CI!",
        en: "Go from Issue to merged PR without leaving T3 Code: 4 diff scopes, built-in browser + live iOS/Android simulators, multi-step **PR Review Guides**, and **PR Watch** that wakes your agent automatically on CI failure or reviewer comments!",
        zh: "无需离开 T3 Code 即可走完从 Issue 到 Merge 全流程：支持四维 Diff、内置浏览器与实时 iOS/Android 模拟器、AI 生成 **PR Review Guide** 以及 CI 挂掉自动唤醒修复的 **PR Watch**！"
      },
      points: [
        { hu: "**4 Diff Scope + Globális keresés:** Turn diff (csak az utolsó kör), Uncommitted changes, Branch vs. base, és PR diff — plusz `viewed` pipák nagy PR-okhoz!", en: "**4 Diff Scopes + Global Diff Search:** Per-turn, uncommitted changes, branch vs. base, and full PR diff — with 'viewed' marks & GitHub PR stacks!", zh: "**四维 Diff 与已读标记：** 支持单轮、未提交、分支对比和完整 PR Diff，大改动可逐文件标记已阅。" },
        { hu: "**Beépített Böngésző & Eszközök (Devices):** A távoli Linux szerveren futó dev-szervert közvetlenül megnyitja a laptopod in-app böngészőjében (`Cmd+kattintás` port-forwarddal), és élő iOS/Android emulátort is vezérel!", en: "**Built-in Browser & Devices:** Preview remote Linux dev servers directly in-app (`Cmd-click` to port-forward to localhost) and inspect live iOS Simulators & Android Emulators!", zh: "**内置浏览器与真机/模拟器：** 远程 Linux 开发服务器可一键隧道转发到内置浏览器（`Cmd+点击`映射到本地端口），并直连 iOS/Android 模拟器！" },
        { hu: "**PR Watch életciklus:** Nyisd meg a PR-t, kérj Review Guide-ot, és mondd az ügynöknek: *„Watch this PR”*. Ha elbukik egy CI check vagy komment érkezik, magától felébred; merge után lezárja a szálat és kitakarítja a worktree-t!", en: "**PR Watch lifecycle:** Tell the agent to watch the PR. T3 Code keeps it alive during CI, wakes the agent if a check fails or a reviewer comments, and auto-settles + cleans up the worktree on merge!", zh: "**PR Watch 自动看护：** 开启后若 CI 失败或收到评审评论会自动唤醒 Agent 修复，合并后自动归档线程并清理 Worktree！" }
      ],
      exampleTitle: { hu: "Példa: Issue → Teszt → PR Review Guide → PR Watch", en: "Example: Full Issue-to-Merge Loop", zh: "示例：Issue 到自动合入 PR 完整闭环" },
      code: `# 1. Issues fülön válassz ki egy GitHub/Linear hibajegyet -> Start linked worktree thread\n# 2. Implementáció után ellenőrizd a Turn diffet + in-app browser nézetet\n# 3. PR nyitása & automatikus felügyelet:\n"Push this branch, open a PR matching our repo template, generate a PR Review Guide\n for the 14 changed files, and watch the PR until CI passes or a reviewer comments."`,
      pitfall: {
        hu: "A PR Review Guide több lépésben járja be a kódot, ezért ez az EGYETLEN kivétel, amelyhez mindig valódi coding agent (Codex/Claude) kell, nem a gyors Text Generator!",
        en: "PR Review Guides walk code across multiple steps, so they are the ONE exception that always requires Codex or Claude instead of a lightweight Text Generator.",
        zh: "PR Review Guide 需要多步代码分析，因此它是唯一仍需 Codex/Claude 而不是轻量 Text Generator 的功能。"
      }
    },
    {
      id: "m08", no: "08", tag: "Automation",
      title: { hu: "t3.json Szakácskönyv & 4 Automatizálási Réteg", en: "t3.json Cookbook & 4 Automation Layers", zh: "t3.json 实战手册与四层自动化" },
      essence: {
        hu: "Ha minden új worktree-ben kézzel futtatod az `npm ci`-t és a dev-szervert, időt veszítesz. A repóba commitolt **`t3.json`** automatikusan előkészíti a worktree-t (`runOnWorktreeCreate`), megnyitja az előnézetet (`autoOpenPreview`), és leállítja/kitakarítja (`stopOnSettle`, `runOnSettle`), amikor végeztél!",
        en: "Stop manually running `npm ci` and dev servers in every worktree! A checked-in **`t3.json`** prepares new worktrees automatically (`runOnWorktreeCreate`), opens live previews (`autoOpenPreview`), and stops/cleans up (`stopOnSettle`, `runOnSettle`) on settle!",
        zh: "别再在每个 Worktree 里手动跑 `npm ci`！将 **`t3.json`** 提交进仓库即可在建 Worktree 时自动初始化（`runOnWorktreeCreate`）、自动开预览、并在任务结束时自动停服清缓存！"
      },
      points: [
        { hu: "**1. réteg — Project Actions (`t3.json`):** Legfeljebb 50 akció projektenként; minden szkript megkapja a `$T3CODE_PROJECT_ROOT` és `$T3CODE_WORKTREE_PATH` változókat!", en: "**Layer 1 — Project Actions (`t3.json`):** Up to 50 actions per project; scripts receive `$T3CODE_PROJECT_ROOT` and `$T3CODE_WORKTREE_PATH` env vars!", zh: "**第 1 层 — `t3.json` 项目脚本：** 最多 50 个动作，自动注入 `$T3CODE_PROJECT_ROOT` 与 `$T3CODE_WORKTREE_PATH`。" },
        { hu: "**2. réteg — Scheduled Tasks:** Időzített (cron vagy egyszeri) prompt-futtatás (`New thread`, `Ongoing thread`, vagy `Fresh session each run`).", en: "**Layer 2 — Scheduled Tasks:** Cron or one-shot prompts choosing new thread, ongoing thread, or fresh session per run.", zh: "**第 2 层 — 定时任务：** 支持 Cron 或一次性调度，可配置每次新线程或清上下文复用。" },
        { hu: "**3–4. réteg — Webhooks & Durable Workflows (beta):** T3 Connect webhook URL aláírás-ellenőrzéssel (`x-hub-signature-256`) + `<webhook-data>` prompt-injection védelem (`$`, `@`, `/` semlegesítve!) + tartós TypeScript pipeline-ok (`~/.t3/workflows/*.ts`)!", en: "**Layers 3–4 — Webhooks & Durable Workflows (beta):** Signature-verified webhooks with `<webhook-data>` prompt-injection neutralization (`$`, `@`, `/` escaped) + durable TS workflows (`~/.t3/workflows/*.ts`)!", zh: "**第 3–4 层 — Webhook 与持久化工作流：** 带签名校验与 `<webhook-data>` 防提示注入隔离，并支持 `~/.t3/workflows/*.ts` 多阶段编排！" }
      ],
      exampleTitle: { hu: "Példa: Profi párhuzamos worktree `t3.json` (másolható!)", en: "Example: Production Parallel-Worktree `t3.json`", zh: "示例：生产级并行 Worktree `t3.json` 模板" },
      code: `{\n  "\$schema": "https://t3.codes/schema/t3.json",\n  "defaultThreadEnvMode": "worktree",\n  "worktreeSubmodules": "top-level",\n  "scripts": [\n    {\n      "name": "Prepare worktree",\n      "command": "npm ci && cp \\"\$T3CODE_PROJECT_ROOT/.env.local.example\\" .env.local",\n      "icon": "configure",\n      "runOnWorktreeCreate": true,\n      "async": false\n    },\n    {\n      "name": "Dev server (dynamic port)",\n      "command": "npm run dev -- --port 0",\n      "icon": "play",\n      "autoOpenPreview": true,\n      "stopOnSettle": true\n    },\n    {\n      "name": "Clean build cache",\n      "command": "rm -rf .next dist",\n      "icon": "debug",\n      "runOnSettle": true\n    }\n  ]\n}`,
      pitfall: {
        hu: "SOHA ne írj API kulcsot vagy jelszót a `t3.json`-ba, mert Gitbe kerül! Másold át a `.env.local.example`-t vagy használd a `request_secret` / 1Password mechanizmust!",
        en: "NEVER commit secrets into `t3.json`! Copy `.env.local.example` or use `request_secret` / 1Password references.",
        zh: "严禁把任何密钥写进 `t3.json`（它会被提交到 Git）！请改用 `.env.local.example` 或 `request_secret`。"
      }
    },
    {
      id: "m09", no: "09", tag: "Remote",
      title: { hu: "Távoli Elérés (Tailscale vs. T3 Connect), Mobil & Gépváltás", en: "Remote Access (Tailscale vs. T3 Connect), Mobile & Handoff", zh: "远程访问（Tailscale vs. T3 Connect）、移动端与跨机续跑" },
      essence: {
        hu: "A T3 Code szerver futhat a MacBookodon, egy otthoni Mac Minin vagy egy Linux VPS-en — te pedig bárhonnan vezérelheted webes kliensből vagy az iOS/Android mobil appból! A v0.1.14-ben akár egy futó szálat is **átköltöztethetsz egyik gépről a másikra**!",
        en: "Run T3 Code on your MacBook, home Mac Mini, or a Linux VPS, and control it from desktop, web, or iOS/Android mobile! Since v0.1.14, you can even **continue a running thread on another machine**!",
        zh: "T3 Code 可部署在 MacBook、Mac Mini 或 Linux VPS 上，从桌面/网页/手机随时监控；自 v0.1.14 起更支持把线程**从一台机器无缝迁移到另一台机器继续跑**！"
      },
      points: [
        { hu: "**Privát csúcsmegoldás (Flavio setupja): Tailscale Serve (`t3 serve --tailscale-serve`)!** Automatikus HTTPS a saját zárt tailneteden belül, miközben a T3 Connect és a LAN elérés kikapcsolva marad!", en: "**Private gold standard (Flavio's setup): Tailscale Serve (`t3 serve --tailscale-serve`)!** Automatic HTTPS inside your private tailnet with zero third-party relay!", zh: "**最私密方案（Flavio 同款）：Tailscale Serve（`t3 serve --tailscale-serve`）！** 在私有 Tailnet 内自动获得 HTTPS，无需经过中继服务器。" },
        { hu: "**T3 Connect (zero-config relay):** Ha nem használsz Tailscale-t vagy webhook kell, a `t3 up --connect` beállít egy titkosított relay-t kötelező eszköz-jóváhagyással (`t3 auth connect-device approve <code>`).", en: "**T3 Connect (zero-config relay):** Need webhooks or easy pairing? `t3 up --connect` sets up an encrypted relay with explicit device approval (`t3 auth connect-device approve <code>`).", zh: "**T3 Connect（零配置中继）：** 需要 Webhook 或便捷配对时使用 `t3 up --connect`，并开启新设备审批（`t3 auth connect-device approve <code>`）。" },
        { hu: "**Mobil aranyszabály:** Telefonról monitorozz, válaszolj rövid kérdésekre, és állíts le kockázatos parancsokat (iOS Live Activities!) — de a mély diff-review-t mindig hagyd nagy képernyőre!", en: "**Mobile golden rule:** Use your phone to monitor progress, answer clear questions, and block risky approvals (iOS Live Activities!) — save deep diff reviews for a real screen!", zh: "**移动端铁律：** 手机端用来盯进度、回答简单问题和拦截高危命令（支持 iOS 实时活动），深度代码 Diff 评审请留到电脑大屏！" }
      ],
      exampleTitle: { hu: "Példa: Mindig futó Linux/Mac szerver beállítása (Tailscale + OOM védelem)", en: "Example: Always-on Server Setup (Tailscale + OOM protection)", zh: "示例：常驻后台服务 + Tailscale HTTPS + OOM 保护" },
      code: `# 1. Interaktív beállítás + háttérszolgáltatás:\nt3 up --lan\nt3 service install\nt3 service protect   # Linuxon megvédi a T3-at + SSH-t az OOM killertől!\n\n# 2. Privát HTTPS a saját Tailscale hálózatodon:\nt3 serve --tailscale-serve\nt3 pair --tailscale  # Egyszeri párosító QR kód telefonhoz!`,
      pitfall: {
        hu: "Klasszikus hiba: `app.t3.codes` (HTTPS) nem tud sima HTTP/WS LAN IP-hez csatlakozni (mixed content block)! Használj `--tailscale-serve`-öt, T3 Connect-et vagy a natív desktop/mobil appot!",
        en: "Classic gotcha: `app.t3.codes` (HTTPS) cannot connect to plain HTTP/WS LAN IPs due to browser mixed-content blocking! Use `--tailscale-serve`, T3 Connect, or the native desktop/mobile app.",
        zh: "常见坑：浏览器访问 HTTPS 的 `app.t3.codes` 会拦截纯 HTTP/WS 局域网 IP（混合内容限制），请改用 `--tailscale-serve`、T3 Connect 或原生客户端！"
      }
    },
    {
      id: "m10", no: "10", tag: "Mastery",
      title: { hu: "Első Napi Sorrend, Költség- & Biztonsági Kézikönyv", en: "Day-1 Setup Order, Usage Limits & Safety Checklist", zh: "第一天最佳实践、额度监控与安全清单" },
      essence: {
        hu: "A hatékony T3 Code használat nem az összes funkció egyszerre történő bekapcsolása, hanem egy **tiszta, fegyelmezett 5 lépéses rutin**: Text Generator beállítás → 1 read-only teszt → `t3.json` → párhuzamos worktree + `delegate_task` review → `Cmd+U` kvótafigyelés!",
        en: "Mastering T3 Code isn't turning on 40 flags on Day 1 — it's a crisp **5-step habit loop**: offload Text Generator → 1 Supervised read-only test → commit `t3.json` → parallel worktrees + cross-provider review → monitor quotas via `Cmd+U`!",
        zh: "高效驾驭 T3 Code 的秘诀不是第一天把所有开关全打开，而是建立 **5 步清晰习惯**：外包 Text Generator → 1 次只读演练 → 提交 `t3.json` → 并行 Worktree + 跨引擎复核 → 用 `Cmd+U` 盯紧配额！"
      },
      points: [
        { hu: "**`Cmd+U` Usage Dashboard (`C` Cost · `T` Tokens · `L` Limits):** Egy helyen látod az összesített heti/napi kvótáidat és költségeidet minden bekötött szolgáltatónál (akár több fiókkal szolgáltatónként!).", en: "**`Cmd+U` Usage Dashboard (`C` Cost · `T` Tokens · `L` Limits):** Track pooled weekly limits and token spend across every connected provider (including multiple accounts per provider!).", zh: "**`Cmd+U` 用量仪表盘（`C` 费用 · `T` Token · `L` 限额）：** 统一查看所有引擎（含多账号池）的每周配额与开销。" },
        { hu: "**`AGENTS.md` / `CLAUDE.md` szerződés:** A hosszú távú repó-szabályok (tesztparancsok, kódstílus, tilalmak) továbbra is a repó gyökerében lévő `AGENTS.md` / `CLAUDE.md` fájlokban élnek — így minden szolgáltató betartja őket!", en: "**`AGENTS.md` / `CLAUDE.md` contract:** Keep repo-wide conventions, test commands, and guardrails in `AGENTS.md` / `CLAUDE.md` so every provider obeys the same contract!", zh: "**`AGENTS.md` / `CLAUDE.md` 契约：** 将仓库规范、测试命令与禁令写入项目根目录，确保所有引擎遵守同一标准。" },
        { hu: "**SQLite karbantartás & Öngyógyítás:** Ha a helyi DB meghízik, `t3 doctor --dry-run` / `--fix` kitakarítja; ha a T3 nem indul, `npx t3 triage` elindít egy öngyógyító ügynököt!", en: "**Maintenance & Self-Triage:** Reclaim SQLite disk space with `t3 doctor --dry-run` / `--fix`; if T3 won't start, run `npx t3 triage`!", zh: "**维护与自诊断：** 用 `t3 doctor --fix` 回收 SQLite 空间；若 T3 无法启动，直接运行 `npx t3 triage` 启动自修复代理！" }
      ],
      exampleTitle: { hu: "Példa: Profi AGENTS.md + Első napi 5 perces checklist", en: "Example: Minimal Pro AGENTS.md Contract", zh: "示例：高信噪比 AGENTS.md 仓库契约" },
      code: `# AGENTS.md (Commit to repo root — read by Claude, Codex, Antigravity, Cursor)\n## Commands\n- Dev: \`npm run dev -- --port 0\`\n- Test: \`npm test\` (must pass before any commit or PR)\n- Typecheck: \`npm run typecheck\`\n\n## Guardrails\n- Never edit \`.env*\` or print secret values.\n- For multi-file refactors, present a plan before editing.\n- Keep commits atomic and follow Conventional Commits (\`feat:\`, \`fix:\`).`,
      pitfall: {
        hu: "Ha ugyanazon szolgáltatónál eléred a rate limitet, NE dobd ki a szálat! Válts másodlagos fiókra vagy válts másik szolgáltatóra szál közben (`Cmd+Shift+M`) hordozható handoff-fal!",
        en: "Hit a provider rate limit mid-feature? Don't abandon the thread! Switch to a secondary account or hand off mid-thread (`Cmd+Shift+M`) to another provider!",
        zh: "写到一半触发限流？别丢弃线程！直接切换备用账号，或按 `Cmd+Shift+M` 中途无缝交接给另一引擎！"
      }
    }
  ],

  // ===========================================================================
  // 4. FIVE REAL-WORLD POWER PLAYBOOKS
  // ===========================================================================
  playbooks: [
    {
      num: "01", badge: "Multi-Provider",
      title: { hu: "Kockázatos Diff Dupla Független Auditja", en: "Multi-Provider Second Opinion on a Risky Diff", zh: "高风险 Diff 的多引擎交叉复核" },
      when: { hu: "Mielőtt kritikus auth, fizetés, migráció vagy biztonsági kódot commitolnál.", en: "Before committing risky auth, billing, migration, or security changes.", zh: "提交鉴权、支付、数据库迁移等高风险改动之前。" },
      steps: [
        { hu: "Fő implementáció Claude Code-dal vagy Codex-szel egy izolált worktree-ben.", en: "Implement the feature with your primary driver (Claude Code or Codex) in an isolated worktree.", zh: "在独立 Worktree 中用主力引擎（Claude Code 或 Codex）完成开发。" },
        { hu: "Ugyanabban a szálban hívd meg a `delegate_task`-ot 2 független, csak olvasható reviewerrel (pl. **Antigravity Gemini** + második modellcsalád).", en: "In the same thread, call `delegate_task` with 2 independent read-only reviewers on different providers (e.g. **Antigravity Gemini** + Codex/Claude).", zh: "在同一线程内用 `delegate_task` 派发 2 个不同模型家族的只读评审（如 **Antigravity Gemini** + 另一引擎）。" },
        { hu: "Vessétek össze a két jelentést a szülő szálban, javítsd az egyező találatokat, majd commit!", en: "Compare both reports in the parent thread, fix real bugs, then commit cleanly!", zh: "在父线程对比两份报告，修复共识问题后再提交！" }
      ],
      prompt: `Run delegate_task with two independent read-only reviewers on different providers (Antigravity + Codex/Claude) to inspect our uncommitted diff for edge cases, security holes, and missing tests. Summarize disagreements in a table.`
    },
    {
      num: "02", badge: "End-to-End",
      title: { hu: "Issue-tól a Merge-elt PR-ig Kilépés Nélkül", en: "Issue to Merged PR Without Leaving T3 Code", zh: "足不出 T3 Code 完成 Issue 到 Merge 全闭环" },
      when: { hu: "Napi bugfix és feature fejlesztés GitHub / GitLab / Linear jegyekből.", en: "Daily ticket-to-PR shipping from GitHub, GitLab, or Linear issues.", zh: "日常从 GitHub / GitLab / Linear 工单到合入 PR 的全流程。" },
      steps: [
        { hu: "Nyisd meg az **Issues** oldalt, válaszd ki a mentett nézetet, és indíts csatolt **worktree** szálat.", en: "Open **Issues**, pick from your triage view, and launch a linked **worktree** thread.", zh: "打开 **Issues** 页面，从筛选视图一键启动关联的 **Worktree** 线程。" },
        { hu: "Ellenőrizd a **Commits/Changes** diffeket és teszteld a viselkedést a beépített böngészőben vagy emulátoron.", en: "Inspect diffs and verify behavior live in the built-in browser or Device simulator.", zh: "核查 Diff 并在内置浏览器或设备模拟器中实测效果。" },
        { hu: "Push + PR nyitása + **PR Review Guide** + **Watch PR**: CI hibánál magától javít, merge után kitakarítja a worktree-t!", en: "Push, open PR, generate a **PR Review Guide**, and enable **PR Watch** so CI failures auto-wake the agent and merge auto-cleans the worktree!", zh: "推送并开 PR，生成 **PR Review Guide** 并开启 **PR Watch**，CI 挂掉自动修，合入后自动清理！" }
      ],
      prompt: `Implement this linked issue in our isolated worktree, verify it in the preview browser, push the branch, open a PR following repo conventions, generate a PR Review Guide, and watch the PR until merged.`
    },
    {
      num: "03", badge: "Visual Debug",
      title: { hu: "Villámgyors UI Hibajelentés SnapShots-szal", en: "2-Word UI Bug Reports with SnapShots", zh: "用 SnapShots 实现「两句话」闪电修 UI Bug" },
      when: { hu: "Bármilyen CSS elcsúszás, törött dialógus vagy reszponzív hiba bármelyik ablakodban.", en: "Any layout overlap, broken dialog, or responsive glitch in any desktop/browser window.", zh: "桌面端或浏览器中任何布局错位、弹窗异常或响应式故障。" },
      steps: [
        { hu: "Kapcsold be: `Settings → SnapShots` + **Include app text** (hozzáteszi az akadálymentességi fát!).", en: "Enable `Settings → SnapShots` with **Include app text** turned on.", zh: "开启 `Settings → SnapShots` 并勾选 **Include app text**（附带界面无障碍文本树）。" },
        { hu: "Ha hibát látsz, nyomd meg egyszerre a **két Shift billentyűt** (alapértelmezett shortcut).", en: "Whenever a UI bug appears, tap **both Shift keys together**.", zh: "发现界面 bug 时同时按下**左右 Shift 键**。" },
        { hu: "Rajzolj egy piros nyilat a csatolt képre (v0.1.14), írj 2 szót („fix this overlap”), és nyomj Entert!", en: "Draw an arrow directly on the attached image (v0.1.14), type 2 words ('fix this overlap'), and hit Enter!", zh: "在截图上画个箭头（v0.1.14），输入两三个词（如“修复重叠”）回车即可！" }
      ],
      prompt: `[SnapShot attached with accessibility tree + red arrow]\nFix this header overlap at 768px viewport width and verify in the built-in browser.`
    },
    {
      num: "04", badge: "Cost Saver",
      title: { hu: "Ne Égess Ügynök-Köröket Címekre és Commitokra!", en: "Stop Burning Agent Turns on Titles & Commits", zh: "停止把昂贵代理额度烧在标题与 Commit 上" },
      when: { hu: "Azonnal az 1. napon állítsd be — 100%-ban megtérül minden egyes szálnál!", en: "Configure this on Day 1 — pays off on every single thread forever!", zh: "第一天必配项，此后每个线程都能立省速度与额度！" },
      steps: [
        { hu: "`Settings → Providers → Text generators → Add generator` → add meg a lokális **Ollama** (`http://localhost:11434/v1`) vagy **LM Studio** (`http://localhost:1234/v1`) vagy egy gyors olcsó API kulcsot.", en: "Go to `Settings → Providers → Text generators → Add generator` and attach local **Ollama** (`http://localhost:11434/v1`), **LM Studio**, or a fast cheap API key.", zh: "进入 `Settings → Providers → Text generators → Add generator`，接入本地 **Ollama**（`http://localhost:11434/v1`）、LM Studio 或廉价快速 API。" },
        { hu: "Rendeld hozzá: `Threads → Text generation model`, `Source control & issues` (commit/PR), és `Voice` (diktálás tisztítása).", en: "Assign it to thread titles, branch names, commit messages, PR descriptions, and voice transcript cleanup.", zh: "将其分配给线程标题、分支名、Commit 信息、PR 描述及语音转写整理。" },
        { hu: "Eredmény: 1 másodperc alatt nevet kap minden szál anélkül, hogy elindítana egy teljes Claude/Codex kört!", en: "Result: instant 1-second thread titles & commit messages with zero coding-agent turns wasted!", zh: "效果：每个线程 1 秒自动命名，完全不消耗 Codex/Claude 主代理轮次！" }
      ],
      prompt: `# Settings -> Providers -> Text generators -> Custom (OpenAI-compatible)\nBase URL: http://localhost:11434/v1   (Ollama)  or  http://localhost:1234/v1 (LM Studio)\n# Plus server preference:\nsourceControlWritingStyle: "repo_conventions"`
    },
    {
      num: "05", badge: "Mobile + VPS",
      title: { hu: "Távoli Linux Szerver + Laptop Tunnel + Mobil Jóváhagyás", en: "Remote Linux Server + Laptop Browser Tunnel + Phone Approvals", zh: "远程 Linux 服务器 + 笔记本隧道 + 手机随时审批" },
      when: { hu: "Ha nehéz buildjeid vannak, vagy út közben is felügyelnéd a futó ügynököket.", en: "When you have heavy builds or want agents working while your laptop lid is closed.", zh: "重型编译任务或希望合上笔记本时 Agent 仍在云端持续干活。" },
      steps: [
        { hu: "Linux szerveren futtasd: `t3 up` + `t3 service protect` (védi az OOM killertől!) és kösd össze Tailscale Serve-vel vagy T3 Connect-tel.", en: "On an always-on Linux box, run `t3 up` + `t3 service protect` and link via Tailscale Serve or T3 Connect (with Require device approval).", zh: "在常开 Linux 主机上运行 `t3 up` + `t3 service protect`，通过 Tailscale Serve 或 T3 Connect 配对。" },
        { hu: "Laptopról `Cmd+kattintással` port-forwardold a távoli dev-szervert a helyi böngésződbe!", en: "From your laptop, open remote dev servers in the in-app browser or `Cmd-click` to port-forward to local `localhost`.", zh: "在笔记本内置浏览器直接预览远程开发服，或 `Cmd+点击` 端口转发到本地 `localhost`。" },
        { hu: "Útközben telefonról (iOS Live Activities) kövesd a haladást és engedélyezz/tilts — a mély diffet hagyd a laptopra!", en: "Monitor progress & tap Approve/Decline from mobile Live Activities on the go — save deep diff review for desktop!", zh: "出门用手机实时活动查看进度与审批，深度代码评审回到大屏再做！" }
      ],
      prompt: `t3 up --connect\nt3 service install && t3 service protect\nt3 auth connect-device list`
    }
  ],

  // ===========================================================================
  // 5. INTERACTIVE DECISION SIMULATOR SCENARIOS
  // ===========================================================================
  decisions: [
    {
      id: "d1",
      situation: { hu: "A 4. körben félreértette az ügynök a feladatot, és szétírta a kódot egy worktree-ben.", en: "The agent misunderstood on Turn 4 and broke code in an isolated worktree.", zh: "第 4 轮 Agent 理解错了需求，在独立 Worktree 里把代码改坏了。" },
      action: { hu: "Edit from here → Revert files too", en: "Edit from here → Revert files too", zh: "Edit from here → Revert files too" },
      why: { hu: "NE küldj 3 újabb javító üzenetet (a rossz próbálkozások a kontextusban maradva égetik a tokent és összezavarják a modellt)! Lépj vissza az utolsó jó üzenet rejtett Git checkpointjára, és fogalmazd át ott!", en: "Don't fight drifted context with more correction prompts! Roll back both files and chat to the hidden Git checkpoint of the last good turn and re-prompt cleanly.", zh: "别用更多纠偏提示词硬刚（失败记录会留在上下文持续干扰模型）！直接回滚文件和对话到上一个正确轮次的隐藏 Git 检查点再重写指令。" },
      cmd: `Scroll to Turn 3 -> Edit from here -> Revert files too`
    },
    {
      id: "d2",
      situation: { hu: "A lemezen lévő kód már majdnem tökéletes, de a chat túl hosszú és lassú/drága lett.", en: "The files on disk are great, but the chat history is huge and noisy.", zh: "磁盘上的代码已经很好了，但聊天记录太长太杂。" },
      action: { hu: "/clear (vagy Edit from here → Revert and keep changes)", en: "/clear (or Edit from here → Revert and keep changes)", zh: "/clear（或 Revert and keep changes）" },
      why: { hu: "A `/clear` érintetlenül hagyja a fájlokat és láthatóan tartja a korábbi turn diffeket, miközben friss, tiszta kontextussal indít új provider sessiont!", en: "`/clear` preserves all files on disk and keeps earlier diffs visible while starting a crisp zero-bloat provider session.", zh: "`/clear` 保留磁盘所有改动与历史 Diff 视图，同时为底层引擎开启全新轻量上下文。" },
      cmd: `/clear   (alternatíva tömörítésre: /compact)`
    },
    {
      id: "d3",
      situation: { hu: "Két különböző architektúra-megoldást szeretnél összehasonlítani ugyanabból a pontból.", en: "You want to A/B test two different implementation approaches from the same checkpoint.", zh: "想从同一节点出发，对比测试两种不同的实现架构。" },
      action: { hu: "Fork from checkpoint (akár másik szolgáltatóval!)", en: "Fork from checkpoint (optionally on a different provider!)", zh: "从检查点 Fork（可选用不同引擎！）" },
      why: { hu: "A Fork lemásolja az előzményt egy új szálba, így anélkül próbálhatsz ki B-tervet (vagy másik modellt), hogy tönkretennéd az A-tervet!", en: "Forking branches the conversation at an earlier turn so Plan A stays untouched while Plan B runs side-by-side.", zh: "Fork 会保留原方案完整不动，同时在并行新线程中尝试 B 方案甚至换用另一模型。" },
      cmd: `Turn menu -> Fork thread -> (optional) Cmd+Shift+M to switch provider`
    },
    {
      id: "d4",
      situation: { hu: "Két párhuzamos worktree szál egymásnak ütközik a `localhost:3000` porton!", en: "Two parallel worktree threads collide on `localhost:3000`!", zh: "两个并行 Worktree 线程同时抢占 `localhost:3000` 端口！" },
      action: { hu: "Használj `--port 0`-t + `stopOnSettle: true`-t a `t3.json`-ban", en: "Use `--port 0` + `stopOnSettle: true` in `t3.json`", zh: "在 `t3.json` 中使用 `--port 0` 与 `stopOnSettle: true`" },
      why: { hu: "A Git worktree csak fájlokat és brancheket izolál, hálózati portokat nem! Dinamikus porttal és `stopOnSettle`-lel soha többé nem marad beragadt dev-szerver.", en: "Worktrees isolate files/branches, not TCP ports! Dynamic ports (`--port 0`) + `stopOnSettle: true` automatically clean up child dev servers.", zh: "Worktree 不隔离端口！动态端口配合 `stopOnSettle: true` 可彻底杜绝端口占用与僵尸进程。" },
      cmd: `"command": "npm run dev -- --port 0", "stopOnSettle": true`
    },
    {
      id: "d5",
      situation: { hu: "Közös fő checkoutban indítottál egy kis fixet, de 15 fájlos nagy refaktor lett belőle.", en: "A tiny edit started in Current Checkout turned into a 15-file refactor.", zh: "在主检出目录开始的小修，突然演变成 15 个文件的大重构。" },
      action: { hu: "Worktree Handoff (`t3_worktree_handoff`)", en: "Worktree Handoff (`t3_worktree_handoff`)", zh: "工作区热迁移（`t3_worktree_handoff`）" },
      why: { hu: "Nem kell kézzel `git stash`-elni és újrakezdeni: kérd meg az ügynököt, hogy mozgassa át a szálat egy új worktree-be — a T3 Code létrehozza az ágat, lefuttatja a setup szkriptet, és onnan folytatja!", en: "No manual `git stash` needed! Ask the agent to move the thread into a fresh worktree (`t3_worktree_handoff`); T3 creates the branch, runs setup, and continues seamlessly.", zh: "无需手动 `git stash`！直接让 Agent 执行 `t3_worktree_handoff`，自动建分支、跑初始化脚本并无缝续跑。" },
      cmd: `"Move this thread into a new isolated worktree using t3_worktree_handoff."`
    },
    {
      id: "d6",
      situation: { hu: "Elérted a Claude vagy Codex rate limitjét egy fontos feladat közepén.", en: "You hit a Claude or Codex rate limit right in the middle of a feature.", zh: "功能写到一半撞上了 Claude 或 Codex 的速率限制。" },
      action: { hu: "Szolgáltató-váltás szál közben (`Cmd+Shift+M`) → Portable Handoff", en: "Switch provider mid-thread (`Cmd+Shift+M`) → Portable Handoff", zh: "按 `Cmd+Shift+M` 中途换引擎 → 便携式上下文交接" },
      why: { hu: "A T3 Code automatikusan összecsomagolja az eredeti célt, a friss köröket és a kulcs parancseredményeket (`16k` token keretben), így a másik modell ott veszi fel a fonalat, ahol az előző megállt!", en: "T3 Code builds a budgeted handoff summary (default 16k tokens) prioritizing your original goal, recent turns, and key outputs so the new model continues without missing a beat!", zh: "T3 Code 自动打包核心目标、近期轮次与关键命令输出（默认 16k Token 上限），让新引擎瞬间接手！" },
      cmd: `Cmd+Shift+M -> pick backup provider or secondary account`
    },
    {
      id: "d7",
      situation: { hu: "El akarsz kérdezni egy gyors fogalmat/parancsot munka közben anélkül, hogy megzavarnád a fő feladatot.", en: "You want to ask a quick side question without polluting your main task's context.", zh: "中途想顺便问个小概念，但不想污染主任务上下文。" },
      action: { hu: "`/side` vagy `/btw` oldalchat", en: "`/side` or `/btw` side chat", zh: "`/side` 或 `/btw` 侧边对话" },
      why: { hu: "Az oldalchat látja a szál környezetét, gyorsan válaszol, de NEM szemeteli tele a fő beszélgetés token-előzményét!", en: "Side chat answers quickly with awareness of the thread without cluttering the main conversation history.", zh: "侧边问答可感知当前语境快速作答，但不会塞进主会话历史占用 Token！" },
      cmd: `/btw Does Prisma v6 require explicit datasource url in schema.prisma?`
    },
    {
      id: "d8",
      situation: { hu: "A böngészőben `app.t3.codes` nem hajlandó csatlakozni a saját LAN / Tailscale IP-dhez.", en: "`app.t3.codes` refuses to connect to your LAN or raw Tailscale IP.", zh: "浏览器打开 `app.t3.codes` 拒绝连接你的局域网或裸 Tailscale IP。" },
      action: { hu: "`t3 serve --tailscale-serve` (HTTPS) vagy natív desktop/mobil app", en: "`t3 serve --tailscale-serve` (HTTPS) or native desktop/mobile app", zh: "改用 `t3 serve --tailscale-serve`（HTTPS）或原生客户端" },
      why: { hu: "A böngészők biztonsági okból blokkolják a sima HTTP/WS hívásokat egy HTTPS oldalról (mixed content). A `--tailscale-serve` automatikus HTTPS tanúsítványt ad!", en: "Browsers block insecure HTTP/WS from HTTPS pages (mixed content). `--tailscale-serve` wraps your server in valid private HTTPS automatically.", zh: "浏览器会拦截 HTTPS 页面发起的纯 HTTP/WS 连接（混合内容限制），`--tailscale-serve` 会自动提供私有 HTTPS。" },
      cmd: `t3 serve --tailscale-serve`
    }
  ],

  // ===========================================================================
  // 6. QUICK-REFERENCE CHEAT SHEETS
  // ===========================================================================
  shortcuts: [
    { key: "mod+K",             hu: "Command Palette / kereszt-környezeti keresés", en: "Command palette / cross-environment search", zh: "命令面板 / 跨环境搜索" },
    { key: "mod+Alt+N",         hu: "Gyors kísérleti szál projekt nélkül", en: "Start scratch thread without a project", zh: "无项目启动临时实验线程" },
    { key: "mod+1 … mod+9",     hu: "Ugrás az 1–9. szálra / modellválasztóra", en: "Jump to threads 1–9 or models in picker", zh: "快速跳转线程 1–9 或模型" },
    { key: "mod+Enter",         hu: "Háttérben küldés + új szál / futás közben Queue↔Steer váltás", en: "Background dispatch + new thread / flip Queue↔Steer while running", zh: "后台派发开新线程 / 运行中切换 Queue↔Steer" },
    { key: "mod+Shift+Enter",   hu: "Legrégebbi sorban álló üzenet előléptetése Steer-ré", en: "Promote oldest queued message to immediate steer", zh: "将最早排队消息立刻提升为 Steer" },
    { key: "Option+Up",         hu: "Legutóbb sorba állított üzenet szerkesztése", en: "Edit most recently queued message", zh: "编辑最近一条排队消息" },
    { key: "mod+S",             hu: "Piszkozat + csatolmányok elmentése / visszahozása (Stash)", en: "Stash or restore composer draft + attachments", zh: "暂存或恢复草稿与附件" },
    { key: "mod+Shift+M/E/A",   hu: "Modell (M) / Effort (E) / Jogosultság (A) gyorsváltó", en: "Quick switch Model (M) / Effort (E) / Permissions (A)", zh: "快切模型 (M) / 推理强度 (E) / 权限 (A)" },
    { key: "mod+Shift+X/G/H",   hu: "Workspace (X) / Branch (G) / Host (H) gyorsváltó", en: "Quick switch Workspace (X) / Branch (G) / Host (H)", zh: "快切工作区 (X) / 分支 (G) / 主机 (H)" },
    { key: "mod+Shift+L",       hu: "Előző worktree közvetlen újrahasznosítása", en: "Reuse previous worktree directly", zh: "直接复用上一个 Worktree" },
    { key: "mod+Shift+D",       hu: "Hangdiktálás indítása / leállítása (Esc eldobja)", en: "Start / finish voice dictation (Esc discards)", zh: "开始/结束语音听写（Esc 取消）" },
    { key: "Shift + Shift",     hu: "Globális SnapShot (ablakkép + akadálymentességi szövegfa)", en: "Global SnapShot (window screenshot + accessibility tree)", zh: "全局 SnapShot（窗口截图 + 无障碍文本树）" },
    { key: "mod+U",             hu: "Usage Dashboard (C: Költség, T: Tokenek, L: Limitek)", en: "Usage Dashboard (C Cost, T Tokens, L Limits)", zh: "用量仪表盘（C 费用 / T Token / L 限额）" },
    { key: "mod+Shift+C / K",   hu: "PR URL másolása (C) / #PR szám másolása (K)", en: "Copy PR URL or thread chip (C) / copy #PR number (K)", zh: "复制 PR 链接 (C) / 复制 #PR 编号 (K)" },
    { key: "mod+Z",             hu: "Oldalsáv művelet visszavonása 5 mp-en belül (settle/archive)", en: "Undo sidebar action within 5s (settle, snooze, archive)", zh: "5 秒内撤销侧边栏归档/清理操作" },
    { key: "/ · $ · @ · #",     hu: "Parancsok (/) · Skillek ($) · Szál/modell (@) · PR (#)", en: "Commands (/) · Skills ($) · Thread/Model (@) · PR (#)", zh: "命令 (/) · 技能 ($) · 线程/模型 (@) · PR (#)" }
  ],

  cliCommands: [
    { cmd: "t3",                                 hu: "Lokális szerver indítása + webes UI megnyitása", en: "Start local server and open web UI", zh: "启动本地服务并打开网页端" },
    { cmd: "t3 app [path]",                      hu: "Mappa megnyitása a futó desktop appban", en: "Open folder in running desktop app", zh: "在桌面端中打开指定目录" },
    { cmd: "t3 serve --tailscale-serve",         hu: "Headless szerver privát Tailscale HTTPS-szel", en: "Headless server with private Tailscale HTTPS", zh: "以私有 Tailscale HTTPS 启动无头服务" },
    { cmd: "t3 up --connect",                    hu: "Interaktív távoli elérés + háttérszolgáltatás", en: "Interactive remote + background service setup", zh: "交互式配置远程连接与后台服务" },
    { cmd: "t3 service install && t3 service protect", hu: "Háttérszolgáltatás telepítése + Linux OOM védelem", en: "Install background service + Linux OOM killer protection", zh: "安装后台服务 + Linux 防 OOM 查杀保护" },
    { cmd: "t3 pair --tailscale",                hu: "Egyszeri párosító link & QR kód mobilhoz", en: "Print one-time pairing link & QR code", zh: "生成移动端一次性配对链接与二维码" },
    { cmd: "t3 project add ~/app --track ~/lib", hu: "Projekt felvétele külső csatolt repóval", en: "Add project with extra tracked repo folder", zh: "添加项目并挂载外部关联仓库" },
    { cmd: "t3 thread start / send --wait",      hu: "Szálak szkriptelése közvetlenül shellből", en: "Script threads directly from host shell", zh: "在 Shell 脚本中自动化调度线程" },
    { cmd: "t3 doctor --dry-run / --fix",        hu: "SQLite adatbázis helyfelszabadítás offline", en: "Reclaim SQLite disk space offline", zh: "离线压缩回收 SQLite 磁盘空间" },
    { cmd: "npx t3 triage",                      hu: "Öngyógyító diagnosztikai ügynök, ha a T3 nem indul", en: "Launch self-triage agent when T3 won't start", zh: "无法启动时运行自诊断修复代理" }
  ],

  // ===========================================================================
  // 7. 10 HANDS-ON DRILLS (Trackable Practice)
  // ===========================================================================
  drills: [
    { id: "dr1", hu: "Állíts be egy olcsó/lokális Text Generatort (Ollama vagy API) a szálcímekhez és commit-üzenetekhez!", en: "Configure a fast/local Text Generator (Ollama/LM Studio/API) for titles & commit messages.", zh: "配置本地 Ollama / LM Studio 或廉价 API 作为 Text Generator 处理标题与 Commit。" },
    { id: "dr2", hu: "Futtasd le az első read-only felderítő promptodat Supervised módban egy valódi repón!", en: "Run your first read-only architecture prompt in Supervised mode on a real repo.", zh: "在真实仓库上用 Supervised 模式跑通第一次只读架构探索提示词。" },
    { id: "dr3", hu: "Commitolj egy működő `t3.json`-t `runOnWorktreeCreate` és `stopOnSettle` mezőkkel!", en: "Create a `t3.json` with `runOnWorktreeCreate`, `--port 0`, and `stopOnSettle: true`.", zh: "编写并提交含 `runOnWorktreeCreate`、`--port 0` 和 `stopOnSettle: true` 的 `t3.json`。" },
    { id: "dr4", hu: "Indíts el 2 párhuzamos worktree szálat egyszerre két különböző szolgáltatóval (pl. Claude + Antigravity)!", en: "Launch 2 parallel isolated worktree threads side-by-side on 2 different providers.", zh: "同时开启 2 个独立 Worktree 线程，分别使用两个不同引擎并行开发。" },
    { id: "dr5", hu: "Miközben fut egy kör, állíts sorba egy Queue üzenetet, majd kérdezz `/side`-ban kontextus-szennyezés nélkül!", en: "While a turn runs, queue a follow-up prompt AND ask a quick question via `/side`.", zh: "在某轮运行期间排队一条后续指令，并用 `/side` 提出一个旁支问题。" },
    { id: "dr6", hu: "Szimulálj egy elcsúszott kört egy teszt worktree-ben, és tekerd vissza 1 kattintással: `Edit from here → Revert files too`!", en: "Trigger a throwaway edit in a worktree and cleanly time-travel back via `Edit from here → Revert files too`.", zh: "在测试 Worktree 故意改错一轮，然后用 `Edit from here → Revert files too` 一键回滚。" },
    { id: "dr7", hu: "Hívj meg `delegate_task`-kal egy független read-only diff-review-t egy második modellcsaládtól!", en: "Invoke `delegate_task` to run a read-only diff review from a second model family.", zh: "使用 `delegate_task` 让第二模型家族对未提交 Diff 做只读代码复核。" },
    { id: "dr8", hu: "Próbáld ki a beépített böngésző előnézetet és a dupla Shift SnapShot hibajelentést kép-nyíllal!", en: "Test the built-in preview browser AND send a double-Shift SnapShot with an annotated arrow.", zh: "试用内置预览浏览器，并双按 Shift 发送带红色箭头批注的 SnapShot。" },
    { id: "dr9", hu: "Nyiss egy PR-t, generálj PR Review Guide-ot, és kapcsold be a `Watch PR` felügyeletet!", en: "Open a PR from T3 Code, generate a PR Review Guide, and activate PR Watch.", zh: "从 T3 Code 开启 PR，生成 PR Review Guide 并开启 PR Watch。" },
    { id: "dr10", hu: "Párosítsd a telefonodat Tailscale Serve-vel vagy T3 Connect-tel, és nézd meg a `Cmd+U` Usage Dashboardot!", en: "Pair your phone via Tailscale Serve or T3 Connect and audit your quotas in `Cmd+U`.", zh: "通过 Tailscale Serve 或 T3 Connect 配对手机，并在 `Cmd+U` 检查各引擎额度。" }
  ],

  // ===========================================================================
  // 8. 15 MASTERY QUIZ QUESTIONS (HU / EN / ZH)
  // ===========================================================================
  quiz: [
    {
      q: { hu: "A T3 Code 6-rétegű mentális modelljében hol fut valójában az ügynök, a Git és a terminál?", en: "In T3 Code's 6-layer mental model, where do agents, Git, and terminals actually execute?", zh: "在 T3 Code 的六层心智模型中，Agent、Git 与终端实际运行在哪里？" },
      opts: [
        { hu: "A T3 felhős szerverein.", en: "On T3's hosted cloud servers.", zh: "在 T3 官方云端沙盒上。" },
        { hu: "Az Environment (a te lokális vagy saját távoli gépeden futó T3 Code szerver) rétegben — a kliens csak nézet!", en: "Inside the Environment (your local or remote T3 Code server) — clients are pure views!", zh: "在 Environment（运行在你本机或自有服务器的 T3 Code 服务端），客户端仅作展示！" },
        { hu: "A böngésző Service Workerében.", en: "Inside the browser Service Worker.", zh: "在浏览器 Service Worker 中。" }
      ],
      ans: 1,
      exp: { hu: "Ha bezárod az appot, a szál tovább fut a szerveren; viszont ha elalszik a laptop, a lokális Environment megáll.", en: "Closing the UI never stops threads on the server; sleeping the server machine does.", zh: "关闭界面不会中断任务，但宿主机休眠会暂停本地 Environment。" }
    },
    {
      q: { hu: "Mit NEM izolál automatikusan egy új Git worktree?", en: "What does an isolated Git worktree NOT isolate automatically?", zh: "独立的 Git Worktree 无法自动隔离以下哪一项？" },
      opts: [
        { hu: "A forrásfájlokat és a Git branch-et.", en: "Source files and Git branches.", zh: "源码文件和 Git 分支。" },
        { hu: "A `localhost:3000` TCP portot, a lokális Postgres adatbázist és a Docker konténerneveket.", en: "TCP port 3000, a local Postgres database, and Docker container names.", zh: "3000 端口、本地 Postgres 数据库及 Docker 容器名称。" },
        { hu: "A per-turn diffeket.", en: "Per-turn diffs.", zh: "每轮的 Diff 视图。" }
      ],
      ans: 1,
      exp: { hu: "Ezért kell dinamikus port (`--port 0`) és `stopOnSettle: true` a `t3.json`-ban párhuzamos worktree-knél!", en: "That's why parallel worktree setups should use `--port 0` and `stopOnSettle: true` in `t3.json`.", zh: "因此并行 Worktree 必须配合 `--port 0` 和 `stopOnSettle: true` 防止端口撞车！" }
    },
    {
      q: { hu: "Miért érdemes Text Generatort (pl. Ollama / gyors API) beállítani a T3 Code-ban?", en: "Why should you configure a Text Generator (e.g. Ollama or cheap API) on Day 1?", zh: "为什么第一天就应该配置 Text Generator（如本地 Ollama 或低价 API）？" },
      opts: [
        { hu: "Mert nélküle a T3 Code a drága/lassú coding agent (Claude/Codex) köreit égeti el szálcímekre és commit-üzenetekre!", en: "Because otherwise T3 Code burns slow/expensive coding-agent turns on thread titles, branch names, and commit messages!", zh: "因为默认情况下会消耗昂贵且慢的编码主代理额度去生成标题和 Commit 信息！" },
        { hu: "Mert a PR Review Guide csak Text Generatorral működik.", en: "Because PR Review Guides only work with Text Generators.", zh: "因为 PR Review Guide 只能用 Text Generator。" },
        { hu: "Mert enélkül nem működik a Git push.", en: "Because Git push fails without it.", zh: "因为没有它无法执行 Git Push。" }
      ],
      ans: 0,
      exp: { hu: "Minden kis szöveges feladat 1 mp alatt lefut, csak a több-lépéses PR Review Guide igényel továbbra is Codex/Claude ügynököt.", en: "Titles, commits, and voice cleanup become instant and cheap; only PR Review Guides still require Codex/Claude.", zh: "标题与 Commit 瞬间完成且省钱，唯独多步代码分析的 PR Review Guide 仍需 Codex/Claude。" }
    },
    {
      q: { hu: "Mire való a `/side` (vagy `/btw`) parancs a composerben?", en: "What is the `/side` (or `/btw`) composer command for?", zh: "输入框中的 `/side`（或 `/btw`）命令有什么作用？" },
      opts: [
        { hu: "Kettéosztja a képernyőt.", en: "Splits the screen vertically.", zh: "垂直分屏显示界面。" },
        { hu: "Gyors mellékkérdést tehetsz fel a szál kontextusának ismeretében anélkül, hogy bepiszkítanád a fő szál előzményét.", en: "Ask a quick side question aware of the thread without polluting the main conversation context.", zh: "在不污染主会话上下文的前提下，基于当前语境快速提出旁支问题。" },
        { hu: "Lezárja és törli a worktree-t.", en: "Settles and deletes the worktree.", zh: "结束并删除当前 Worktree。" }
      ],
      ans: 1,
      exp: { hu: "Tisztán tartja a fő ügynök kontextusát, így kevesebb token fogy és nem terelődik el a figyelem.", en: "Keeps your main agent focused and token-lean.", zh: "既能随时解惑，又能让主代理上下文保持干净聚焦。" }
    },
    {
      q: { hu: "A 4. körben rossz irányba ment a kód egy izolált worktree-ben. Mi a legtisztább lépés?", en: "Your isolated worktree thread drifted badly on Turn 4. What is the cleanest recovery?", zh: "独立 Worktree 中的线程在第 4 轮写偏了代码，最干净的挽救方式是？" },
      opts: [
        { hu: "Küldj 4 mérges javító üzenetet egymás után.", en: "Send 4 angry correction messages in a row.", zh: "连发 4 条纠偏消息继续硬刚。" },
        { hu: "Görgess az utolsó jó üzenethez → `Edit from here` → `Revert files too`.", en: "Scroll to the last good turn → `Edit from here` → `Revert files too`.", zh: "滚到上一条正确消息 → `Edit from here` → `Revert files too`。" },
        { hu: "Töröld a teljes projektet a lemezről.", en: "Delete the whole project directory.", zh: "删除整个项目目录重来。" }
      ],
      ans: 1,
      exp: { hu: "Visszaállítja a rejtett Git checkpointot (`refs/t3/checkpoints/`) és kidobja a rossz próbálkozásokat a kontextusból.", en: "Restores the hidden Git checkpoint and purges broken attempts from context.", zh: "直接还原隐藏 Git 检查点并清除污染上下文的失败轮次。" }
    },
    {
      q: { hu: "Mi a különbség a `/clear` és a `Revert files too` között?", en: "What is the difference between `/clear` and `Revert files too`?", zh: "`/clear` 与 `Revert files too` 的核心区别是什么？" },
      opts: [
        { hu: "A `/clear` MEGTARTJA a fájlokat a lemezen és csak friss chat-sessiont indít; a `Revert files too` a fájlokat is visszaállítja.", en: "`/clear` KEEPS your files on disk and starts a fresh provider session; `Revert files too` rewinds files as well.", zh: "`/clear` 保留磁盘代码仅重置会话上下文；`Revert files too` 连同代码文件一起回滚。" },
        { hu: "Mindkettő törli az összes fájlt.", en: "Both delete all files.", zh: "两者都会删除所有改动。" },
        { hu: "A `/clear` commitolja a fájlokat GitHubra.", en: "`/clear` commits and pushes to GitHub.", zh: "`/clear` 会自动推送到 GitHub。" }
      ],
      ans: 0,
      exp: { hu: "Ha a kód jó, csak hosszú a chat, `/clear` a tökéletes megoldás!", en: "Use `/clear` whenever the code on disk is good and you just want a fresh context window.", zh: "代码满意只需清空对话负担时，`/clear` 最合适！" }
    },
    {
      q: { hu: "Mit csinál a `delegate_task` több engedélyezett szolgáltató esetén?", en: "What does `delegate_task` enable when multiple providers are active?", zh: "开启多个引擎时，`delegate_task` 能做什么？" },
      opts: [
        { hu: "Átadja a számlafizetést egy másik csapattagnak.", en: "Transfers billing to a teammate.", zh: "把账单转给队友支付。" },
        { hu: "A fő szál al-feladatokat indíthat más szolgáltatókon (pl. Antigravity Gemini + Codex) független kód-review-hoz vagy párhuzamos kutatáshoz.", en: "Spins up child tasks on other providers (e.g., Antigravity Gemini + Codex) for independent diff reviews or parallel research.", zh: "从主线程并行派发子任务给其他引擎（如 Antigravity Gemini + Codex）做交叉评审或调研。" },
        { hu: "Letiltja az összes MCP szervert.", en: "Disables all MCP servers.", zh: "禁用全部 MCP 服务。" }
      ],
      ans: 1,
      exp: { hu: "Két eltérő modellcsalád vakfoltjai ritkán esnek egybe — a kereszt-szolgáltatói review az egyik legerősebb T3 Code playbook!", en: "Different model families catch different edge cases — cross-provider diff review is a top T3 playbook.", zh: "不同模型家族盲区不同，跨引擎复核是最强实战玩法之一！" }
    },
    {
      q: { hu: "Hogyan működik a központi MCP Gateway a v0.1.14-ben?", en: "How does the central MCP Gateway work in v0.1.14?", zh: "v0.1.14 的集中式 MCP 网关是如何工作的？" },
      opts: [
        { hu: "A T3 Code maga végzi az OAuth belépést és `/mcp/up/<name>` helyi címen osztja meg a szervert minden támogatott ügynökkel — nem kell 5 helyre bemásolnod!", en: "T3 Code signs into OAuth HTTP MCP servers once and serves them to every supported agent via local `/mcp/up/<name>`!", zh: "由 T3 Code 统一完成 OAuth 登录，并通过本地 `/mcp/up/<name>` 共享给所有受支持的代理，无需重复配置！" },
        { hu: "Minden ügynöknek kézzel kell bemásolni a nyers API kulcsot.", en: "You must paste raw API keys into every agent separately.", zh: "仍需手动向每个代理粘贴明文密钥。" },
        { hu: "Csak Windows alatt működik.", en: "Windows only.", zh: "仅支持 Windows。" }
      ],
      ans: 0,
      exp: { hu: "Emellett a `${ENV_VAR}` szintaxissal a kulcsok a login shellből töltődnek be, nem kerülnek bele nyersen a `settings.json`-ba.", en: "Plus `${ENV_VAR}` references pull secrets from your login shell so keys never sit in `settings.json`.", zh: "同时支持 `${ENV_VAR}` 从登录 Shell 注入密钥，避免明文落盘。" }
    },
    {
      q: { hu: "Mi történik, ha dupla Shift-tel (SnapShots + Include app text) készítesz hibajelentést?", en: "What does tapping both Shift keys (SnapShots with Include app text) attach to your composer?", zh: "同时按左右 Shift（开启 SnapShots + Include app text）会向输入框附加什么？" },
      opts: [
        { hu: "Csak a képernyő felbontását szövegként.", en: "Only the screen resolution as text.", zh: "仅屏幕分辨率文本。" },
        { hu: "Az ablak képernyőképét ÉS az alkalmazás akadálymentességi szövegfáját (accessibility tree) egyszerre — amire rá is rajzolhatsz!", en: "Both the window screenshot AND its accessibility text tree — and you can annotate arrows right on the image!", zh: "同时附带窗口截图与应用的无障碍界面文本树，且支持在图上直接画箭头批注！" },
        { hu: "A teljes Git előzményt.", en: "Your entire Git history.", zh: "完整 Git 提交历史。" }
      ],
      ans: 1,
      exp: { hu: "Az ügynök így pontosan látja a komponens-szövegeket és hierarchiát is, nem csak pixeleket!", en: "Giving the agent both pixels and accessibility hierarchy makes UI fixes dramatically faster.", zh: "让 Agent 同时看到像素与组件层级文本，修 UI 效率倍增！" }
    },
    {
      q: { hu: "Mit garantál a `runOnWorktreeCreate: true` és `async: false` páros a `t3.json`-ban?", en: "What does `runOnWorktreeCreate: true` with `async: false` do in `t3.json`?", zh: "在 `t3.json` 中同时设置 `runOnWorktreeCreate: true` 和 `async: false` 有何作用？" },
      opts: [
        { hu: "Az ügynök megvárja, amíg a worktree előkészítése (pl. `npm ci`, `.env` másolás) sikeresen befejeződik, mielőtt futtatni kezdene!", en: "Makes the agent wait until worktree setup (e.g. `npm ci`, `.env` copy) finishes before running commands!", zh: "让 Agent 等到 Worktree 初始化（如 `npm ci`）完全结束后再开始执行任务！" },
        { hu: "Kitörli a `node_modules` mappát induláskor.", en: "Deletes `node_modules` on startup.", zh: "启动时删除 `node_modules`。" },
        { hu: "Letiltja a Git branch létrehozását.", en: "Disables Git branch creation.", zh: "禁用分支创建。" }
      ],
      ans: 0,
      exp: { hu: "Így az ügynök nem fut bele hiányzó függőségek miatti hibákba az első körben.", en: "Prevents Turn 1 failures caused by missing dependencies or env files.", zh: "彻底杜绝第一轮因缺依赖而报错。" }
    },
    {
      q: { hu: "Miért blokkolja a böngésző, ha `app.t3.codes`-ról sima HTTP LAN IP-hez próbálsz csatlakozni?", en: "Why does `app.t3.codes` refuse connecting to a plain HTTP LAN IP?", zh: "为什么从 `app.t3.codes` 连接纯 HTTP 局域网 IP 会被拒绝？" },
      opts: [
        { hu: "Mixed-content biztonsági korlát: HTTPS oldal nem nyithat titkosítatlan HTTP/WS kapcsolatot. Megoldás: `--tailscale-serve` vagy T3 Connect vagy natív app.", en: "Browser mixed-content security blocks plain HTTP/WS from HTTPS pages. Fix: `--tailscale-serve`, T3 Connect, or native app.", zh: "浏览器混合内容安全限制禁止 HTTPS 页面连明文 HTTP/WS。解决：`--tailscale-serve`、T3 Connect 或原生客户端。" },
        { hu: "A T3 Code nem támogatja a Wi-Fi-t.", en: "T3 Code doesn't support Wi-Fi.", zh: "T3 Code 不支持 Wi-Fi。" },
        { hu: "Túl rövid a jelszó.", en: "Password too short.", zh: "密码太短。" }
      ],
      ans: 0,
      exp: { hu: "A `t3 serve --tailscale-serve` ingyenes, privát HTTPS-t ad a saját tailneteden belül.", en: "`t3 serve --tailscale-serve` solves this cleanly with private HTTPS inside your tailnet.", zh: "`t3 serve --tailscale-serve` 一步到位提供私有 HTTPS。" }
    },
    {
      q: { hu: "Több-repós mappánál melyik `t3.json` töltődik be?", en: "In a multi-repo parent folder, which `t3.json` file is loaded?", zh: "在多仓库父目录项目中，会加载哪个 `t3.json`？" },
      opts: [
        { hu: "Az összes al-repóé összefésülve.", en: "All child repos merged together.", zh: "自动合并所有子仓库的。" },
        { hu: "Kizárólag a szülő projektmappa gyökerében lévő `t3.json`.", en: "ONLY the root project folder's `t3.json`.", zh: "仅加载父项目根目录下的 `t3.json`。" },
        { hu: "Egyik sem.", en: "None of them.", zh: "都不加载。" }
      ],
      ans: 1,
      exp: { hu: "Ott tudod kizárni a felesleges nagy al-repókat is az `ignoreRepositories` tömbbel.", en: "You can also exclude heavy child repos there via `ignoreRepositories`.", zh: "也可以在此用 `ignoreRepositories` 排除大型无关子仓库。" }
    },
    {
      q: { hu: "Mi történik, ha egy jóváhagyásra váró (Approval) szálban egyszerűen beírsz egy új üzenetet a composerbe?", en: "What happens if you type and send a reply in the composer while an Approval prompt is waiting?", zh: "当线程卡在权限审批（Approval）时，直接在输入框回复并发送会发生什么？" },
      opts: [
        { hu: "Automatikusan elutasítja a függő jóváhagyást, és az új utasításod felé tereli az ügynököt!", en: "Automatically declines the pending request and redirects the agent with your new instruction!", zh: "自动拒绝该待审批操作，并立即按你的新指令重定向 Agent！" },
        { hu: "Elfogadja a veszélyes parancsot.", en: "Approves the risky command.", zh: "自动批准高危命令。" },
        { hu: "Összeomlik a szerver.", en: "Crashes the server.", zh: "导致服务端崩溃。" }
      ],
      ans: 0,
      exp: { hu: "Rendkívül kényelmes: egy mozdulattal megállíthatod és korrigálhatod az ügynököt (akár delegált al-ügynököt is)!", en: "Super ergonomic: decline + redirect in a single message (even for delegated subagents!).", zh: "极其顺手：一句话同时拒绝并纠偏（对子代理同样生效）！" }
    },
    {
      q: { hu: "Hogyan védi a T3 Code a webhook automatizálásokat a prompt-injection támadásoktól?", en: "How does T3 Code protect webhook automations against prompt injection?", zh: "T3 Code 如何防止 Webhook 自动化遭受提示注入攻击？" },
      opts: [
        { hu: "Minden `{{body...}}` értéket `<webhook-data-...>` megbízhatatlan blokkba csomagol, és semlegesíti a `$`, `@` és kezdő `/` karaktereket.", en: "Wraps templated values in `<webhook-data-...>` untrusted-data tags and neutralizes `$`, `@`, and leading `/` so payloads can't invoke skills or slash commands.", zh: "将模板变量包裹在 `<webhook-data-...>` 非信任标签中，并转义 `$`、`@` 和行首 `/`，防止恶意载荷触发技能或斜杠命令。" },
        { hu: "Letiltja az összes szöveget a webhookban.", en: "Strips all text from webhooks.", zh: "清空 Webhook 全部文本。" },
        { hu: "Csak képeket fogad el.", en: "Accepts images only.", zh: "只接收图片。" }
      ],
      ans: 0,
      exp: { hu: "Plusz támogathatsz kriptográfiai aláírás-ellenőrzést (`x-hub-signature-256`) és duplikáció-szűrést (`delivery-id`)!", en: "Combined with HMAC signature verification (`x-hub-signature-256`) and deduplication.", zh: "同时可叠加签名校验与防重放去重。" }
    },
    {
      q: { hu: "Melyik gyorsbillentyű nyitja meg az összesített költség-, token- és kvóta-dashboardot?", en: "Which shortcut opens the unified Usage Dashboard (Cost, Tokens, Limits)?", zh: "哪个快捷键可打开统一的用量、费用与限额仪表盘？" },
      opts: [
        { hu: "`Cmd+U` (Windows/Linux: `Ctrl+U`), ahol `C`/`T`/`L` vált a nézetek között.", en: "`Cmd+U` (`Ctrl+U`), where `C`/`T`/`L` switches between Cost, Tokens, and Limits.", zh: "`Cmd+U`（Win/Linux 为 `Ctrl+U`），按 `C`/`T`/`L` 切换费用/Token/限额。" },
        { hu: "`Cmd+Shift+D`", en: "`Cmd+Shift+D`", zh: "`Cmd+Shift+D`" },
        { hu: "`Cmd+Alt+N`", en: "`Cmd+Alt+N`", zh: "`Cmd+Alt+N`" }
      ],
      ans: 0,
      exp: { hu: "Gyorsan átláthatod vele, mennyi heti kereted maradt Claude/Codex/Antigravity fiókjaidon.", en: "Gives instant visibility into pooled weekly limits across all connected accounts.", zh: "一眼看清各账号池本周剩余额度。" }
    }
  ]
};
