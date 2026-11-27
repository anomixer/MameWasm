/* ==========================================================================
   MAME WASM — interactions & i18n
   ========================================================================== */

// Only enable the reveal animation when this script actually runs.
document.documentElement.classList.add("js");

const I18N = {
  en: {
    "page.title": "MAME WASM — MAME, compiled for the web",
    "nav.overview": "Overview",
    "nav.demo": "Demo",
    "nav.features": "Features",
    "nav.build": "Build",
    "nav.tech": "Tech",
    "nav.faq": "FAQ",
    "nav.play": "Play demo",

    "hero.eyebrow": "MAME · WebAssembly build factory",
    "hero.title": "MAME, compiled<br>for the <span class=\"grad\">web.</span>",
    "hero.lead": "A self-contained factory that turns the world's greatest arcade emulator into lean WebAssembly cores — then drops them straight into a browser tab. No installs. No plugins. Just the arcade.",
    "hero.play": "Play the demo",
    "hero.build": "Build your own",
    "hero.loadRom": "Load your own ROM",
    "hero.trust1": "Runs 100% client-side",
    "hero.trust2": "No install, no plugin",
    "hero.trust3": "Build factory included",
    "hero.note": "Robby Roto · 1981 · MAME official sample ROM",

    "screen.live": "DEMO",
    "screen.play": "Insert coin",
    "screen.name": "ROBBY ROTO",
    "screen.meta": "Bally Midway · 1981 · MAME sample ROM",
    "screen.driverLabel": "DRIVER",
    "screen.coreLabel": "CORE",
    "screen.displayLabel": "DISPLAY",
    "screen.runtimeLabel": "RUNTIME",

    "stats.label1": "drivers in a full MAME build",
    "stats.label2": "purpose-built WASM targets",
    "stats.label3": "client-side emulation",
    "stats.label4": "servers in the loop",

    "demo.kicker": "Play",
    "demo.title": "Ready when you are.",
    "demo.lead": "Try the real thing before you build it. The demo is a stock MAMETiny core booting the official Robby Roto sample ROM.",
    "demo.badge": "Playable demo",
    "demo.gameTitle": "Robby Roto",
    "demo.gameDesc": "Bally Midway's 1981 maze chase, and the official MAME sample ROM. It boots from a single WebAssembly core, with nothing to install and nothing uploaded.",
    "demo.meta1": "1981",
    "demo.meta2": "1 player",
    "demo.meta3": "Maze chase",
    "demo.play": "Play now",
    "demo.tip": "First load fetches the WASM core once. Click the screen, then use the arrow keys.",
    "demo.loadTag": "Your library",
    "demo.loadTitle": "Load your own ROM",
    "demo.loadDesc": "Pick one or more ZIPs. They are stored in your browser and mounted at /roms — never uploaded to a server.",
    "demo.loadBtn": "Open the loader",
    "demo.buildTag": "Make it yours",
    "demo.buildTitle": "Build a core",
    "demo.buildDesc": "Compile only the drivers you need — tiny, ample, supracan, or the full MAME set. One command each.",
    "demo.buildBtn": "See build targets",

    "features.kicker": "Why MameWasm",
    "features.title": "A build factory, not just a demo.",
    "features.lead": "Everything needed to go from MAME source to a playable browser core — tuned for size, speed and stability.",
    "features.f1.title": "Trim the fat",
    "features.f1.desc": "Compile only the drivers you care about. A tiny Robby build is a fraction of the full 40,000-driver core.",
    "features.f2.title": "Squeeze the binary",
    "features.f2.desc": "Production mode adds -Oz, LTO, emmalloc and strips exceptions for the smallest, fastest WASM output.",
    "features.f3.title": "Stable by default",
    "features.f3.desc": "Memory is pre-sized to 1 GB initial / 4 GB maximum, so big drivers don't die at startup.",
    "features.f4.title": "DMA straight to RAM",
    "features.f4.desc": "Exported C++ helpers read :maincpu memory directly from JavaScript — no heap scanning, no guesses.",
    "features.f5.title": "Build anywhere",
    "features.f5.desc": "Windows PowerShell, native Linux/WSL, or the included Docker image for reproducible full builds.",
    "features.f6.title": "Ship to Pages",
    "features.f6.desc": "The GitHub Actions workflow compiles the core and deploys a playable site on every push.",

    "build.kicker": "Build system",
    "build.title": "Pick a target. Run one command.",
    "build.lead": "The build script patches MAME's genie files, injects custom targets, and hands you a .js + .wasm pair.",
    "build.quickTitle": "Three steps, five minutes.",
    "build.step1.title": "Bootstrap the toolchain",
    "build.step1.desc": "Run as Administrator once. Pulls EMSDK, Ninja and the MAME source.",
    "build.step2.title": "Build a core",
    "build.step2.desc": "Swap the subtarget or add more drivers. Incremental rebuilds take 1–5 minutes.",
    "build.step3.title": "Serve and play",
    "build.step3.desc": "Open test_mamewasm.html, pick your JS file and ROM, and load the machine.",
    "build.note": "Keep the repo path free of spaces and non-ASCII characters.",
    "build.sizeLabel": "Output size",
    "build.modeLabel": "Mode",
    "build.auto": "Custom targets and MAME patches are injected automatically.",
    "build.outputLabel": "Target files",

    "tech.kicker": "Under the hood",
    "tech.title": "From C++ to canvas.",
    "tech.lead": "MAME runs unmodified at its core. Emscripten turns the emulator into a WASM module, and a thin JavaScript shell mounts ROMs into MEMFS.",
    "tech.n1.title": "MAME source",
    "tech.n1.desc": "Patched by the factory at build time.",
    "tech.n2.title": "Emscripten",
    "tech.n2.desc": "emmake compiles and links with LTO for the web.",
    "tech.n3.title": "mametiny.wasm",
    "tech.n3.desc": "One core plus a small loader, ready for static hosting.",
    "tech.n4.title": "Canvas + FS",
    "tech.n4.desc": "Soft video paints to a canvas; ROMs live in MEMFS.",
    "tech.dmaTitle": "DMA straight to RAM",
    "tech.dmaDesc": "Exported C++ helpers read :maincpu program memory directly from JavaScript — 100% accurate text screens without unstable heap scanning.",
    "tech.memLabel": "Memory budget",
    "tech.memDesc": "Initial and maximum memory are pre-sized for big drivers, so they don't abort at startup.",
    "tech.outLabel": "Static output",
    "tech.outDesc": "Host it anywhere — GitHub Pages, S3, or a folder on your laptop. No backend needed.",

    "faq.kicker": "FAQ",
    "faq.title": "Questions, answered.",
    "faq.q1": "Do I need to install anything?",
    "faq.a1": "No. The site runs entirely in your browser. Playing the demo requires nothing; building your own core needs the repo's toolchain.",
    "faq.q2": "Where do the ROMs come from?",
    "faq.a2": "The demo uses MAME's official Robby Roto sample ROM, redistributed for this demo. For other games, supply your own legally obtained ROMs.",
    "faq.q3": "Which machines can I build?",
    "faq.a3": "Anything the full MAME source supports. The included targets cover arcade machines, Apple II / Lisa / Mac, SGI workstations and Super A'Can.",
    "faq.q4": "How do I embed a build on my own site?",
    "faq.a4": "Drop the generated .js and .wasm next to your page, mount your ZIP into /roms, and point Module.arguments at the driver. test_mamewasm.html is a working reference.",
    "faq.q5": "Why is the core so large?",
    "faq.a5": "MAME links whole CPU and device cores. Trimming the driver list and using -Oz with LTO keeps the output as small as possible.",

    "cta.kicker": "Get started",
    "cta.title": "Insert coin.",
    "cta.lead": "Clone the factory, build a core, and put your favourite machine on the web. Zero backend, no plugins, all in the browser.",
    "cta.github": "View on GitHub",
    "cta.start": "Quick start",

    "footer.desc": "A self-contained MAME → WebAssembly build factory, tuned for size, speed and stability.",
    "footer.site": "Site",
    "footer.project": "Project",
    "footer.legal": "Legal",
    "footer.home": "Overview",
    "footer.demo": "Demo",
    "footer.features": "Features",
    "footer.build": "Build targets",
    "footer.workflow": "Build workflow",
    "footer.legalText": "MAME is © MAMEdev and its contributors. This site hosts no ROMs or BIOS files beyond the public sample demo.",
    "footer.bottom": "Built with MAME &amp; Emscripten",

    "player.loading": "Loading the MAME core…",
    "player.controls": "Click the screen to focus · 5 insert coin · 1 start · arrow keys move.",

    "targets.tiny.badge": "Fast test build",
    "targets.tiny.desc": "Fast test builds. Choose exactly which drivers to compile with -Sources; ideal for quick iteration and small demo pages.",
    "targets.tiny.size": "30–50 MB",
    "targets.tiny.mode": "Debug / Production",
    "targets.ample.badge": "AmpleWeb tuned",
    "targets.ample.desc": "The AmpleWeb-tuned multicore build. Lisa, Mac XL, SGI workstations and more inside a single core.",
    "targets.ample.size": "45–60 MB",
    "targets.ample.mode": "Production (-Oz + LTO)",
    "targets.supracan.badge": "Custom target",
    "targets.supracan.desc": "A custom target for Super A'Can, shipping its own LUA/LST definitions and CPU dependencies.",
    "targets.supracan.size": "~40 MB",
    "targets.supracan.mode": "Production (-Oz + LTO)",
    "targets.full.badge": "Everything",
    "targets.full.desc": "Every MAME driver. Large and slow to link — use Docker for the full build.",
    "targets.full.size": "~210 MB",
    "targets.full.mode": "Docker recommended"
  },

  "zh-TW": {
    "page.title": "MAME WASM — 把 MAME 搬進瀏覽器",
    "nav.overview": "概覽",
    "nav.demo": "試玩",
    "nav.features": "特色",
    "nav.build": "建置",
    "nav.tech": "技術",
    "nav.faq": "常見問題",
    "nav.play": "試玩",

    "hero.eyebrow": "MAME · WebAssembly 建置工廠",
    "hero.title": "把 MAME<br><span class=\"grad\">搬進瀏覽器。</span>",
    "hero.lead": "一套自給自足的建置工廠，把世界最強的大型電玩模擬器編譯成精簡的 WebAssembly 核心，直接丟進瀏覽器分頁就能開玩。免安裝、免外掛，只留下電玩廳。",
    "hero.play": "試玩 Robby Roto",
    "hero.build": "自己動手建置",
    "hero.loadRom": "載入自己的 ROM",
    "hero.trust1": "100% 用戶端執行",
    "hero.trust2": "免安裝、免外掛",
    "hero.trust3": "內建建置工廠",
    "hero.note": "Robby Roto · 1981 · MAME 官方範例 ROM",

    "screen.live": "示範",
    "screen.play": "投入硬幣",
    "screen.name": "ROBBY ROTO",
    "screen.meta": "Bally Midway · 1981 · MAME 範例 ROM",
    "screen.driverLabel": "驅動程式",
    "screen.coreLabel": "核心",
    "screen.displayLabel": "解析度",
    "screen.runtimeLabel": "執行環境",

    "stats.label1": "完整 MAME 版本的驅動程式",
    "stats.label2": "個量身打造的 WASM 目標",
    "stats.label3": "用戶端模擬",
    "stats.label4": "伺服器介入",

    "demo.kicker": "試玩",
    "demo.title": "準備好就開玩。",
    "demo.lead": "先玩，再建置。示範使用現成的 MAMETiny 核心，開機載入 MAME 官方 Robby Roto 範例 ROM。",
    "demo.badge": "可玩示範",
    "demo.gameTitle": "Robby Roto",
    "demo.gameDesc": "Bally Midway 1981 年的迷宮追逐經典，也是 MAME 官方範例 ROM。只要一顆 WebAssembly 核心就能開機，免安裝、免上傳。",
    "demo.meta1": "1981",
    "demo.meta2": "單人",
    "demo.meta3": "迷宮追逐",
    "demo.play": "立即遊玩",
    "demo.tip": "首次載入會下載 WASM 核心。點擊畫面後用方向鍵操作。",
    "demo.loadTag": "你的收藏",
    "demo.loadTitle": "載入自己的 ROM",
    "demo.loadDesc": "挑選一或多個 ZIP。檔案只留在瀏覽器並掛載到 /roms，不會上傳到伺服器。",
    "demo.loadBtn": "開啟載入器",
    "demo.buildTag": "打造專屬",
    "demo.buildTitle": "建置核心",
    "demo.buildDesc": "只編譯你需要的驅動程式：tiny、ample、supracan 或完整 MAME，一行指令搞定。",
    "demo.buildBtn": "查看建置目標",

    "features.kicker": "為什麼選 MameWasm",
    "features.title": "不只是示範，是一套建置工廠。",
    "features.lead": "從 MAME 原始碼到瀏覽器可玩核心，尺寸、速度與穩定性都幫你調好了。",
    "features.f1.title": "裁掉不需要的",
    "features.f1.desc": "只編譯你在意的驅動程式。一顆只含 Robby 的 tiny 核心，比完整 40,000 驅動小上許多。",
    "features.f2.title": "把二進位榨乾",
    "features.f2.desc": "Production 模式加上 -Oz、LTO、emmalloc 並移除例外處理，產出最小最快的 WASM。",
    "features.f3.title": "預設就穩",
    "features.f3.desc": "記憶體初始預留 1 GB、上限 4 GB，大型驅動不會在啟動時就陣亡。",
    "features.f4.title": "直接 DMA 讀 RAM",
    "features.f4.desc": "匯出的 C++ 函式讓 JavaScript 直接讀取 :maincpu 記憶體，不必掃描堆積、不必猜。",
    "features.f5.title": "到哪都能建置",
    "features.f5.desc": "Windows PowerShell、原生 Linux/WSL，或內附 Docker 映像，完整建置也能重現。",
    "features.f6.title": "一鍵上 Pages",
    "features.f6.desc": "GitHub Actions 每次推送都會編譯核心，並把可玩的網站部署到 GitHub Pages。",

    "build.kicker": "建置系統",
    "build.title": "選一個目標，跑一行指令。",
    "build.lead": "建置腳本會自動修補 MAME 的 genie 檔案、注入自訂目標，最後交給你一組 .js + .wasm。",
    "build.quickTitle": "三個步驟，五分鐘。",
    "build.step1.title": "啟動工具鏈",
    "build.step1.desc": "以系統管理員身分執行一次，會下載 EMSDK、Ninja 與 MAME 原始碼。",
    "build.step2.title": "編譯核心",
    "build.step2.desc": "替換 subtarget 或加入更多驅動程式。增量建置通常只需 1–5 分鐘。",
    "build.step3.title": "開伺服器遊玩",
    "build.step3.desc": "開啟 test_mamewasm.html，選擇 JS 檔與 ROM，載入機器。",
    "build.note": "請保持 repo 路徑不含空格與非 ASCII 字元。",
    "build.sizeLabel": "輸出大小",
    "build.modeLabel": "模式",
    "build.auto": "自訂目標與 MAME 修補都會自動注入。",
    "build.outputLabel": "目標檔案",

    "tech.kicker": "深入內部",
    "tech.title": "從 C++ 到畫布。",
    "tech.lead": "MAME 核心原封不動。Emscripten 把模擬器變成 WASM 模組，再由一層輕薄 JavaScript 把 ROM 掛進 MEMFS。",
    "tech.n1.title": "MAME 原始碼",
    "tech.n1.desc": "建置時由工廠自動修補。",
    "tech.n2.title": "Emscripten",
    "tech.n2.desc": "emmake 編譯並以 LTO 連結成網頁版本。",
    "tech.n3.title": "mametiny.wasm",
    "tech.n3.desc": "一顆核心加一支小載入器，靜態託管即可。",
    "tech.n4.title": "Canvas + FS",
    "tech.n4.desc": "soft 視訊輸出畫到畫布，ROM 則活在 MEMFS。",
    "tech.dmaTitle": "直接 DMA 讀取記憶體",
    "tech.dmaDesc": "匯出的 C++ 函式讓 JavaScript 直接讀取 :maincpu 程式記憶體，文字畫面 100% 準確，不必再掃描不穩定的堆積。",
    "tech.memLabel": "記憶體預算",
    "tech.memDesc": "初始與上限記憶體都先為大型驅動備好，啟動時不會直接 abort。",
    "tech.outLabel": "靜態輸出",
    "tech.outDesc": "放到哪裡都能跑：GitHub Pages、S3，或你筆電上的資料夾，不需要後端。",

    "faq.kicker": "常見問題",
    "faq.title": "疑難雜症，一次回答。",
    "faq.q1": "需要安裝任何東西嗎？",
    "faq.a1": "不用。整站都在瀏覽器裡執行。玩示範不需安裝；要自己編譯核心才需要這份 repo 的工具鏈。",
    "faq.q2": "ROM 從哪裡來？",
    "faq.a2": "示範使用 MAME 官方提供的 Robby Roto 範例 ROM，僅供此示範使用。其他遊戲請自行準備合法取得的 ROM。",
    "faq.q3": "可以編譯哪些機器？",
    "faq.a3": "只要完整 MAME 支援的都可以。內建目標涵蓋大型電玩、Apple II / Lisa / Mac、SGI 工作站與 Super A'Can。",
    "faq.q4": "怎麼把核心嵌入自己的網站？",
    "faq.a4": "把產出的 .js 與 .wasm 放到網頁旁，把 ZIP 掛進 /roms，並把 Module.arguments 指向驅動程式即可。test_mamewasm.html 就是現成範例。",
    "faq.q5": "核心為什麼這麼大？",
    "faq.a5": "MAME 會把整顆 CPU 與裝置核心一起連結；裁掉不需要的驅動，再加上 -Oz 與 LTO，就能把體積壓下來。",

    "cta.kicker": "開始吧",
    "cta.title": "投入硬幣。",
    "cta.lead": "複製這套工廠、編譯一顆核心，把最愛的機器搬上網頁。零後端、免外掛，全部在瀏覽器裡完成。",
    "cta.github": "在 GitHub 上看",
    "cta.start": "快速開始",

    "footer.desc": "自給自足的 MAME → WebAssembly 建置工廠，為尺寸、速度與穩定性調校。",
    "footer.site": "網站",
    "footer.project": "專案",
    "footer.legal": "法律",
    "footer.home": "概覽",
    "footer.demo": "試玩",
    "footer.features": "特色",
    "footer.build": "建置目標",
    "footer.workflow": "建置流程",
    "footer.legalText": "MAME 為 MAMEdev 與貢獻者所有。本站除公開範例 ROM 外，不託管任何 ROM 或 BIOS。",
    "footer.bottom": "以 MAME 與 Emscripten 打造",

    "player.loading": "正在載入 MAME 核心…",
    "player.controls": "點擊畫面取得焦點 · 5 投入硬幣 · 1 開始 · 方向鍵移動。",

    "targets.tiny.badge": "快速測試版",
    "targets.tiny.desc": "快速測試用。用 -Sources 精確挑選要編譯的驅動程式，適合反覆迭代與小型示範頁。",
    "targets.tiny.size": "30–50 MB",
    "targets.tiny.mode": "除錯 / 正式",
    "targets.ample.badge": "為 AmpleWeb 調校",
    "targets.ample.desc": "為 AmpleWeb 調校的多核心版本。Lisa、Mac XL、SGI 工作站等全部裝進一顆核心。",
    "targets.ample.size": "45–60 MB",
    "targets.ample.mode": "正式 (-Oz + LTO)",
    "targets.supracan.badge": "自訂目標",
    "targets.supracan.desc": "Super A'Can 專用自訂目標，自帶 LUA/LST 定義與 CPU 相依項目。",
    "targets.supracan.size": "約 40 MB",
    "targets.supracan.mode": "正式 (-Oz + LTO)",
    "targets.full.badge": "完整收錄",
    "targets.full.desc": "完整 MAME 驅動程式。檔案大、連結慢，建議使用 Docker。",
    "targets.full.size": "約 210 MB",
    "targets.full.mode": "建議 Docker"
  },

  "zh-CN": {
    "page.title": "MAME WASM — 把 MAME 搬进浏览器",
    "nav.overview": "概览",
    "nav.demo": "试玩",
    "nav.features": "特色",
    "nav.build": "构建",
    "nav.tech": "技术",
    "nav.faq": "常见问题",
    "nav.play": "试玩",

    "hero.eyebrow": "MAME · WebAssembly 构建工厂",
    "hero.title": "把 MAME<br><span class=\"grad\">搬进浏览器。</span>",
    "hero.lead": "一套自给自足的构建工厂，把世界最强的街机模拟器编译成精简的 WebAssembly 核心，直接丢进浏览器标签页就能开玩。免安装、免插件，只留下游戏厅。",
    "hero.play": "试玩 Robby Roto",
    "hero.build": "自己动手构建",
    "hero.loadRom": "载入自己的 ROM",
    "hero.trust1": "100% 客户端运行",
    "hero.trust2": "免安装、免插件",
    "hero.trust3": "内置构建工厂",
    "hero.note": "Robby Roto · 1981 · MAME 官方示例 ROM",

    "screen.live": "示范",
    "screen.play": "投入硬币",
    "screen.name": "ROBBY ROTO",
    "screen.meta": "Bally Midway · 1981 · MAME 示例 ROM",
    "screen.driverLabel": "驱动程序",
    "screen.coreLabel": "核心",
    "screen.displayLabel": "分辨率",
    "screen.runtimeLabel": "运行环境",

    "stats.label1": "完整 MAME 版本的驱动程序",
    "stats.label2": "个量身打造的 WASM 目标",
    "stats.label3": "客户端模拟",
    "stats.label4": "服务器介入",

    "demo.kicker": "试玩",
    "demo.title": "准备好就开玩。",
    "demo.lead": "先玩，再构建。演示使用现成的 MAMETiny 核心，开机载入 MAME 官方 Robby Roto 示例 ROM。",
    "demo.badge": "可玩演示",
    "demo.gameTitle": "Robby Roto",
    "demo.gameDesc": "Bally Midway 1981 年的迷宫追逐经典，也是 MAME 官方示例 ROM。只要一颗 WebAssembly 核心就能开机，免安装、免上传。",
    "demo.meta1": "1981",
    "demo.meta2": "单人",
    "demo.meta3": "迷宫追逐",
    "demo.play": "立即游玩",
    "demo.tip": "首次载入会下载 WASM 核心。点击画面后用方向键操作。",
    "demo.loadTag": "你的收藏",
    "demo.loadTitle": "载入自己的 ROM",
    "demo.loadDesc": "选择一个或多个 ZIP。文件只留在浏览器并挂载到 /roms，不会上传到服务器。",
    "demo.loadBtn": "打开载入器",
    "demo.buildTag": "打造专属",
    "demo.buildTitle": "构建核心",
    "demo.buildDesc": "只编译你需要的驱动程序：tiny、ample、supracan 或完整 MAME，一行命令搞定。",
    "demo.buildBtn": "查看构建目标",

    "features.kicker": "为什么选 MameWasm",
    "features.title": "不只是演示，是一套构建工厂。",
    "features.lead": "从 MAME 源代码到浏览器可玩核心，尺寸、速度与稳定性都帮你调好了。",
    "features.f1.title": "裁掉不需要的",
    "features.f1.desc": "只编译你在意的驱动程序。一颗只含 Robby 的 tiny 核心，比完整 40,000 驱动小上许多。",
    "features.f2.title": "把二进制榨干",
    "features.f2.desc": "Production 模式加上 -Oz、LTO、emmalloc 并移除异常处理，产出最小最快的 WASM。",
    "features.f3.title": "默认就稳",
    "features.f3.desc": "内存初始预留 1 GB、上限 4 GB，大型驱动不会在启动时就阵亡。",
    "features.f4.title": "直接 DMA 读 RAM",
    "features.f4.desc": "导出的 C++ 函数让 JavaScript 直接读取 :maincpu 内存，不必扫描堆、不必猜。",
    "features.f5.title": "到哪都能构建",
    "features.f5.desc": "Windows PowerShell、原生 Linux/WSL，或内置 Docker 镜像，完整构建也能重现。",
    "features.f6.title": "一键上 Pages",
    "features.f6.desc": "GitHub Actions 每次推送都会编译核心，并把可玩的网站部署到 GitHub Pages。",

    "build.kicker": "构建系统",
    "build.title": "选一个目标，跑一行命令。",
    "build.lead": "构建脚本会自动修补 MAME 的 genie 文件、注入自定义目标，最后交给你一组 .js + .wasm。",
    "build.quickTitle": "三个步骤，五分钟。",
    "build.step1.title": "启动工具链",
    "build.step1.desc": "以管理员身份运行一次，会下载 EMSDK、Ninja 与 MAME 源代码。",
    "build.step2.title": "编译核心",
    "build.step2.desc": "替换 subtarget 或加入更多驱动。增量构建通常只需 1–5 分钟。",
    "build.step3.title": "起服务器游玩",
    "build.step3.desc": "打开 test_mamewasm.html，选择 JS 文件和 ROM，载入机器。",
    "build.note": "请保持 repo 路径不含空格与非 ASCII 字符。",
    "build.sizeLabel": "输出大小",
    "build.modeLabel": "模式",
    "build.auto": "自定义目标和 MAME 补丁都会自动注入。",
    "build.outputLabel": "目标文件",

    "tech.kicker": "深入内部",
    "tech.title": "从 C++ 到画布。",
    "tech.lead": "MAME 核心原封不动。Emscripten 把模拟器变成 WASM 模块，再由一层轻量 JavaScript 把 ROM 挂进 MEMFS。",
    "tech.n1.title": "MAME 源代码",
    "tech.n1.desc": "构建时由工厂自动修补。",
    "tech.n2.title": "Emscripten",
    "tech.n2.desc": "emmake 编译并以 LTO 链接成网页版本。",
    "tech.n3.title": "mametiny.wasm",
    "tech.n3.desc": "一颗核心加一个小载入器，静态托管即可。",
    "tech.n4.title": "Canvas + FS",
    "tech.n4.desc": "soft 视频输出画到画布，ROM 则活在 MEMFS。",
    "tech.dmaTitle": "直接 DMA 读取内存",
    "tech.dmaDesc": "导出的 C++ 函数让 JavaScript 直接读取 :maincpu 程序内存，文字画面 100% 准确，不必再扫描不稳定的堆。",
    "tech.memLabel": "内存预算",
    "tech.memDesc": "初始与上限内存都先为大型驱动备好，启动时不会直接 abort。",
    "tech.outLabel": "静态输出",
    "tech.outDesc": "放到哪里都能跑：GitHub Pages、S3，或你笔记本上的文件夹，不需要后端。",

    "faq.kicker": "常见问题",
    "faq.title": "疑难杂症，一次回答。",
    "faq.q1": "需要安装任何东西吗？",
    "faq.a1": "不用。整站都在浏览器里运行。玩演示不需要安装；要自己编译核心才需要这份 repo 的工具链。",
    "faq.q2": "ROM 从哪里来？",
    "faq.a2": "演示使用 MAME 官方提供的 Robby Roto 示例 ROM，仅供此演示使用。其他游戏请自行准备合法取得的 ROM。",
    "faq.q3": "可以编译哪些机器？",
    "faq.a3": "只要完整 MAME 支持的都可以。内置目标涵盖街机、Apple II / Lisa / Mac、SGI 工作站与 Super A'Can。",
    "faq.q4": "怎么把核心嵌入自己的网站？",
    "faq.a4": "把生成的 .js 与 .wasm 放到网页旁，把 ZIP 挂进 /roms，并把 Module.arguments 指向驱动程序即可。test_mamewasm.html 就是现成示例。",
    "faq.q5": "核心为什么这么大？",
    "faq.a5": "MAME 会把整颗 CPU 与设备核心一起链接；裁掉不需要的驱动，再加上 -Oz 与 LTO，就能把体积压下来。",

    "cta.kicker": "开始吧",
    "cta.title": "投入硬币。",
    "cta.lead": "复制这套工厂、编译一颗核心，把最爱的机器搬上网页。零后端、免插件，全部在浏览器里完成。",
    "cta.github": "在 GitHub 上看",
    "cta.start": "快速开始",

    "footer.desc": "自给自足的 MAME → WebAssembly 构建工厂，为尺寸、速度与稳定性调校。",
    "footer.site": "网站",
    "footer.project": "项目",
    "footer.legal": "法律",
    "footer.home": "概览",
    "footer.demo": "试玩",
    "footer.features": "特色",
    "footer.build": "构建目标",
    "footer.workflow": "构建流程",
    "footer.legalText": "MAME 为 MAMEdev 与贡献者所有。本站除公开示例 ROM 外，不托管任何 ROM 或 BIOS。",
    "footer.bottom": "以 MAME 与 Emscripten 打造",

    "player.loading": "正在加载 MAME 核心…",
    "player.controls": "点击画面取得焦点 · 5 投入硬币 · 1 开始 · 方向键移动。",

    "targets.tiny.badge": "快速测试版",
    "targets.tiny.desc": "快速测试用。用 -Sources 精确选择要编译的驱动程序，适合反复迭代与小型演示页。",
    "targets.tiny.size": "30–50 MB",
    "targets.tiny.mode": "调试 / 正式",
    "targets.ample.badge": "为 AmpleWeb 调校",
    "targets.ample.desc": "为 AmpleWeb 调校的多核心版本。Lisa、Mac XL、SGI 工作站等全部装进一颗核心。",
    "targets.ample.size": "45–60 MB",
    "targets.ample.mode": "正式 (-Oz + LTO)",
    "targets.supracan.badge": "自定义目标",
    "targets.supracan.desc": "Super A'Can 专用自定义目标，自带 LUA/LST 定义与 CPU 依赖。",
    "targets.supracan.size": "约 40 MB",
    "targets.supracan.mode": "正式 (-Oz + LTO)",
    "targets.full.badge": "完整收录",
    "targets.full.desc": "完整 MAME 驱动程序。文件大、链接慢，建议使用 Docker。",
    "targets.full.size": "约 210 MB",
    "targets.full.mode": "建议 Docker"
  }
};

