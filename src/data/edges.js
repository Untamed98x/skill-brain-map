// Each edge is [source_id, target_id]
// To add a new connection: just append a new array here

export const EDGES = [
  // root → domains
  ["fauzy", "data"],
  ["fauzy", "dev"],
  ["fauzy", "accounting"],
  ["fauzy", "banking"],
  ["fauzy", "softskill"],
  ["fauzy", "brand"],

  // data analysis children
  ["data", "excel"],
  ["data", "sheets"],
  ["data", "python"],
  ["data", "sql"],
  ["data", "viz"],
  ["data", "bi"],
  ["data", "ml"],

  // dev children
  ["dev", "react"],
  ["dev", "js"],
  ["dev", "htmlcss"],
  ["dev", "vba"],
  ["dev", "git"],

  // accounting children
  ["accounting", "doubleentry"],
  ["accounting", "pajak"],

  // banking children
  ["banking", "rm"],
  ["banking", "retensi"],
  ["banking", "exitplan"],

  // softskill children
  ["softskill", "secondbrain"],
  ["softskill", "productivity"],
  ["softskill", "strat"],

  // brand children
  ["brand", "linkedin"],
  ["brand", "portfolio"],

  // cross-skill connections (the interesting ones)
  ["excel",      "vba"],        // Excel spawned VBA knowledge
  ["js",         "react"],      // JS is the foundation of React
  ["react",      "pfinance"],   // React used in Finance Dashboard
  ["sheets",     "pfinance"],   // Sheets is the DB of Finance Dashboard
  ["accounting", "pfinance"],   // Accounting logic inside Finance Dashboard
  ["python",     "pts"],        // Python → Time Series project
  ["bi",         "pumkm"],      // BI target → UMKM BI project
  ["dev",        "pbonsai"],    // Dev skills → Bonsai Tracker
  ["strat",      "exitplan"],   // Strategic thinking → career exit plan

  // → goals
  ["data",     "goalda"],
  ["python",   "goalda"],
  ["bi",       "goalda"],
  ["sql",      "goalda"],
  ["pfinance", "goalda"],
  ["strat",    "goalba"],
  ["goalda",   "goalba"],
  ["bi",       "goalba"],
  ["banking",  "goalba"],       // banking domain insight → Business Analyst
];
