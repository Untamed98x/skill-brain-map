// Tooltip.jsx
import { STATUS_META } from "../constants/colors";
import { getNodeColor } from "./GraphCanvas";

export default function Tooltip({ node }) {
  if (!node) return null;
  const color = getNodeColor(node);
  const meta  = STATUS_META[node.group];

  return (
    <div style={{
      position:    "absolute",
      bottom:      16,
      left:        "50%",
      transform:   "translateX(-50%)",
      background:  "#0f1520",
      border:      `1px solid ${color}44`,
      borderRadius: 10,
      padding:     "10px 14px",
      width:       "calc(100% - 32px)",
      maxWidth:    320,
      boxShadow:   `0 0 24px ${color}22`,
      pointerEvents: "none",
      zIndex:      10,
    }}>
      <div style={{ color: "#fff", fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
        {node.label.replace("\n", " ")}
      </div>
      <div style={{ color: "#6b7f99", fontSize: 10, lineHeight: 1.5, marginBottom: 6 }}>
        {node.desc}
      </div>
      {meta && (
        <span style={{
          fontSize:        9,
          padding:         "2px 8px",
          borderRadius:    20,
          textTransform:   "uppercase",
          letterSpacing:   0.5,
          background:      color + "20",
          color:           color,
          border:          `1px solid ${color}40`,
        }}>
          {meta.label}
        </span>
      )}
    </div>
  );
}
