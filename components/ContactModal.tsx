"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Booking } from "./Booking";

export const TOPICS = [
  "Devis & factures",
  "Relances clients",
  "Prospection",
  "CRM & suivi clients",
  "Emails & messages",
  "Reporting",
  "Autre",
] as const;

type Status = "idle" | "sending" | "sent" | "error";
type View = "book" | "message";

type Props = { open: boolean; onClose: () => void };

export function ContactModal({ open, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [view, setView] = useState<View>("book");
  const [topics, setTopics] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      document.documentElement.classList.add("modal-open");
    }
    if (!open && d.open) d.close();
  }, [open]);

  const handleClose = () => {
    document.documentElement.classList.remove("modal-open");
    onClose();
    // on laisse l'animation de fermeture se jouer avant de revenir à l'état initial
    setTimeout(() => {
      setView("book");
      if (status === "sent") {
        setStatus("idle");
        setTopics([]);
      }
    }, 300);
  };

  const toggle = (t: string) =>
    setTopics((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    if (!data.message?.trim() && topics.length === 0) {
      setStatus("error");
      setError("Choisissez au moins un sujet ou décrivez votre besoin en quelques mots.");
      return;
    }

    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, topics }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "L'envoi a échoué.");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error
          ? err.message
          : "L'envoi a échoué. Réessayez ou écrivez-nous à contact@proximadeus.com.",
      );
    }
  }

  return (
    <dialog
      ref={dialog}
      className={`modal ${view === "book" ? "modal--wide" : ""}`}
      aria-labelledby="modal-title"
      onClose={handleClose}
      onClick={(e) => {
        // clic sur le fond (hors de la carte) = fermeture
        if (e.target === e.currentTarget) dialog.current?.close();
      }}
    >
      <div className="modal-card">
        <button
          type="button"
          className="modal-close"
          aria-label="Fermer"
          onClick={() => dialog.current?.close()}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        {view === "book" ? (
          <div className="book-view">
            <header className="modal-head">
              <h2 id="modal-title">Réservez votre diagnostic</h2>
              <p>Choisissez un créneau : on regarde ensemble ce qui peut tourner tout seul dans votre activité.</p>
            </header>
            {open && <Booking />}
            <p className="switch">
              Pas disponible pour un appel ?{" "}
              <button type="button" className="link" onClick={() => setView("message")}>
                Écrivez-nous plutôt
              </button>
            </p>
          </div>
        ) : status === "sent" ? (
          <div className="modal-done">
            <div className="done-badge" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </div>
            <h2 id="modal-title">Message bien reçu</h2>
            <p>
              Merci ! On étudie votre activité et on revient vers vous très vite pour en parler.
            </p>
            <button type="button" className="btn-secondary" onClick={() => dialog.current?.close()}>
              Fermer
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate={false}>
            <header className="modal-head">
              <button type="button" className="link back" onClick={() => setView("book")}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 12H5M11 18l-6-6 6-6" />
                </svg>
                Réserver un créneau plutôt
              </button>
              <h2 id="modal-title">Écrivez-nous</h2>
              <p>Dites-nous ce qui vous prend du temps, on vous répond rapidement.</p>
            </header>

            <div className="field-row">
              <label className="field">
                <span>Nom</span>
                <input name="name" required maxLength={120} autoComplete="name" placeholder="Camille Martin" />
              </label>
              <label className="field">
                <span>Email</span>
                <input
                  name="email"
                  type="email"
                  required
                  maxLength={200}
                  autoComplete="email"
                  placeholder="camille@entreprise.fr"
                />
              </label>
            </div>

            <div className="field-row">
              <label className="field">
                <span>
                  Entreprise <em>facultatif</em>
                </span>
                <input name="company" maxLength={160} autoComplete="organization" placeholder="Votre entreprise" />
              </label>
              <label className="field">
                <span>
                  Téléphone <em>facultatif</em>
                </span>
                <input name="phone" type="tel" maxLength={40} autoComplete="tel" placeholder="06 12 34 56 78" />
              </label>
            </div>

            <fieldset className="field">
              <legend>Que voulez-vous automatiser ?</legend>
              <div className="chips">
                {TOPICS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    className="chip"
                    aria-pressed={topics.includes(t)}
                    onClick={() => toggle(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </fieldset>

            <label className="field">
              <span>Votre besoin</span>
              <textarea
                name="message"
                rows={3}
                maxLength={4000}
                placeholder="Ex. : je passe mes soirées à faire mes devis et relancer les impayés…"
              />
            </label>

            {/* champ piège anti-spam, invisible pour les humains */}
            <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />

            {status === "error" && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}

            <button type="submit" className="btn-submit" disabled={status === "sending"}>
              {status === "sending" ? "Envoi en cours…" : "Envoyer ma demande"}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
}
