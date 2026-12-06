"use client";

import { useEffect, useRef } from "react";

const GAP = 26; // espacement de la grille (px)
const BASE = 1.35; // rayon moyen d'un point (px)
const CURSOR_RADIUS = 150; // zone d'influence de la souris (px)
const ACCENTS = ["#a386e2", "#237d52", "#ffd866", "#ffadad"];

/**
 * Fond en grille de points : une vague lente fait grossir et rétrécir les points,
 * et ceux proches de la souris gonflent et prennent les couleurs du logo.
 */
export function DotGrid() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const dark = window.matchMedia("(prefers-color-scheme: dark)");
    let w = 0;
    let h = 0;
    let raf = 0;
    const mouse = { x: -9999, y: -9999, strength: 0, target: 0 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cv.clientWidth;
      h = cv.clientHeight;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t: number) => {
      const time = t / 1000;
      const ink = dark.matches ? "255,255,255" : "21,20,15";
      const alpha = dark.matches ? 0.2 : 0.24;
      mouse.strength += (mouse.target - mouse.strength) * 0.08;

      ctx.clearRect(0, 0, w, h);
      const cols = Math.ceil(w / GAP) + 1;
      const rows = Math.ceil(h / GAP) + 1;
      const ox = (w - (cols - 1) * GAP) / 2;
      const oy = (h - (rows - 1) * GAP) / 2;
      const cx = w / 2;
      const cy = h / 2;

      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = ox + i * GAP;
          const y = oy + j * GAP;

          // deux vagues croisées : une diagonale, une qui part du centre
          const d = Math.hypot(x - cx, y - cy);
          const wave =
            0.5 +
            0.3 * Math.sin(x * 0.011 + y * 0.007 - time * 0.9) +
            0.2 * Math.sin(d * 0.018 - time * 1.3);
          let r = BASE * (0.3 + wave * 1.15);
          let a = alpha * (0.55 + wave * 0.6);
          let color = ink;

          const md = Math.hypot(x - mouse.x, y - mouse.y);
          if (md < CURSOR_RADIUS && mouse.strength > 0.01) {
            const k = (1 - md / CURSOR_RADIUS) ** 2 * mouse.strength;
            r += k * 2.8;
            a = Math.min(1, a + k * 0.75);
            if (k > 0.08) {
              // couleur du logo selon la position du point autour du curseur
              const q = (x < mouse.x ? 0 : 1) + (y < mouse.y ? 0 : 2);
              const hex = ACCENTS[[0, 1, 3, 2][q]];
              color = `${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)}`;
            }
          }

          ctx.beginPath();
          ctx.arc(x, y, Math.max(0.2, r), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${color},${a})`;
          ctx.fill();
        }
      }
    };

    const loop = (t: number) => {
      draw(t);
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      resize();
      if (reduce.matches) draw(0);
      else raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.target = 1;
    };
    const onLeave = () => {
      mouse.target = 0;
    };
    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else start();
    };

    start();
    window.addEventListener("resize", start);
    window.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    dark.addEventListener("change", start);
    reduce.addEventListener("change", start);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", start);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      dark.removeEventListener("change", start);
      reduce.removeEventListener("change", start);
    };
  }, []);

  return <canvas ref={canvas} className="dots" aria-hidden="true" />;
}
