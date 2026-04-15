// useForceSimulation.js
// Physics engine for the graph — force-directed layout like Obsidian

export function createSimulation(nodes, edgePairs, canvasWidth, canvasHeight) {
  const CX = canvasWidth  / 2;
  const CY = canvasHeight / 2;

  // Initialize positions in a tight cluster around center
  nodes.forEach(n => {
    const angle = Math.random() * Math.PI * 2;
    const dist  = 20 + Math.random() * 60;
    n.x  = CX + Math.cos(angle) * dist;
    n.y  = CY + Math.sin(angle) * dist;
    n.vx = (Math.random() - 0.5) * 2;
    n.vy = (Math.random() - 0.5) * 2;
  });

  // Build edge objects from id pairs
  const edges = edgePairs
    .map(([sid, tid]) => ({
      source: nodes.find(n => n.id === sid),
      target: nodes.find(n => n.id === tid),
    }))
    .filter(e => e.source && e.target);

  let alpha  = 1.0;
  let pinned = null;

  // ── Config ────────────────────────────────────────────────────────────────
  const CONFIG = {
    alphaDecay:      0.98,   // how fast the sim cools down
    alphaMin:        0.001,
    repulsionMin:    4.0,    // multiplier of (ri + rj) for min distance
    repulsionStr:    0.5,    // repulsion force strength
    attractionStr:   0.06,   // edge spring strength
    gravity:         0.004,  // pull toward center
    friction:        0.85,   // velocity damping per tick

    // ideal edge lengths by node type
    edgeLength: (source, target) => {
      if (source.group === "root" || target.group === "root") return 130;
      if (target.group === "goal" || source.group === "goal") return 110;
      if (source.group === "domain" || target.group === "domain") return 90;
      return 70;
    },
  };

  // ── Single tick of physics ────────────────────────────────────────────────
  function tick() {
    if (alpha < CONFIG.alphaMin) return;
    alpha *= CONFIG.alphaDecay;

    // Node–node repulsion (O(n²) — acceptable for <50 nodes)
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        let dx = b.x - a.x || 0.01;
        let dy = b.y - a.y || 0.01;
        const dist   = Math.sqrt(dx * dx + dy * dy) || 1;
        const minDst = (a.r + b.r) * CONFIG.repulsionMin;
        if (dist < minDst) {
          const f = (minDst - dist) / dist * CONFIG.repulsionStr;
          a.vx -= dx * f;  a.vy -= dy * f;
          b.vx += dx * f;  b.vy += dy * f;
        }
      }
    }

    // Edge spring attraction
    for (const e of edges) {
      const dx = e.target.x - e.source.x;
      const dy = e.target.y - e.source.y;
      const dist  = Math.sqrt(dx * dx + dy * dy) || 1;
      const ideal = CONFIG.edgeLength(e.source, e.target);
      const f     = (dist - ideal) / dist * CONFIG.attractionStr;
      e.source.vx += dx * f;  e.source.vy += dy * f;
      e.target.vx -= dx * f;  e.target.vy -= dy * f;
    }

    // Gravity + friction + integrate position
    for (const n of nodes) {
      if (n === pinned) { n.vx = 0; n.vy = 0; continue; }
      n.vx += (CX - n.x) * CONFIG.gravity;
      n.vy += (CY - n.y) * CONFIG.gravity;
      n.vx *= CONFIG.friction;
      n.vy *= CONFIG.friction;
      n.x  += n.vx;
      n.y  += n.vy;
    }
  }

  return {
    nodes,
    edges,
    tick,
    reheat:    (a = 0.4) => { alpha = a; },
    setPinned: (node)    => { pinned = node; },
  };
}
