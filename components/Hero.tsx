"use client";

import { useState } from "react";
import { Logo } from "./Logo";
import { StatCard, useStatSlots } from "./StatsField";
import { ContactModal } from "./ContactModal";

export function Hero() {
  const slots = useStatSlots();
  const [open, setOpen] = useState(false);

  return (
    <main className="stage">
      <div className="glow" aria-hidden="true">
        <span className="g g-purple" />
        <span className="g g-green" />
        <span className="g g-pink" />
        <span className="g g-yellow" />
      </div>

      {slots.map((slot, i) => (
        <StatCard key={i} slot={slot} index={i} />
      ))}

      <section className="center">
        <Logo className="logo" />
        <h1 className="brand">Proximadeus</h1>
        <p className="tagline">
          On automatise les tâches répétitives de votre activité.
          <br className="br-desktop" /> Vous gagnez du temps, et du chiffre d&apos;affaires.
        </p>
        <button type="button" className="cta" onClick={() => setOpen(true)}>
          <span className="cta-inner">
            Automatiser mon activité
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </button>
        <p className="scope">Devis · Relances · CRM · Facturation · Emails</p>
      </section>

      <footer className="foot">
        <a href="mailto:contact@proximadeus.com">contact@proximadeus.com</a>
        <span aria-hidden="true">·</span>
        <span>© {new Date().getFullYear()} Proximadeus</span>
      </footer>

      <ContactModal open={open} onClose={() => setOpen(false)} />
    </main>
  );
}