const TARGETS = {
  tiny: {
    cmd: "./build.ps1 -Subtarget tiny -Sources robby",
    output: "mametiny.js + mametiny.wasm",
    badge: "targets.tiny.badge",
    desc: "targets.tiny.desc",
    size: "targets.tiny.size",
    mode: "targets.tiny.mode"
  },
  ample: {
    cmd: "./build.ps1 -Subtarget ample -Optimization Production",
    output: "mameample.js + mameample.wasm",
    badge: "targets.ample.badge",
    desc: "targets.ample.desc",
    size: "targets.ample.size",
    mode: "targets.ample.mode"
  },
  supracan: {
    cmd: "./build.ps1 -Subtarget supracan -Optimization Production",
    output: "mamesupracan.js + mamesupracan.wasm",
    badge: "targets.supracan.badge",
    desc: "targets.supracan.desc",
    size: "targets.supracan.size",
    mode: "targets.supracan.mode"
  },
  full: {
    cmd: "./build.ps1 -Subtarget mame",
    output: "mame*.js + mame*.wasm",
    badge: "targets.full.badge",
    desc: "targets.full.desc",
    size: "targets.full.size",
    mode: "targets.full.mode"
  }
};

const LANG_LABELS = {
  en: "EN",
  "zh-TW": "繁中",
  "zh-CN": "简中"
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

let currentLang = "en";
let currentTarget = "tiny";

function detectLanguage() {
  const stored = localStorage.getItem("mamewasm_lang");
  if (stored && I18N[stored]) return stored;

  const browser = (navigator.language || "en").toLowerCase();
  if (browser.startsWith("zh")) {
    if (browser.includes("cn") || browser.includes("sg") || browser.includes("hans")) {
      return "zh-CN";
    }
    return "zh-TW";
  }
  return "en";
}

function applyLanguage(lang) {
  currentLang = I18N[lang] ? lang : "en";
  const dict = I18N[currentLang];

  $$("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  document.documentElement.lang = currentLang;
  document.title = dict["page.title"] || I18N.en["page.title"];

  const currentLabel = $("[data-lang-current]");
  if (currentLabel) currentLabel.textContent = LANG_LABELS[currentLang] || "EN";

  $$("[data-lang]").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === currentLang);
  });

  renderTarget(currentTarget);
}

