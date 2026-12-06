"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { STATS, type Stat } from "@/lib/stats";

export const SLOT_COUNT = 6;

type Phase = "idle" | "in" | "out";
type Slot = { stat: Stat; phase: Phase; key: number };

const byId = new Map(STATS.map((s) => [s.id, s]));

function shuffle<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Cartes de statistiques réparties autour du contenu central.
 * Chaque emplacement affiche une stat, la fait disparaître, puis en montre une autre
 * (jamais deux fois la même à l'écran en même temps).
 */
export function useStatSlots() {
  const [slots, setSlots] = useState<Slot[]>(() =>
    STATS.slice(0, SLOT_COUNT).map((stat, i) => ({ stat, phase: "idle" as Phase, key: i })),
  );
  const current = useRef<string[]>(STATS.slice(0, SLOT_COUNT).map((s) => s.id));

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const queue = shuffle(STATS.slice(SLOT_COUNT).map((s) => s.id));
    const timers = new Set<ReturnType<typeof setTimeout>>();
    let keySeq = SLOT_COUNT;

    const later = (fn: () => void, ms: number) => {
      const t = setTimeout(() => {
        timers.delete(t);
        fn();
      }, ms);
      timers.add(t);
    };

    const update = (i: number, patch: Partial<Slot>) =>
      setSlots((prev) => prev.map((s, j) => (j === i ? { ...s, ...patch } : s)));

    const OUT = reduce ? 400 : 500;
    const hold = () => (reduce ? 6500 : 2700 + Math.random() * 1800);

    const cycle = (i: number) => {
      update(i, { phase: "out" });
      later(() => {
        // la stat sortante retourne en fin de file, la suivante prend sa place
        queue.push(current.current[i]);
        const next = queue.shift()!;
        current.current[i] = next;
        update(i, { stat: byId.get(next)!, phase: "in", key: ++keySeq });
        later(() => cycle(i), hold());
      }, OUT + 120);
    };

    for (let i = 0; i < SLOT_COUNT; i++) {
      later(() => {
        update(i, { phase: "in" });
        later(() => cycle(i), hold() + i * 300);
      }, 500 + i * 180);
    }

    return () => timers.forEach(clearTimeout);
  }, []);

  return slots;
}

export function StatCard({ slot, index }: { slot: Slot; index: number }) {
  const { stat, phase } = slot;
  return (
    <div className={`slot slot-${index + 1}`} aria-hidden={phase !== "in"}>
      <div
        key={slot.key}
        className={`stat is-${phase}`}
        style={{ "--accent": `var(--c-${stat.accent})` } as CSSProperties}
      >
        <span className="stat-emoji" aria-hidden="true">
          {stat.emoji}
        </span>
        <span className="stat-text">
          <StatValue value={stat.value} />
          <span className="stat-label">{stat.label}</span>
        </span>
      </div>
    </div>
  );
}

/** Fait défiler le nombre de 0 à sa valeur à l'apparition (« +10 000 € », « −80 % », « 3× »…). */
export function StatValue({
  value,
  className = "stat-value",
  delay = 150,
  duration = 900,
}: {
  value: string;
  className?: string;
  delay?: number;
  duration?: number;
}) {
  const parts = value.includes("/") ? null : value.match(/^(\D*?)(\d[\d\s\u202f]*\d|\d)(.*)$/);
  const target = parts ? Number(parts[2].replace(/\D/g, "")) : 0;
  const [n, setN] = useState(parts && target > 1 ? 0 : target);

  useEffect(() => {
    if (!parts || target <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(target);
      return;
    }
    const start = performance.now() + delay;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / duration));
      const eased = 1 - Math.pow(1 - t, 3);
      setN(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // la valeur ne change pas pendant la vie du composant (il est recréé à chaque nouvelle stat)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!parts) return <span className={className}>{value}</span>;
  const formatted = n.toLocaleString("fr-FR").replace(/\u202f/g, " ");
  return (
    <span className={`${className} stat-count`}>
      {/* la valeur finale, invisible, réserve la largeur : la carte ne bouge pas pendant le défilement */}
      <span className="ghost" aria-hidden="true">
        {value}
      </span>
      <span>
        {parts[1]}
        {formatted}
        {parts[3]}
      </span>
    </span>
  );
}
