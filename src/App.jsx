// App.jsx — orchestrates everything, no business logic here
import { useState, useEffect, useRef } from "react";
import { NODES }  from "./data/nodes";
import { EDGES }  from "./data/edges";
import { createSimulation } from "./hooks/useForceSimulation";
import GraphCanvas from "./components/GraphCanvas";
import Tooltip     from "./components/Tooltip";
import Header      from "./components/Header";

export default function App() {
  const [sim,     setSim]     = useState(null);
  const [hovered, setHovered] = useState(null);
  const [filter,  setFilter]  = useState("all");
  const simRef = useRef(null);

  // Init simulation once on mount
  useEffect(() => {
    // Use a temp canvas to get real dimensions
    const W = window.innerWidth;
    const H = window.innerHeight;
    const nodes = NODES.map(n => ({ ...n })); // clone so sim owns its state
    const simulation = createSimulation(nodes, EDGES, W, H);
    simRef.current = simulation;
    setSim(simulation);
  }, []);

  const handleReset = () => {
    simRef.current?.reheat(1.0);
  };

  return (
    <div style={{
      height:        "100vh",
      background:    "#080c12",
      display:       "flex",
      flexDirection: "column",
      fontFamily:    "'SF Mono','Courier New',monospace",
      overflow:      "hidden",
    }}>
      <Header
        nodeCount={NODES.length}
        edgeCount={EDGES.length}
        filter={filter}
        onFilterChange={setFilter}
        onReset={handleReset}
      />

      {/* Graph area */}
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>

        {/* Legend */}
        <div style={{ position: "absolute", top: 10, left: 10, display: "flex", flexDirection: "column", gap: 4, zIndex: 5 }}>
          {[
            ["#34d399", "Mastered"],
            ["#60a5fa", "Learning"],
            ["#fbbf24", "Exploring"],
            ["#c084fc", "Goal"],
            ["#fb923c", "Project"],
          ].map(([color, label]) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 8, color: "#4a5570" }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: color, flexShrink: 0 }} />
              {label}
            </div>
          ))}
        </div>

        {sim && (
          <GraphCanvas
            sim={sim}
            filter={filter}
            onHover={setHovered}
          />
        )}

        <Tooltip node={hovered} />
      </div>
    </div>
  );
}