function setLanguage(lang) {
  if (!I18N[lang]) return;
  localStorage.setItem("mamewasm_lang", lang);
  applyLanguage(lang);
  closeLanguageMenu();
}

/* Language dropdown ------------------------------------------------------- */
function closeLanguageMenu() {
  const root = $("[data-lang-root]");
  if (!root) return;
  root.classList.remove("open");
  const toggle = $("[data-lang-toggle]", root);
  if (toggle) toggle.setAttribute("aria-expanded", "false");
}

function initLanguageMenu() {
  const root = $("[data-lang-root]");
  if (!root) return;
  const toggle = $("[data-lang-toggle]", root);

  toggle.addEventListener("click", (event) => {
    event.stopPropagation();
    const open = root.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  $$("[data-lang]", root).forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.getAttribute("data-lang")));
  });

  document.addEventListener("click", (event) => {
    if (!root.contains(event.target)) closeLanguageMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeLanguageMenu();
  });
}

/* Mobile navigation ------------------------------------------------------- */
function initMobileNav() {
  const toggle = $("[data-nav-toggle]");
  const menu = $("[data-mobile-menu]");
  if (!toggle || !menu) return;

  const close = () => {
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  $$("a", menu).forEach((link) => link.addEventListener("click", close));

  window.addEventListener("resize", () => {
    if (window.innerWidth > 920) close();
  });
}

/* Sticky nav shading ------------------------------------------------------ */
function initNavShading() {
  const nav = $("[data-nav]");
  if (!nav) return;

  const update = () => nav.classList.toggle("is-scrolled", window.scrollY > 6);
  update();
  window.addEventListener("scroll", update, { passive: true });
}

/* Build target explorer --------------------------------------------------- */
function renderTarget(name) {
  const target = TARGETS[name];
  if (!target) return;
  currentTarget = name;
  const dict = I18N[currentLang] || I18N.en;
  const panel = $('[role="tabpanel"]');
  if (!panel) return;

  const nameEl = $("[data-target-name]", panel);
  const badgeEl = $("[data-target-badge]", panel);
  const descEl = $("[data-target-desc]", panel);
  const sizeEl = $("[data-target-size]", panel);
  const modeEl = $("[data-target-mode]", panel);
  const cmdEl = $("[data-target-cmd]", panel);
  const outputEl = $("[data-target-output]", panel);

  if (nameEl) nameEl.textContent = name.toUpperCase();
  if (badgeEl) badgeEl.textContent = dict[target.badge];
  if (descEl) descEl.textContent = dict[target.desc];
  if (sizeEl) sizeEl.textContent = dict[target.size];
  if (modeEl) modeEl.textContent = dict[target.mode];
  if (cmdEl) cmdEl.textContent = target.cmd;
  if (outputEl) outputEl.textContent = target.output;

  $$(".target-tab").forEach((tab) => {
    tab.setAttribute("aria-selected", String(tab.getAttribute("data-target") === name));
  });
}

function initTargetExplorer() {
  $$(".target-tab").forEach((tab) => {
    tab.addEventListener("click", () => renderTarget(tab.getAttribute("data-target")));
  });
  renderTarget(currentTarget);
}

/* Copy buttons ------------------------------------------------------------ */
async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  document.execCommand("copy");
  document.body.removeChild(area);
}

