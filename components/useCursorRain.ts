"use client";

import { useCallback, useEffect, useRef, type PointerEvent } from "react";

const ITEMS = ["💶", "💵", "💶", "⏰", "🕐", "⏱️"];
const EVERY_MS = 55; // un objet toutes les 55 ms pendant le survol
const MAX_LIVE = 70;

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
    const size = 18 + Math.random() * 14;
    item.style.left = `${pos.current.x}px`;
    item.style.top = `${pos.current.y}px`;
    item.style.fontSize = `${size}px`;
    host.appendChild(item);
    live.current++;

    // petite impulsion vers le haut puis chute accélérée, comme sous l'effet de la gravité
    const dx = (Math.random() - 0.5) * 140;
    const up = 20 + Math.random() * 30;
    const fall = 220 + Math.random() * 200;
    const spin = (Math.random() - 0.5) * 540;
    const duration = 1100 + Math.random() * 600;

    const anim = item.animate(
      [
        { transform: "translate(-50%, -50%) scale(0.4) rotate(0deg)", opacity: 0 },
        { transform: `translate(calc(-50% + ${dx * 0.3}px), calc(-50% - ${up}px)) scale(1) rotate(${spin * 0.2}deg)`, opacity: 1, offset: 0.18 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${fall}px)) scale(0.9) rotate(${spin}deg)`, opacity: 0 },
      ],
      { duration, easing: "cubic-bezier(0.35, 0, 0.75, 0.6)", fill: "forwards" },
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
