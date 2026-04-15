// GraphCanvas.jsx
// Pure canvas renderer — no D3, no SVG overhead
// Handles: drawing, hit detection, mouse/touch events

import { useEffect, useRef, useCallback } from "react";
import { GROUP_COLORS } from "../constants/colors";

export function getNodeColor(node) {
  if (node.group === "domain") return node.color;
  return GROUP_COLORS[node.group] || "#8899aa";
}

function drawFrame(ctx, sim, state) {
  const { pan, zoom, hoveredId, filter } = state;
  const W = ctx.canvas.width;
  const H = ctx.canvas.height;

  ctx.clearRect(0, 0, W, H);

  // Background
  ctx.fillStyle = "#080c12";
  ctx.fillRect(0, 0, W, H);

  // Grid dots
  const gs = 28 * zoom;
  const ox = ((pan.x % gs) + gs) % gs;
  const oy = ((pan.y % gs) + gs) % gs;
  ctx.fillStyle = "#141c2a";
  for (let x = ox; x < W; x += gs) {
    for (let y = oy; y < H; y += gs) {
      ctx.beginPath();
      ctx.arc(x, y, 0.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Apply pan + zoom transform (centered)
  ctx.save();
  ctx.translate(W / 2 + pan.x, H / 2 + pan.y);
  ctx.scale(zoom, zoom);
  const offX = W / 2;
  const offY = H / 2;

  const isVisible = (n) =>
    filter === "all" ||
    n.group === "root" ||
    n.group === "domain" ||
    n.group === filter ||
    (filter === "goal" && n.group === "project");

  // ── Edges ────────────────────────────────────────────────────────────────
  for (const e of sim.edges) {
    const visible = isVisible(e.source) && isVisible(e.target);
    const alpha   = visible ? 0.35 : 0.04;
    const col     = getNodeColor(e.target);
    ctx.strokeStyle = col + Math.round(alpha * 255).toString(16).padStart(2, "0");
    const isRootEdge = e.source.group === "root" || e.target.group === "goal";
    ctx.lineWidth = isRootEdge ? 1.5 : 0.8;
    ctx.beginPath();
    ctx.moveTo(e.source.x - offX, e.source.y - offY);
    ctx.lineTo(e.target.x - offX, e.target.y - offY);
    ctx.stroke();
  }

  // ── Nodes ────────────────────────────────────────────────────────────────
  for (const n of sim.nodes) {
    const visible = isVisible(n);
    const col     = getNodeColor(n);
    const isHov   = n.id === hoveredId;

    ctx.globalAlpha = visible ? 1 : 0.08;

    // Glow halo
    if (visible) {
      const glowR = n.r * (isHov ? 3.2 : 2.2);
      const glow  = ctx.createRadialGradient(
        n.x - offX, n.y - offY, 0,
        n.x - offX, n.y - offY, glowR
      );
      glow.addColorStop(0, col + "44");
      glow.addColorStop(1, col + "00");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(n.x - offX, n.y - offY, glowR, 0, Math.PI * 2);
      ctx.fill();
    }

    // Circle body
    const radius = n.r * (isHov ? 1.12 : 1);
    ctx.fillStyle   = n.group === "root" ? "#ffffff" : col + "22";
    ctx.strokeStyle = col;
    ctx.lineWidth   = isHov ? 2 : 1.5;
    ctx.beginPath();
    ctx.arc(n.x - offX, n.y - offY, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Label
    ctx.fillStyle = n.group === "root" ? "#080c12" : col;
    const isBold  = n.group === "root" || n.group === "domain";
    const fSize   = Math.max(7, n.r * 0.52);
    ctx.font      = `${isBold ? "bold " : ""}${fSize}px 'SF Mono','Courier New',monospace`;
    ctx.textAlign = "center";
    const lines   = n.label.split("\n");
    const lineH   = Math.max(8.5, n.r * 0.58);
    lines.forEach((line, i) => {
      const yOff = (i - (lines.length - 1) / 2) * lineH;
      ctx.fillText(line, n.x - offX, n.y - offY + yOff + 0.5);
    });

    ctx.globalAlpha = 1;
  }

  ctx.restore();
}

// ── Component ────────────────────────────────────────────────────────────────
export default function GraphCanvas({ sim, onHover, filter }) {
  const canvasRef  = useRef(null);
  const stateRef   = useRef({ pan: { x: 0, y: 0 }, zoom: 1, hoveredId: null, filter: "all" });
  const dragRef    = useRef({ panning: false, pinned: null, lastX: 0, lastY: 0 });
  const touchRef   = useRef({ pinned: null, lastX: 0, lastY: 0, lastDist: 0 });

  // Sync filter to ref so draw loop reads it without re-subscribing
  useEffect(() => { stateRef.current.filter = filter; }, [filter]);

  // Draw loop
  useEffect(() => {
    if (!sim) return;
    const canvas = canvasRef.current;
    const ctx    = canvas.getContext("2d");
    let rafId;

    const loop = () => {
      sim.tick();
      drawFrame(ctx, sim, stateRef.current);
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [sim]);

  // Resize observer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ro = new ResizeObserver(() => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    });
    ro.observe(canvas);
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    return () => ro.disconnect();
  }, []);

  // ── Coordinate helpers ────────────────────────────────────────────────────
  const toWorld = useCallback((cx, cy) => {
    const canvas = canvasRef.current;
    const rect   = canvas.getBoundingClientRect();
    const { pan, zoom } = stateRef.current;
    const W = canvas.width, H = canvas.height;
    return {
      x: (cx - rect.left - W / 2 - pan.x) / zoom + W / 2,
      y: (cy - rect.top  - H / 2 - pan.y) / zoom + H / 2,
    };
  }, []);

  const hitTest = useCallback((wx, wy) => {
    if (!sim) return null;
    return sim.nodes.find(n => Math.hypot(n.x - wx, n.y - wy) < n.r * 1.6);
  }, [sim]);

  // ── Mouse events ──────────────────────────────────────────────────────────
  const onMouseMove = useCallback(e => {
    const dr = dragRef.current;
    const { x, y } = toWorld(e.clientX, e.clientY);
    const hit = hitTest(x, y);
    stateRef.current.hoveredId = hit?.id || null;
    onHover(hit || null);
    canvasRef.current.style.cursor = hit ? "pointer" : dr.pinned ? "grabbing" : "grab";

    if (dr.pinned) {
      dr.pinned.x = x; dr.pinned.y = y;
      dr.pinned.vx = 0; dr.pinned.vy = 0;
    } else if (dr.panning) {
      stateRef.current.pan.x += e.clientX - dr.lastX;
      stateRef.current.pan.y += e.clientY - dr.lastY;
    }
    dr.lastX = e.clientX;
    dr.lastY = e.clientY;
  }, [toWorld, hitTest, onHover]);

  const onMouseDown = useCallback(e => {
    const dr = dragRef.current;
    const { x, y } = toWorld(e.clientX, e.clientY);
    const hit = hitTest(x, y);
    if (hit) {
      dr.pinned = hit;
      sim?.setPinned(hit);
      sim?.reheat(0.3);
    } else {
      dr.panning = true;
    }
    dr.lastX = e.clientX;
    dr.lastY = e.clientY;
  }, [toWorld, hitTest, sim]);

  const onMouseUp = useCallback(() => {
    dragRef.current.panning = false;
    if (dragRef.current.pinned) {
      sim?.setPinned(null);
      dragRef.current.pinned = null;
    }
  }, [sim]);

  const onWheel = useCallback(e => {
    e.preventDefault();
    const factor = e.deltaY > 0 ? 0.9 : 1.1;
    stateRef.current.zoom = Math.max(0.3, Math.min(3, stateRef.current.zoom * factor));
  }, []);

  // ── Touch events ──────────────────────────────────────────────────────────
  const onTouchStart = useCallback(e => {
    const tr = touchRef.current;
    if (e.touches.length === 1) {
      const t = e.touches[0];
      const { x, y } = toWorld(t.clientX, t.clientY);
      const hit = hitTest(x, y);
      if (hit) { tr.pinned = hit; sim?.setPinned(hit); sim?.reheat(0.4); }
      tr.lastX = t.clientX; tr.lastY = t.clientY;
    } else if (e.touches.length === 2) {
      tr.lastDist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
    }
  }, [toWorld, hitTest, sim]);

  const onTouchMove = useCallback(e => {
    e.preventDefault();
    const tr = touchRef.current;
    if (e.touches.length === 1) {
      const t = e.touches[0];
      if (tr.pinned) {
        const { x, y } = toWorld(t.clientX, t.clientY);
        tr.pinned.x = x; tr.pinned.y = y;
        tr.pinned.vx = 0; tr.pinned.vy = 0;
      } else {
        stateRef.current.pan.x += t.clientX - tr.lastX;
        stateRef.current.pan.y += t.clientY - tr.lastY;
      }
      tr.lastX = t.clientX; tr.lastY = t.clientY;
    } else if (e.touches.length === 2) {
      const d = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      stateRef.current.zoom = Math.max(0.3, Math.min(3, stateRef.current.zoom * (d / tr.lastDist)));
      tr.lastDist = d;
    }
  }, [toWorld, sim]);

  const onTouchEnd = useCallback(() => {
    if (touchRef.current.pinned) {
      sim?.setPinned(null);
      sim?.reheat(0.4);
      touchRef.current.pinned = null;
    }
  }, [sim]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: "100%", height: "100%", display: "block", touchAction: "none" }}
      onMouseMove={onMouseMove}
      onMouseDown={onMouseDown}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
      onWheel={onWheel}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    />
  );
}
