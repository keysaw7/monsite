"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "./Logo";
import { StatCard, StatValue, useStatSlots } from "./StatsField";
import { ContactModal } from "./ContactModal";
import { useCursorRain } from "./useCursorRain";
import { DotGrid } from "./DotGrid";

export function Hero() {
  const slots = useStatSlots();
  const [open, setOpen] = useState(false);
  const rain = useCursorRain();

  return (
    <main className="stage">
      <div className="glow" aria-hidden="true">
        <span className="g g-purple" />
        <span className="g g-green" />
        <span className="g g-pink" />
        <span className="g g-yellow" />
      </div>
      <DotGrid />

      {slots.map((slot, i) => (
        <StatCard key={i} slot={slot} index={i} />
      ))}

      <section className="center">
        <div className="head">
          <Logo className="logo" />
          <h1 className="brand">Proximadeus</h1>
        </div>
        <button type="button" className="cta" onClick={() => setOpen(true)} {...rain}>
          <span className="cta-inner">
            Automatiser mon activité
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </button>
        <p className="proof">
          <StatValue value={"100\u00a0%"} className="proof-num" delay={700} duration={1400} /> de clients
          satisfaits
        </p>
      </section>

      <footer className="foot">
        <Link href="/palmares" className="foot-pal">
          <span aria-hidden="true">🏆</span>
          Voir le palmarès
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
        <div className="foot-line">
          <a href="mailto:contact@proximadeus.com">contact@proximadeus.com</a>
          <span aria-hidden="true">·</span>
          <span>© 2027 Proximadeus</span>
        </div>
      </footer>

      <ContactModal open={open} onClose={() => setOpen(false)} />
    </main>
  );
}