function initCopyButtons() {
  $$("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const box = btn.closest(".cmd-box");
      const code = box ? $("code", box) : null;
      if (!code) return;
      try {
        await copyText(code.textContent);
        btn.classList.add("copied");
        window.setTimeout(() => btn.classList.remove("copied"), 1600);
      } catch (error) {
        console.warn("Copy failed", error);
      }
    });
  });
}

/* Reveal on scroll -------------------------------------------------------- */
function initReveal() {
  const elements = $$("[data-reveal]");
  if (!elements.length) return;

  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

/* Emulator modal ---------------------------------------------------------- */
function initPlayer() {
  const dialog = $("#player");
  const frame = $("#player-frame");
  const loader = $("[data-player-loader]");
  if (!dialog || !frame) return;

  const supportsDialog = typeof dialog.showModal === "function";
  let wasPlaying = false;

  const open = (event) => {
    if (!supportsDialog) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();

    if (!dialog.open) {
      document.body.style.overflow = "hidden";
      if (loader) loader.classList.remove("is-hidden");
      dialog.showModal();
      wasPlaying = true;
      frame.src = frame.getAttribute("data-src") || "demo.html";
    }
  };

  $$("[data-play]").forEach((trigger) => {
    trigger.addEventListener("click", open);
  });

  frame.addEventListener("load", () => {
    if (wasPlaying && loader) loader.classList.add("is-hidden");
  });

  const close = () => {
    if (dialog.open) dialog.close();
  };

  $$("[data-close-player]").forEach((btn) => btn.addEventListener("click", close));

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) close();
  });

  dialog.addEventListener("close", () => {
    wasPlaying = false;
    document.body.style.overflow = "";
    frame.src = "about:blank";
    if (loader) loader.classList.remove("is-hidden");
  });
}

/* Boot -------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  applyLanguage(detectLanguage());
  initLanguageMenu();
  initMobileNav();
  initNavShading();
  initTargetExplorer();
  initCopyButtons();
  initReveal();
  initPlayer();
});
