// All nodes for the skill brain map
// group: root | domain | mastered | learning | exploring | goal | project
// color: only for domain nodes (overrides group color)

export const NODES = [
  // ── ROOT ──────────────────────────────────────────────────────────────────
  {
    id:    "fauzy",
    label: "Fauzy",
    group: "root",
    r:     22,
    desc:  "Admin Support → Data Analyst. Self-taught builder & analyst.",
  },

  // ── DOMAINS ───────────────────────────────────────────────────────────────
  { id: "data",       label: "Data\nAnalysis",  group: "domain", r: 18, color: "#60a5fa", desc: "Jalur transisi utama ke karier Data Analyst." },
  { id: "dev",        label: "Dev &\nCoding",   group: "domain", r: 18, color: "#fb923c", desc: "Self-taught developer. Build tools dari nol." },
  { id: "accounting", label: "Accounting",      group: "domain", r: 18, color: "#34d399", desc: "Double-entry bookkeeping, implemented di Finance Dashboard." },
  { id: "banking",    label: "Banking",         group: "domain", r: 18, color: "#f87171", desc: "Insider view ekosistem bank digital & digital RM." },
  { id: "softskill",  label: "Soft\nSkills",    group: "domain", r: 18, color: "#c084fc", desc: "Fondasi berpikir. Second brain & strategic thinking." },
  { id: "brand",      label: "Personal\nBrand", group: "domain", r: 16, color: "#fbbf24", desc: "Identitas online sebagai analyst. LinkedIn & portfolio." },

  // ── DATA ANALYSIS ─────────────────────────────────────────────────────────
  { id: "excel",       label: "Excel +\nVBA",    group: "mastered",  r: 11, desc: "Advanced Excel & VBA automasi. Skill pertama serius." },
  { id: "sheets",      label: "G.Sheets\n+ GAS", group: "mastered",  r: 11, desc: "Apps Script v4.0 backend CRUD. 6-sheet architecture." },
  { id: "python",      label: "Python",          group: "learning",  r: 13, desc: "Pandas, NumPy, Matplotlib, Seaborn, Scikit-learn." },
  { id: "sql",         label: "SQL",             group: "learning",  r: 11, desc: "Query, filtering, aggregasi — bahasa BA sehari-hari." },
  { id: "viz",         label: "Dataviz",         group: "learning",  r: 11, desc: "Recharts, Matplotlib, Folium map, chart storytelling." },
  { id: "bi",          label: "Business\nIntel", group: "goal",      r: 12, desc: "🎯 UMKM BI Dashboard, KPI tracking, executive reporting." },
  { id: "ml",          label: "ML\nBasics",      group: "exploring", r: 10, desc: "Time Series Forecasting, Decision Tree, Logistic Reg." },

  // ── DEV & CODING ─────────────────────────────────────────────────────────
  { id: "react",   label: "React 18",      group: "learning",  r: 12, desc: "Hooks, Vite, Tailwind. Finance Dashboard = proyek utama." },
  { id: "js",      label: "JavaScript",   group: "learning",  r: 11, desc: "ES6+. Logic dashboard, async/await, event handling." },
  { id: "htmlcss", label: "HTML/CSS",     group: "mastered",  r: 10, desc: "Semantic HTML, Tailwind utility-first." },
  { id: "vba",     label: "VBA",          group: "mastered",  r: 10, desc: "Automasi Excel untuk kebutuhan bank." },
  { id: "git",     label: "Git &\nGitHub",group: "learning",  r: 10, desc: "Version control, portfolio repo, git submodule." },

  // ── ACCOUNTING ────────────────────────────────────────────────────────────
  { id: "doubleentry", label: "Double\nEntry", group: "mastered", r: 11, desc: "COA, Jurnal Umum, Buku Besar, Lapkeu — built sendiri." },
  { id: "pajak",       label: "Pajak ID",      group: "learning", r: 10, desc: "PPh 21 progressive, PPh Final 0.5% UMKM." },

  // ── BANKING ───────────────────────────────────────────────────────────────
  { id: "rm",       label: "Digital\nRM",   group: "mastered",  r: 11, desc: "Cluster Prime, workflow RM digital, pola nasabah." },
  { id: "retensi",  label: "Retensi",       group: "mastered",  r: 10, desc: "Analisis pola retensi & inefisiensi tim." },
  { id: "exitplan", label: "Exit\nPlan",    group: "learning",  r: 10, desc: "Roadmap: Build → Publikasi → Apply → Interview Ready." },

  // ── SOFT SKILLS ───────────────────────────────────────────────────────────
  { id: "secondbrain",  label: "Second\nBrain",   group: "mastered", r: 12, desc: "Notion system untuk cognitive offloading & knowledge mgmt." },
  { id: "productivity", label: "Produk-\ntivity", group: "mastered", r: 10, desc: "Template harian, weekly review, SOP pribadi." },
  { id: "strat",        label: "Strategic\nThink",group: "learning", r: 11, desc: "Berpikir jangka panjang, exit plan karier." },

  // ── BRAND ─────────────────────────────────────────────────────────────────
  { id: "linkedin",  label: "LinkedIn",  group: "exploring", r: 10, desc: "Narasi karier sebagai Data Analyst." },
  { id: "portfolio", label: "Portfolio", group: "learning",  r: 10, desc: "GitHub projects, Surfing Whale website." },

  // ── PROJECTS ──────────────────────────────────────────────────────────────
  { id: "pfinance", label: "Finance\nDash",   group: "project", r: 13, desc: "🚀 React + GSheets + Accounting. Sprint 3 ✅ Done." },
  { id: "pbonsai",  label: "Bonsai\nTracker", group: "project", r: 11, desc: "🚀 Plant tracker app. QR scan + growth log." },
  { id: "pts",      label: "Time\nSeries",    group: "project", r: 11, desc: "🚀 Python forecasting. 30-day roadmap selesai ✅." },
  { id: "pumkm",    label: "UMKM BI",         group: "project", r: 11, desc: "🚀 BI Dashboard UMKM. KPI + Revenue + Growth." },

  // ── GOALS ────────────────────────────────────────────────────────────────
  { id: "goalda", label: "Data\nAnalyst",    group: "goal", r: 18, desc: "🎯 TARGET UTAMA. Semua skill mengarah ke sini." },
  { id: "goalba", label: "Business\nAnalyst",group: "goal", r: 16, desc: "🎯 TARGET LANJUT. Strategist + data mindset." },
];
