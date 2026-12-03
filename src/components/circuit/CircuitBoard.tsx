"use client";

import React, { useEffect, useRef } from "react";

interface Point {
  x: number;
  y: number;
}

interface ComponentNode {
  id: string;
  x: number; // in pixels
  y: number;
  width: number;
  height: number;
  type: "cpu" | "choke" | "ic-qfp" | "ic-soic" | "via-ring" | "power-cell" | "capacitor" | "pcie-slot" | "led-matrix" | "smd-cluster";
  label?: string;
  active: number;
  targetActive: number;
  connectedTraceIds: string[];
}

interface TracePath {
  id: string;
  points: Point[];
  isPower: boolean;
  active: number;
  pulseProgress: number; // -1 if idle, 0 to 1 if active
  pulseSpeed: number;
  sourceNodeId: string;
  targetNodeId: string;
  tier?: number;
}

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
}

// Deterministic pseudo-random generator for continuous, non-repeating generation
function createPRNG(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function CircuitBoard() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rawCtx = canvas.getContext("2d", { alpha: false });
    if (!rawCtx) return;
    const ctx: CanvasRenderingContext2D = rawCtx;

    let animationFrameId: number;
    let width = 0;
    let height = 0;

    // Mouse coordinates with smooth easing
    const mouse = {
      x: -1000,
      y: -1000,
      targetX: -1000,
      targetY: -1000,
      radius: 240, // Interactive light-up radius
      isHovered: false,
    };

    let nodes: ComponentNode[] = [];
    let traces: TracePath[] = [];
    const sparks: SparkParticle[] = [];
    let lastAmbientPulse = Date.now();

    // =========================================================================
    // PROCEDURAL MOTHERBOARD GENERATOR (Zero repetition across infinite height)
    // =========================================================================
    function generateBoard(boardW: number, boardH: number) {
      nodes = [];
      traces = [];

      // Grid-aligned modular zones
      const sectionHeight = Math.max(750, window.innerHeight);
      const totalSections = Math.max(1, Math.ceil(boardH / sectionHeight));

      for (let sIdx = 0; sIdx < totalSections; sIdx++) {
        const rand = createPRNG(42 + sIdx * 997);
        const secY = sIdx * sectionHeight;

        // TIER A, B, C variations so that as the page extends, every section has a unique architecture
        const variant = sIdx % 3;

        if (variant === 0) {
          // --- ARCHITECTURE 1: MAIN NEURAL PROCESSOR HUB (Matches Reference Image) ---

          // 1. Central CPU (Z 900)
          const cpuX = boardW * 0.60;
          const cpuY = secY + sectionHeight * 0.48;
          nodes.push({
            id: `cpu-${sIdx}`,
            x: cpuX,
            y: cpuY,
            width: 130,
            height: 150,
            type: "cpu",
            label: "Z 900",
            active: 0,
            targetActive: 0,
            connectedTraceIds: [],
          });

          // 2. Chokes & Inductors (Shielded black cubes above CPU)
          nodes.push({
            id: `choke-1-${sIdx}`,
            x: cpuX - 120,
            y: cpuY - 140,
            width: 44,
            height: 44,
            type: "choke",
            active: 0,
            targetActive: 0,
            connectedTraceIds: [],
          });
          nodes.push({
            id: `choke-2-${sIdx}`,
            x: cpuX - 65,
            y: cpuY - 140,
            width: 44,
            height: 44,
            type: "choke",
            active: 0,
            targetActive: 0,
            connectedTraceIds: [],
          });

          // 3. Top-Left High-Power Glowing Ring Via
          const ringX = boardW * 0.055;
          const ringY = secY + sectionHeight * 0.18;
          nodes.push({
            id: `ring-${sIdx}`,
            x: ringX,
            y: ringY,
            width: 50,
            height: 50,
            type: "via-ring",
            active: 0,
            targetActive: 0,
            connectedTraceIds: [],
          });

          // 4. Large IC (QFP with pin banks)
          const qfpX = boardW * 0.62;
          const qfpY = secY + sectionHeight * 0.22;
          nodes.push({
            id: `qfp-${sIdx}`,
            x: qfpX,
            y: qfpY,
            width: 100,
            height: 75,
            type: "ic-qfp",
            label: "D8F-01X",
            active: 0,
            targetActive: 0,
            connectedTraceIds: [],
          });

          // 5. Luminescent Power Cells (Bottom Right Glowing Blocks)
          const cellX = boardW * 0.86;
          const cellY = secY + sectionHeight * 0.88;
          nodes.push({
            id: `cell-${sIdx}`,
            x: cellX,
            y: cellY,
            width: 100,
            height: 48,
            type: "power-cell",
            active: 0,
            targetActive: 0,
            connectedTraceIds: [],
          });

          // 6. PCIe Slot on right
          nodes.push({
            id: `pcie-r-${sIdx}`,
            x: boardW * 0.88,
            y: secY + sectionHeight * 0.58,
            width: 160,
            height: 24,
            type: "pcie-slot",
            active: 0,
            targetActive: 0,
            connectedTraceIds: [],
          });

          // 7. Cylindrical Capacitors
          nodes.push({
            id: `cap-1-${sIdx}`,
            x: boardW * 0.12,
            y: secY + sectionHeight * 0.16,
            width: 32,
            height: 32,
            type: "capacitor",
            active: 0,
            targetActive: 0,
            connectedTraceIds: [],
          });

          // 8. Mid-Left Microcontroller & Ring
          nodes.push({
            id: `soic-left-${sIdx}`,
            x: boardW * 0.19,
            y: secY + sectionHeight * 0.70,
            width: 60,
            height: 60,
            type: "ic-soic",
            label: "C8051",
            active: 0,
            targetActive: 0,
            connectedTraceIds: [],
          });

          nodes.push({
            id: `ring-left-${sIdx}`,
            x: boardW * 0.20,
            y: secY + sectionHeight * 0.76,
            width: 40,
            height: 40,
            type: "via-ring",
            active: 0,
            targetActive: 0,
            connectedTraceIds: [],
          });

          // 9. LED Indicator Blocks
          nodes.push({
            id: `leds-${sIdx}`,
            x: boardW * 0.49,
            y: secY + sectionHeight * 0.64,
            width: 46,
            height: 40,
            type: "led-matrix",
            active: 0,
            targetActive: 0,
            connectedTraceIds: [],
          });

          // --- TRACE HIGHWAYS FOR TIER A ---
          // Main Red Loop around CPU
          traces.push({
            id: `tr-cpu-loop-${sIdx}`,
            tier: sIdx,
            isPower: true,
            active: 0,
            pulseProgress: -1,
            pulseSpeed: 0.018,
            sourceNodeId: `qfp-${sIdx}`,
            targetNodeId: `cpu-${sIdx}`,
            points: [
              { x: qfpX - 20, y: qfpY + 38 },
              { x: cpuX - 85, y: qfpY + 38 },
              { x: cpuX - 85, y: cpuY - 30 },
              { x: cpuX - 55, y: cpuY - 30 },
              { x: cpuX - 55, y: cpuY + 30 },
              { x: cpuX, y: cpuY + 30 },
            ],
          });

          // Top-Left Ring to Mid-Left Bus
          traces.push({
            id: `tr-ring-bus-${sIdx}`,
            tier: sIdx,
            isPower: true,
            active: 0,
            pulseProgress: -1,
            pulseSpeed: 0.02,
            sourceNodeId: `ring-${sIdx}`,
            targetNodeId: `soic-left-${sIdx}`,
            points: [
              { x: ringX, y: ringY + 25 },
              { x: ringX, y: ringY + 120 },
              { x: ringX + 35, y: ringY + 155 },
              { x: boardW * 0.15, y: ringY + 155 },
              { x: boardW * 0.15, y: secY + sectionHeight * 0.68 },
              { x: boardW * 0.19, y: secY + sectionHeight * 0.70 },
            ],
          });

          // CPU to Power Cells
          traces.push({
            id: `tr-cpu-cells-${sIdx}`,
            tier: sIdx,
            isPower: true,
            active: 0,
            pulseProgress: -1,
            pulseSpeed: 0.022,
            sourceNodeId: `cpu-${sIdx}`,
            targetNodeId: `cell-${sIdx}`,
            points: [
              { x: cpuX + 65, y: cpuY + 35 },
              { x: cpuX + 110, y: cpuY + 80 },
              { x: boardW * 0.76, y: cpuY + 80 },
              { x: boardW * 0.80, y: cpuY + 120 },
              { x: boardW * 0.80, y: cellY - 30 },
              { x: cellX - 45, y: cellY },
            ],
          });

          // Mid-Left Ring to Bottom
          traces.push({
            id: `tr-mid-bot-${sIdx}`,
            tier: sIdx,
            isPower: false,
            active: 0,
            pulseProgress: -1,
            pulseSpeed: 0.015,
            sourceNodeId: `ring-left-${sIdx}`,
            targetNodeId: `soic-left-${sIdx}`,
            points: [
              { x: boardW * 0.20, y: secY + sectionHeight * 0.76 },
              { x: boardW * 0.25, y: secY + sectionHeight * 0.81 },
              { x: boardW * 0.32, y: secY + sectionHeight * 0.81 },
              { x: boardW * 0.35, y: secY + sectionHeight * 0.84 },
              { x: boardW * 0.35, y: secY + sectionHeight * 0.94 },
            ],
          });
        } else if (variant === 1) {
          // --- ARCHITECTURE 2: MULTI-CHIP ACCELERATOR ARRAY (Variation) ---
          const c1X = boardW * 0.35;
          const c1Y = secY + sectionHeight * 0.45;

          nodes.push({
            id: `cpu-v2-${sIdx}`,
            x: c1X,
            y: c1Y,
            width: 120,
            height: 120,
            type: "cpu",
            label: "AI-COPROC",
            active: 0,
            targetActive: 0,
            connectedTraceIds: [],
          });

          const ring2X = boardW * 0.55;
          const ring2Y = secY + sectionHeight * 0.32;
          nodes.push({
            id: `ring-v2-${sIdx}`,
            x: ring2X,
            y: ring2Y,
            width: 52,
            height: 52,
            type: "via-ring",
            active: 0,
            targetActive: 0,
            connectedTraceIds: [],
          });

          nodes.push({
            id: `qfp-v2-${sIdx}`,
            x: boardW * 0.78,
            y: secY + sectionHeight * 0.35,
            width: 90,
            height: 70,
            type: "ic-qfp",
            label: "MEM-X",
            active: 0,
            targetActive: 0,
            connectedTraceIds: [],
          });

          nodes.push({
            id: `cell-v2-${sIdx}`,
            x: boardW * 0.16,
            y: secY + sectionHeight * 0.82,
            width: 90,
            height: 44,
            type: "power-cell",
            active: 0,
            targetActive: 0,
            connectedTraceIds: [],
          });

          nodes.push({
            id: `pcie-v2-${sIdx}`,
            x: boardW * 0.45,
            y: secY + sectionHeight * 0.72,
            width: 180,
            height: 24,
            type: "pcie-slot",
            active: 0,
            targetActive: 0,
            connectedTraceIds: [],
          });

          traces.push({
            id: `tr-v2-main-${sIdx}`,
            tier: sIdx,
            isPower: true,
            active: 0,
            pulseProgress: -1,
            pulseSpeed: 0.02,
            sourceNodeId: `ring-v2-${sIdx}`,
            targetNodeId: `cpu-v2-${sIdx}`,
            points: [
              { x: ring2X, y: ring2Y },
              { x: ring2X - 60, y: ring2Y + 40 },
              { x: c1X + 40, y: ring2Y + 40 },
              { x: c1X, y: c1Y },
            ],
          });
        } else {
          // --- ARCHITECTURE 3: DENSE LOGIC & POWER SWITCHBOARD (Variation) ---
          const c3X = boardW * 0.50;
          const c3Y = secY + sectionHeight * 0.50;

          nodes.push({
            id: `cpu-v3-${sIdx}`,
            x: c3X,
            y: c3Y,
            width: 140,
            height: 140,
            type: "cpu",
            label: "DATA-CORE",
            active: 0,
            targetActive: 0,
            connectedTraceIds: [],
          });

          nodes.push({
            id: `cell-v3-${sIdx}`,
            x: boardW * 0.78,
            y: secY + sectionHeight * 0.85,
            width: 100,
            height: 46,
            type: "power-cell",
            active: 0,
            targetActive: 0,
            connectedTraceIds: [],
          });

          nodes.push({
            id: `ring-v3-${sIdx}`,
            x: boardW * 0.82,
            y: secY + sectionHeight * 0.25,
            width: 44,
            height: 44,
            type: "via-ring",
            active: 0,
            targetActive: 0,
            connectedTraceIds: [],
          });

          traces.push({
            id: `tr-v3-power-${sIdx}`,
            tier: sIdx,
            isPower: true,
            active: 0,
            pulseProgress: -1,
            pulseSpeed: 0.022,
            sourceNodeId: `cpu-v3-${sIdx}`,
            targetNodeId: `cell-v3-${sIdx}`,
            points: [
              { x: c3X + 70, y: c3Y },
              { x: c3X + 110, y: c3Y + 40 },
              { x: boardW * 0.74, y: c3Y + 40 },
              { x: boardW * 0.78, y: secY + sectionHeight * 0.85 },
            ],
          });
        }
      }

      // Link trace IDs to connected nodes
      traces.forEach((tr) => {
        const src = nodes.find((n) => n.id === tr.sourceNodeId);
        const tgt = nodes.find((n) => n.id === tr.targetNodeId);
        if (src) src.connectedTraceIds.push(tr.id);
        if (tgt) tgt.connectedTraceIds.push(tr.id);
      });
    }

    // Distance from point to line segment
    function distToSegment(px: number, py: number, x1: number, y1: number, x2: number, y2: number) {
      const l2 = (x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1);
      if (l2 === 0) return Math.hypot(px - x1, py - y1);
      let t = ((px - x1) * (x2 - x1) + (py - y1) * (y2 - y1)) / l2;
      t = Math.max(0, Math.min(1, t));
      return Math.hypot(px - (x1 + t * (x2 - x1)), py - (y1 + t * (y2 - y1)));
    }

    // Resize handler (High-DPI Retina Rendering)
    function handleResize() {
      if (!canvas || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      width = rect.width;
      height = Math.max(window.innerHeight * 1.5, document.documentElement.scrollHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.scale(dpr, dpr);
      generateBoard(width, height);
    }

    window.addEventListener("resize", handleResize);
    handleResize();

    function onMouseMove(e: MouseEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
      mouse.isHovered = true;
    }

    function onMouseLeave() {
      mouse.isHovered = false;
      mouse.targetX = -1000;
      mouse.targetY = -1000;
    }

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);

    // Click triggers electrical discharge
    function onClick(e: MouseEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      traces.forEach((tr) => {
        let isNear = false;
        for (let i = 0; i < tr.points.length - 1; i++) {
          if (distToSegment(clickX, clickY, tr.points[i].x, tr.points[i].y, tr.points[i + 1].x, tr.points[i + 1].y) < 180) {
            isNear = true;
            break;
          }
        }
        if (isNear) {
          tr.pulseProgress = 0;
          tr.active = 1;

          for (let s = 0; s < 14; s++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 2 + Math.random() * 5;
            sparks.push({
              x: clickX,
              y: clickY,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed,
              life: 1,
              maxLife: 25 + Math.random() * 15,
              color: Math.random() > 0.4 ? "#ff4500" : "#ffba00",
            });
          }
        }
      });
    }

    window.addEventListener("click", onClick);

    // =========================================================================
    // PHOTOREALISTIC PROCEDURAL DRAWING PRIMITIVES
    // =========================================================================

    // 1. Draw Large Central CPU Processor (Z 900)
    function drawCpu(c: CanvasRenderingContext2D, node: ComponentNode) {
      const glow = node.active;
      const x = node.x - node.width / 2;
      const y = node.y - node.height / 2;
      const w = node.width;
      const h = node.height;

      c.save();
      // Outer drop shadow
      c.shadowColor = glow > 0.1 ? "rgba(255, 60, 0, 0.45)" : "rgba(0, 0, 0, 0.85)";
      c.shadowBlur = glow > 0.1 ? 30 * glow : 16;

      // Outer socket frame (dark metallic bracket)
      const gradFrame = c.createLinearGradient(x, y, x + w, y + h);
      gradFrame.addColorStop(0, "#22252c");
      gradFrame.addColorStop(0.5, "#181a20");
      gradFrame.addColorStop(1, "#121317");
      c.fillStyle = gradFrame;
      c.fillRect(x - 8, y - 8, w + 16, h + 16);

      // Gold/metallic corner mounting screws
      c.fillStyle = "#8a7545";
      c.fillRect(x - 5, y - 5, 4, 4);
      c.fillRect(x + w + 1, y - 5, 4, 4);
      c.fillRect(x - 5, y + h + 1, 4, 4);
      c.fillRect(x + w + 1, y + h + 1, 4, 4);

      // Beveled Heat Spreader Body (Dark Matte Brushed Graphite)
      const gradBody = c.createLinearGradient(x, y, x, y + h);
      gradBody.addColorStop(0, "#1e2026");
      gradBody.addColorStop(0.3, "#16181d");
      gradBody.addColorStop(1, "#0f1013");
      c.fillStyle = gradBody;
      c.fillRect(x, y, w, h);

      // 3D Bevel Chamfer Highlight
      c.strokeStyle = glow > 0.1 ? `rgba(255, 100, 0, ${0.5 + glow * 0.5})` : "#333742";
      c.lineWidth = 1.8;
      c.strokeRect(x, y, w, h);

      // Inner heat sink plate
      c.fillStyle = "#121418";
      c.fillRect(x + 16, y + 16, w - 32, h - 32);
      c.strokeStyle = glow > 0.1 ? `rgba(255, 140, 0, ${glow * 0.8})` : "#252832";
      c.lineWidth = 1;
      c.strokeRect(x + 16, y + 16, w - 32, h - 32);

      // Laser-Etched Stencil Markings
      c.fillStyle = glow > 0.1 ? `rgba(255, 210, 140, ${0.4 + glow * 0.6})` : "rgba(180, 185, 200, 0.4)";
      c.font = "bold 16px monospace";
      c.textAlign = "center";
      c.fillText(node.label || "Z 900", node.x, node.y - 12);

      c.font = "bold 8.5px monospace";
      c.fillStyle = glow > 0.1 ? `rgba(255, 160, 60, ${0.5 + glow * 0.5})` : "rgba(140, 145, 160, 0.35)";
      c.fillText("D8F-01X-BGA", node.x, node.y + 6);
      c.fillText("NEURAL COPROCESSOR", node.x, node.y + 18);
      c.fillText("8800-47AK-991", node.x, node.y + 30);
      c.fillText("B234 M47", node.x, node.y + 42);

      // Pin 1 Index Marker
      c.fillStyle = glow > 0.1 ? "#ffaa00" : "#4a5163";
      c.beginPath();
      c.arc(x + 8, y + 8, 3, 0, Math.PI * 2);
      c.fill();

      // Active Thermal Die Glow
      if (glow > 0.15) {
        c.shadowColor = "rgba(255, 60, 0, 1)";
        c.shadowBlur = 24 * glow;
        c.strokeStyle = `rgba(255, 80, 0, ${glow * 0.9})`;
        c.lineWidth = 2.5;
        c.strokeRect(x + 16, y + 16, w - 32, h - 32);
      }

      c.restore();
    }

    // 2. Draw Shielded Power Choke (Matte Black Cube)
    function drawChoke(c: CanvasRenderingContext2D, node: ComponentNode) {
      const x = node.x - node.width / 2;
      const y = node.y - node.height / 2;
      const w = node.width;
      const h = node.height;
      const glow = node.active;

      c.save();
      c.shadowColor = "rgba(0, 0, 0, 0.8)";
      c.shadowBlur = 10;

      // Heavy ferrite cube gradient
      const grad = c.createLinearGradient(x, y, x + w, y + h);
      grad.addColorStop(0, "#22252c");
      grad.addColorStop(0.5, "#14161b");
      grad.addColorStop(1, "#0c0d10");
      c.fillStyle = grad;
      c.fillRect(x, y, w, h);

      c.strokeStyle = glow > 0.1 ? `rgba(255, 100, 0, ${glow})` : "#303440";
      c.lineWidth = 1.5;
      c.strokeRect(x, y, w, h);

      // Inductor marking "R22" or "1R0"
      c.fillStyle = "rgba(150, 155, 170, 0.4)";
      c.font = "bold 9px monospace";
      c.textAlign = "center";
      c.fillText("1R0", node.x, node.y + 3);

      c.restore();
    }

    // 3. Draw High-Power Circular Via Ring (Exact look to top-left of image)
    function drawViaRing(c: CanvasRenderingContext2D, node: ComponentNode) {
      const glow = node.active;
      const r = node.width / 2;
      const cx = node.x;
      const cy = node.y;

      c.save();

      // Outer copper land pad
      c.beginPath();
      c.arc(cx, cy, r + 4, 0, Math.PI * 2);
      c.fillStyle = "#15171d";
      c.fill();
      c.strokeStyle = "#252833";
      c.lineWidth = 1.5;
      c.stroke();

      // Glowing Neon Red-Orange Ring
      c.beginPath();
      c.arc(cx, cy, r, 0, Math.PI * 2);
      c.shadowColor = "rgba(255, 45, 0, 1)";
      c.shadowBlur = 28 * Math.max(0.4, glow);
      c.strokeStyle = `rgba(255, 60, 0, ${0.7 + glow * 0.3})`;
      c.lineWidth = 4;
      c.stroke();

      // Bright inner amber core
      c.beginPath();
      c.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
      c.shadowBlur = 8;
      c.strokeStyle = `rgba(255, 210, 140, ${0.6 + glow * 0.4})`;
      c.lineWidth = 1.8;
      c.stroke();

      // Dark through-hole center
      c.beginPath();
      c.arc(cx, cy, r * 0.45, 0, Math.PI * 2);
      c.fillStyle = "#08090b";
      c.fill();

      c.restore();
    }

    // 4. Draw Luminescent Power Cells (Bottom Right Glowing Blocks)
    function drawPowerCells(c: CanvasRenderingContext2D, node: ComponentNode) {
      const glow = node.active;
      const x = node.x - node.width / 2;
      const y = node.y - node.height / 2;
      const w = node.width;
      const h = node.height;

      c.save();

      // Base mounting block
      c.fillStyle = "#111216";
      c.fillRect(x - 4, y - 4, w + 8, h + 8);
      c.strokeStyle = "#22252e";
      c.strokeRect(x - 4, y - 4, w + 8, h + 8);

      // Ambient red glow spilling onto motherboard
      const ambientGlow = c.createRadialGradient(node.x, node.y, 10, node.x, node.y, w * 1.4);
      ambientGlow.addColorStop(0, `rgba(255, 40, 0, ${0.6 + glow * 0.4})`);
      ambientGlow.addColorStop(0.6, `rgba(255, 20, 0, ${0.25 + glow * 0.3})`);
      ambientGlow.addColorStop(1, "rgba(0,0,0,0)");
      c.fillStyle = ambientGlow;
      c.fillRect(node.x - w * 1.5, node.y - h * 1.5, w * 3, h * 3);

      // 3 Glowing Neon Rectangular Fuel Cells
      const segW = w / 3.4;
      for (let i = 0; i < 3; i++) {
        const sx = x + i * (segW + 6);
        const sy = y;

        // Vivid hot red outer luminescent block
        c.shadowColor = "rgba(255, 25, 0, 1)";
        c.shadowBlur = 35 * Math.max(0.6, glow);
        c.fillStyle = "rgba(255, 35, 0, 0.98)";
        c.fillRect(sx, sy, segW, h);

        // Intense yellow-hot interior core
        c.shadowColor = "rgba(255, 180, 0, 1)";
        c.shadowBlur = 15;
        c.fillStyle = "rgba(255, 225, 140, 0.95)";
        c.fillRect(sx + 3.5, sy + 3.5, segW - 7, h - 7);
      }

      c.restore();
    }

    // 5. Draw Cylindrical Electrolytic Capacitors (Metallic Can with Cross Vent)
    function drawCapacitor(c: CanvasRenderingContext2D, node: ComponentNode) {
      const cx = node.x;
      const cy = node.y;
      const r = node.width / 2;
      const glow = node.active;

      c.save();
      c.shadowColor = "rgba(0, 0, 0, 0.7)";
      c.shadowBlur = 8;

      // Outer metallic body
      const radGrad = c.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
      radGrad.addColorStop(0, "#4a505f");
      radGrad.addColorStop(0.6, "#242831");
      radGrad.addColorStop(1, "#121419");
      c.fillStyle = radGrad;
      c.beginPath();
      c.arc(cx, cy, r, 0, Math.PI * 2);
      c.fill();

      c.strokeStyle = glow > 0.1 ? `rgba(255, 120, 0, ${glow})` : "#3a3f4e";
      c.lineWidth = 1.5;
      c.stroke();

      // Top Vent Cross Stamping
      c.strokeStyle = "#1b1d24";
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(cx - r * 0.55, cy);
      c.lineTo(cx + r * 0.55, cy);
      c.moveTo(cx, cy - r * 0.55);
      c.lineTo(cx, cy + r * 0.55);
      c.stroke();

      c.restore();
    }

    // 6. Draw PCIe / Expansion Slots (Horizontal Black Plastic Connector with Pins)
    function drawPcieSlot(c: CanvasRenderingContext2D, node: ComponentNode) {
      const x = node.x - node.width / 2;
      const y = node.y - node.height / 2;
      const w = node.width;
      const h = node.height;

      c.save();
      // Outer plastic body
      c.fillStyle = "#121318";
      c.fillRect(x, y, w, h);
      c.strokeStyle = "#252833";
      c.lineWidth = 1.5;
      c.strokeRect(x, y, w, h);

      // Center slot channel
      c.fillStyle = "#08090c";
      c.fillRect(x + 10, y + 6, w - 20, h - 12);

      // Gold pins inside slot
      for (let px = x + 14; px < x + w - 14; px += 5) {
        c.fillStyle = "#9a834c";
        c.fillRect(px, y + 7, 2, 3);
        c.fillRect(px, y + h - 10, 2, 3);
      }

      // End locking retention latch
      c.fillStyle = "#1c1e26";
      c.fillRect(x + w - 10, y - 2, 12, h + 4);
      c.strokeStyle = "#323744";
      c.strokeRect(x + w - 10, y - 2, 12, h + 4);

      c.restore();
    }

    // 7. Draw Medium QFP / SOIC Chips with Pin Rows
    function drawQfp(c: CanvasRenderingContext2D, node: ComponentNode) {
      const x = node.x - node.width / 2;
      const y = node.y - node.height / 2;
      const w = node.width;
      const h = node.height;
      const glow = node.active;

      c.save();

      // Draw metallic pins around perimeter
      c.fillStyle = "#787e91";
      for (let px = x + 8; px < x + w - 8; px += 8) {
        c.fillRect(px, y - 5, 4, 6);
        c.fillRect(px, y + h - 1, 4, 6);
      }
      for (let py = y + 8; py < y + h - 8; py += 8) {
        c.fillRect(x - 5, py, 6, 4);
        c.fillRect(x + w - 1, py, 6, 4);
      }

      // Main chip body
      const grad = c.createLinearGradient(x, y, x + w, y + h);
      grad.addColorStop(0, "#20232a");
      grad.addColorStop(0.5, "#15171d");
      grad.addColorStop(1, "#0d0e12");
      c.fillStyle = grad;
      c.fillRect(x, y, w, h);

      c.strokeStyle = glow > 0.1 ? `rgba(255, 90, 0, ${0.4 + glow * 0.6})` : "#2d313c";
      c.lineWidth = 1.5;
      c.strokeRect(x, y, w, h);

      // Stencil label
      c.fillStyle = glow > 0.1 ? `rgba(255, 170, 70, ${glow})` : "rgba(150, 155, 170, 0.35)";
      c.font = "bold 10px monospace";
      c.textAlign = "center";
      c.fillText(node.label || "SOIC-32", node.x, node.y + 3);

      c.restore();
    }

    // 8. Draw Status LED Arrays
    function drawLedMatrix(c: CanvasRenderingContext2D, node: ComponentNode) {
      const x = node.x - node.width / 2;
      const y = node.y - node.height / 2;
      const glow = node.active;

      c.save();
      c.fillStyle = "#101115";
      c.fillRect(x, y, node.width, node.height);
      c.strokeStyle = "#252732";
      c.strokeRect(x, y, node.width, node.height);

      // Glowing LED indicators
      const lit = glow > 0.2;
      for (let i = 0; i < 3; i++) {
        const lx = x + 7 + i * 14;
        const ly = y + 10;
        c.shadowColor = "rgba(255, 40, 0, 1)";
        c.shadowBlur = lit ? 16 : 6;
        c.fillStyle = lit ? "rgba(255, 50, 0, 1)" : "rgba(180, 40, 0, 0.7)";
        c.fillRect(lx, ly, 8, node.height - 20);

        if (lit) {
          c.fillStyle = "rgba(255, 220, 120, 0.95)";
          c.fillRect(lx + 2, ly + 2, 4, node.height - 24);
        }
      }
      c.restore();
    }

    // =========================================================================
    // MAIN 60FPS PHOTOREALISTIC RENDER LOOP
    // =========================================================================
    function render() {
      // Smooth cursor interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.2;
      mouse.y += (mouse.targetY - mouse.y) * 0.2;

      // Background electrical pulse surge on idle
      const now = Date.now();
      if (now - lastAmbientPulse > 1500) {
        lastAmbientPulse = now;
        const randomTrace = traces[Math.floor(Math.random() * traces.length)];
        if (randomTrace && randomTrace.pulseProgress < 0) {
          randomTrace.pulseProgress = 0;
        }
      }

      // 1. CLEAR & DRAW DEEP MATTE GRAPHITE PCB SUBSTRATE
      ctx.fillStyle = "#0c0d11";
      ctx.fillRect(0, 0, width, height);

      // Draw subtle textured copper etchings in substrate (45° diagonal bus channels)
      ctx.strokeStyle = "rgba(255, 255, 255, 0.02)";
      ctx.lineWidth = 1;
      const weaveSpacing = 30;
      ctx.beginPath();
      for (let x = -height; x < width + height; x += weaveSpacing) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x + height, height);
      }
      ctx.stroke();

      // Fine ground plane grid
      ctx.strokeStyle = "rgba(255, 255, 255, 0.012)";
      ctx.beginPath();
      for (let x = 0; x < width; x += 25) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y < height; y += 25) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // 2. COMPUTE MOUSE ELECTRICAL INDUCTION
      traces.forEach((tr) => {
        let minDist = 9999;
        for (let i = 0; i < tr.points.length - 1; i++) {
          const d = distToSegment(mouse.x, mouse.y, tr.points[i].x, tr.points[i].y, tr.points[i + 1].x, tr.points[i + 1].y);
          if (d < minDist) minDist = d;
        }

        const isNear = minDist < mouse.radius;
        const target = isNear ? Math.pow(1 - minDist / mouse.radius, 1.3) : 0;

        if (target > tr.active) {
          tr.active += (target - tr.active) * 0.3;
          if (tr.pulseProgress < 0 && tr.active > 0.35) {
            tr.pulseProgress = 0;
          }
        } else {
          tr.active += (target - tr.active) * 0.05;
        }

        if (tr.pulseProgress >= 0) {
          tr.pulseProgress += tr.pulseSpeed;
          if (tr.pulseProgress > 1.1) {
            tr.pulseProgress = -1;
          }
        }

        // Pass activation to connected chips and vias
        if (tr.active > 0.1) {
          const src = nodes.find((n) => n.id === tr.sourceNodeId);
          const tgt = nodes.find((n) => n.id === tr.targetNodeId);
          if (src) src.targetActive = Math.max(src.targetActive, tr.active);
          if (tgt) tgt.targetActive = Math.max(tgt.targetActive, tr.active);
        }
      });

      // Update node activations and decay
      nodes.forEach((node) => {
        const directDist = Math.hypot(mouse.x - node.x, mouse.y - node.y);
        if (directDist < mouse.radius) {
          node.targetActive = Math.max(node.targetActive, 1 - directDist / mouse.radius);
        }

        node.active += (node.targetActive - node.active) * 0.22;
        node.targetActive = Math.max(0, node.targetActive - 0.04);
      });

      // 3. DRAW INACTIVE CONDUCTIVE COPPER TRACES (Dark Metallic 3D Tracks)
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      traces.forEach((tr) => {
        ctx.beginPath();
        tr.points.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });

        // Track trench shadow
        ctx.lineWidth = tr.isPower ? 4.5 : 2.5;
        ctx.strokeStyle = "#08090c";
        ctx.stroke();

        // Dark copper metallic trace line
        ctx.lineWidth = tr.isPower ? 3 : 1.6;
        ctx.strokeStyle = tr.isPower ? "#242730" : "#1a1c22";
        ctx.stroke();
      });

      // 4. DRAW ACTIVE / GLOWING HOT CONDUCTIVE TRACES & CONDUITS
      ctx.save();
      ctx.globalCompositeOperation = "screen";

      traces.forEach((tr) => {
        if (tr.active <= 0.02 && tr.pulseProgress < 0) return;

        const intensity = Math.min(1, tr.active);

        ctx.beginPath();
        tr.points.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });

        // Volumetric deep neon red bloom
        ctx.shadowColor = "rgba(255, 45, 0, 1)";
        ctx.shadowBlur = (tr.isPower ? 36 : 22) * intensity;
        ctx.lineWidth = (tr.isPower ? 8 : 4.5) * intensity;
        ctx.strokeStyle = `rgba(255, 55, 0, ${intensity * 0.9})`;
        ctx.stroke();

        // Hot orange trace core
        ctx.shadowColor = "rgba(255, 120, 0, 1)";
        ctx.shadowBlur = (tr.isPower ? 16 : 9) * intensity;
        ctx.lineWidth = (tr.isPower ? 4 : 2.5);
        ctx.strokeStyle = `rgba(255, 130, 10, ${intensity * 0.95})`;
        ctx.stroke();

        // Ultra-bright white-hot amber core
        ctx.shadowBlur = 4;
        ctx.lineWidth = (tr.isPower ? 2 : 1.2);
        ctx.strokeStyle = `rgba(255, 240, 190, ${intensity})`;
        ctx.stroke();

        // Electric Travelling Pulse Surge
        if (tr.pulseProgress >= 0 && tr.pulseProgress <= 1) {
          const totalPoints = tr.points.length;
          const currentIdx = Math.min(
            totalPoints - 2,
            Math.floor(tr.pulseProgress * (totalPoints - 1))
          );
          const p1 = tr.points[currentIdx];
          const p2 = tr.points[currentIdx + 1];
          if (p1 && p2) {
            const segRatio = (tr.pulseProgress * (totalPoints - 1)) % 1;
            const px = p1.x + (p2.x - p1.x) * segRatio;
            const py = p1.y + (p2.y - p1.y) * segRatio;

            // Spark head
            ctx.shadowColor = "#ffffff";
            ctx.shadowBlur = 25;
            ctx.fillStyle = "#ffffff";
            ctx.beginPath();
            ctx.arc(px, py, tr.isPower ? 5 : 3.5, 0, Math.PI * 2);
            ctx.fill();

            // Orange/red plasma fireball
            ctx.shadowColor = "rgba(255, 60, 0, 1)";
            ctx.shadowBlur = 40;
            ctx.fillStyle = "rgba(255, 90, 0, 0.95)";
            ctx.beginPath();
            ctx.arc(px, py, tr.isPower ? 12 : 7.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        ctx.shadowBlur = 0;
      });

      ctx.restore();

      // 5. DRAW ALL PHOTOREALISTIC HARDWARE COMPONENTS
      nodes.forEach((node) => {
        switch (node.type) {
          case "cpu":
            drawCpu(ctx, node);
            break;
          case "via-ring":
            drawViaRing(ctx, node);
            break;
          case "power-cell":
            drawPowerCells(ctx, node);
            break;
          case "choke":
            drawChoke(ctx, node);
            break;
          case "capacitor":
            drawCapacitor(ctx, node);
            break;
          case "pcie-slot":
            drawPcieSlot(ctx, node);
            break;
          case "ic-qfp":
          case "ic-soic":
            drawQfp(ctx, node);
            break;
          case "led-matrix":
            drawLedMatrix(ctx, node);
            break;
          default:
            break;
        }
      });

      // 6. UPDATE & DRAW ELECTRICAL SPARKS
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 1 / s.maxLife;

        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.shadowColor = s.color;
        ctx.shadowBlur = 14;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2.5 * s.life, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 7. MOUSE INDUCTION ATMOSPHERIC LIGHT SPILL
      if (mouse.isHovered) {
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        const cursorGlow = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          mouse.radius * 0.75
        );
        cursorGlow.addColorStop(0, "rgba(255, 65, 0, 0.16)");
        cursorGlow.addColorStop(0.5, "rgba(255, 45, 0, 0.05)");
        cursorGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = cursorGlow;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, mouse.radius * 0.75, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    }

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-screen bg-[#0c0d11] overflow-hidden select-none cursor-crosshair"
    >
      {/* High-DPI Procedural 4K Motherboard Engine */}
      <canvas
        ref={canvasRef}
        className="block w-full h-full pointer-events-auto"
      />

      {/* Cinematic Depth Vignette */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(6,7,10,0.8)_100%)]" />
    </div>
  );
}
