"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { PROJECTS } from "@/lib/projects";
import { Logo } from "../Logo";
import { ContactModal } from "../ContactModal";
import { DotGrid } from "../DotGrid";
import { Mock } from "./Mockups";

export function Palmares() {
  const [open, setOpen] = useState(false);
  const grid = useRef<HTMLElement>(null);

  // chaque carte s'anime quand elle entre à l'écran
  useEffect(() => {
    const cards = grid.current?.querySelectorAll<HTMLElement>(".proj");
    if (!cards?.length) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.2, rootMargin: "0px 0px -6% 0px" },
    );
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  return (
    <div className="pal">
      <div className="pal-bg" aria-hidden="true">
        <div className="glow">
          <span className="g g-purple" />
          <span className="g g-green" />
          <span className="g g-pink" />
          <span className="g g-yellow" />
        </div>
        <DotGrid />
      </div>

      <header className="pal-top">
        <Link href="/" className="pal-home" aria-label="Proximadeus, retour à l'accueil">
          <Logo className="pal-logo" />
          <span>Proximadeus</span>
        </Link>
        <button type="button" className="pal-top-cta" onClick={() => setOpen(true)}>
          Automatiser mon activité
        </button>
      </header>

      <main>
        <section className="pal-hero">
          <p className="pal-eyebrow">Palmarès</p>
          <h1>Ce qu&apos;on a déjà produit</h1>
        </section>

        <section className="pal-grid" ref={grid} aria-label="Réalisations">
          {PROJECTS.map((p, i) => (
            <article
              key={p.id}
              className="proj"
              style={{ "--accent": `var(--c-${p.accent})`, "--n": i % 2 } as CSSProperties}
            >
              <div className="proj-visual">
                <p className="proj-domain">
                  <span aria-hidden="true">{p.emoji}</span>
                  {p.domain}
                </p>
                <Mock kind={p.mock} />
              </div>
              <div className="proj-body">
                <h2>{p.name}</h2>
                <p className="proj-pitch">{p.pitch}</p>
                <ul className="proj-points">
                  {p.points.map((pt) => (
                    <li key={pt}>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>

        <section className="pal-end">
          <h2>On s&apos;occupe de vous&nbsp;?</h2>
          <button type="button" className="cta" onClick={() => setOpen(true)}>
            <span className="cta-inner">
              Automatiser mon activité
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </button>
        </section>
      </main>

      <footer className="pal-foot">
        <Link href="/">Accueil</Link>
        <span aria-hidden="true">·</span>
        <a href="mailto:contact@proximadeus.com">contact@proximadeus.com</a>
        <span aria-hidden="true">·</span>
        <span>© {new Date().getFullYear()} Proximadeus</span>
      </footer>

      <ContactModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
