"use client";

import { useCallback, useEffect, useRef, type PointerEvent } from "react";

/** Interrupteur : passer à true pour réactiver la pluie de billets et d'horloges au survol. */
export const CURSOR_RAIN_ENABLED = false;

const ITEMS = ["💶", "💵", "💶", "⏰", "🕐", "⏱️"];
const EVERY_MS = 160; // un objet toutes les 160 ms pendant le survol
const MAX_LIVE = 16;

/**
 * Fait tomber des billets et des horloges depuis le curseur pendant le survol d'un élément.
 * Désactivé sur écran tactile et si l'utilisateur préfère réduire les animations.
 */
export function useCursorRain() {
  const layer = useRef<HTMLDivElement | null>(null);
  const pos = useRef({ x: 0, y: 0 });
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const live = useRef(0);
  const enabled = useRef(false);

  useEffect(() => {
    if (!CURSOR_RAIN_ENABLED) return;
    enabled.current =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const el = document.createElement("div");
    el.className = "rain-layer";
    el.setAttribute("aria-hidden", "true");
    document.body.appendChild(el);
    layer.current = el;
    return () => {
      if (timer.current) clearInterval(timer.current);
      el.remove();
    };
  }, []);

  const drop = useCallback(() => {
    const host = layer.current;
    if (!host || live.current >= MAX_LIVE) return;

    const item = document.createElement("span");
    item.className = "rain-item";
    item.textContent = ITEMS[Math.floor(Math.random() * ITEMS.length)];
    const size = 16 + Math.random() * 6;
    item.style.left = `${pos.current.x + (Math.random() - 0.5) * 12}px`;
    item.style.top = `${pos.current.y}px`;
    item.style.fontSize = `${size}px`;
    host.appendChild(item);
    live.current++;

    // l'objet apparaît sous le curseur puis coule vers le bas, sans jamais remonter
    const sway = (Math.random() - 0.5) * 24;
    const fall = 150 + Math.random() * 90;
    const tilt = (Math.random() - 0.5) * 40;
    const duration = 1700 + Math.random() * 600;

    const anim = item.animate(
      [
        { transform: "translate(-50%, -20%) scale(0.7) rotate(0deg)", opacity: 0 },
        { transform: "translate(-50%, 0%) scale(1) rotate(0deg)", opacity: 1, offset: 0.12 },
        { transform: `translate(calc(-50% + ${sway * 0.4}px), calc(0% + ${fall * 0.4}px)) rotate(${tilt * 0.5}deg)`, opacity: 1, offset: 0.55 },
        { transform: `translate(calc(-50% + ${sway}px), calc(0% + ${fall}px)) rotate(${tilt}deg)`, opacity: 0 },
      ],
      { duration, easing: "cubic-bezier(0.4, 0, 0.8, 0.6)", fill: "forwards" },
    );
    anim.onfinish = () => {
      item.remove();
      live.current--;
    };
  }, []);

  const onPointerEnter = useCallback(
    (e: PointerEvent) => {
      if (!enabled.current || e.pointerType !== "mouse") return;
      pos.current = { x: e.clientX, y: e.clientY };
      drop();
      if (timer.current) clearInterval(timer.current);
      timer.current = setInterval(drop, EVERY_MS);
    },
    [drop],
  );

  const onPointerMove = useCallback((e: PointerEvent) => {
    pos.current = { x: e.clientX, y: e.clientY };
  }, []);

  const stop = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  }, []);

  return { onPointerEnter, onPointerMove, onPointerLeave: stop, onPointerDown: stop };
}
