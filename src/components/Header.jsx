// Header.jsx
import { CAREER_PATH } from "../constants/colors";

const FILTER_OPTIONS = [
  { key: "all",       label: "All"  },
  { key: "mastered",  label: "✅ Mastered"  },
  { key: "learning",  label: "🔄 Learning"  },
  { key: "exploring", label: "🔍 Exploring" },
  { key: "goal",      label: "🎯 Goal + Project" },
];

export default function Header({ nodeCount, edgeCount, filter, onFilterChange, onReset }) {
  return (
    <div style={{
      padding:       "10px 14px",
      borderBottom:  "1px solid #1a2235",
      background:    "#0b0e16",
      flexShrink:    0,
      zIndex:        10,
    }}>
      {/* Top row */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
        <div>
          <div style={{ color: "#fff", fontSize: 13, fontWeight: 800, letterSpacing: -0.5 }}>
            🧠 Skill Brain Map
          </div>
          <div style={{ color: "#3d4f6b", fontSize: 8, textTransform: "uppercase", letterSpacing: 1.2, marginTop: 1 }}>
            {nodeCount} nodes · {edgeCount} connections · drag · pinch zoom
          </div>
        </div>
        <button onClick={onReset} style={{
          background:   "#0f1520",
          border:       "1px solid #1a2235",
          color:        "#6b7f99",
          borderRadius: 6,
          padding:      "5px 10px",
          fontSize:     10,
          cursor:       "pointer",
          fontFamily:   "inherit",
        }}>
          ⟳ Reset
        </button>
      </div>

      {/* Career path */}
      <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 9, marginBottom: 8 }}>
        {CAREER_PATH.map((step, i) => (
          <span key={step.label} style={{ display: "flex", alignItems: "center", gap: 5 }}>
            {i > 0 && <span style={{ color: "#2a3a55" }}>▶</span>}
            <span style={{ color: step.color }}>{step.label}</span>
          </span>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 4, flexWrap: "nowrap", overflowX: "auto", paddingBottom: 2 }}>
        {FILTER_OPTIONS.map(f => (
          <button key={f.key} onClick={() => onFilterChange(f.key)} style={{
            padding:      "3px 10px",
            borderRadius: 20,
            whiteSpace:   "nowrap",
            flexShrink:   0,
            border:       `1px solid ${filter === f.key ? "#334" : "transparent"}`,
            background:   filter === f.key ? "#1a2235" : "transparent",
            color:        filter === f.key ? "#c9d1e0" : "#3d4f6b",
            fontSize:     9,
            fontFamily:   "inherit",
            cursor:       "pointer",
          }}>
            {f.label}
          </button>
        ))}
      </div>
    </div>
  );
}
