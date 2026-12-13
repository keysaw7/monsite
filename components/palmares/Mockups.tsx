import type { CSSProperties, ReactNode } from "react";
import type { MockKind } from "@/lib/projects";

/**
 * Petites illustrations animées, une par réalisation.
 * Volontairement schématiques (barres grises à la place des textes) : aucune donnée réelle n'apparaît.
 */
export function Mock({ kind }: { kind: MockKind }) {
  switch (kind) {
    case "funnel":
      return <Funnel />;
    case "inbox":
      return <Inbox />;
    case "market":
      return <Market />;
    case "menu":
      return <Menu />;
    case "studio":
      return <Studio />;
    case "pipeline":
      return <Pipeline />;
  }
}

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

function Bar({ w, small }: { w: string; small?: boolean }) {
  return <i className={`sk${small ? " sk-sm" : ""}`} style={{ width: w }} />;
}

function Window({ title, badge, children }: { title: string; badge?: string; children: ReactNode }) {
  return (
    <div className="win">
      <div className="win-bar">
        <span className="win-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="win-title">{title}</span>
        {badge && <span className="win-badge">{badge}</span>}
      </div>
      <div className="win-body">{children}</div>
    </div>
  );
}

/* Visities · entonnoir : des métiers ciblés jusqu'aux visiteurs du groupe */
function Funnel() {
  const steps = [
    { e: "🎯", l: "Métiers ciblés", w: "100%", tone: "purple" },
    { e: "✉️", l: "Invitations", w: "80%", tone: "yellow" },
    { e: "📝", l: "Inscriptions", w: "60%", tone: "pink" },
    { e: "🤝", l: "Visiteurs", w: "42%", tone: "green" },
  ];
  return (
    <div className="m-funnel">
      {steps.map((s, i) => (
        <div
          className={`m-fstep tone-${s.tone}${i === steps.length - 1 ? " is-goal" : ""}`}
          key={s.l}
          style={v({ "--i": i, "--w": s.w })}
        >
          <span aria-hidden="true">{s.e}</span>
          {s.l}
        </div>
      ))}
    </div>
  );
}

/* EasySyndic · chaque message est étiqueté puis traité */
function Inbox() {
  const rows = [
    { tag: "Urgent", tone: "pink", act: "Gestionnaire prévenu", w: "62%" },
    { tag: "Travaux", tone: "yellow", act: "Transmis au prestataire", w: "50%" },
    { tag: "Assemblée", tone: "purple", act: "Réponse envoyée", w: "68%" },
    { tag: "Charges", tone: "green", act: "Classé au dossier", w: "44%" },
  ];
  return (
    <Window title="Boîte du syndic" badge="Automatique">
      {rows.map((r, i) => (
        <div className="m-row m-mail" key={i} style={v({ "--i": i })}>
          <span className={`m-dot tone-${r.tone}`} />
          <span className="m-lines">
            <Bar w={r.w} />
            <span className="m-action">↳ {r.act}</span>
          </span>
          <span className={`m-tag tone-${r.tone}`}>{r.tag}</span>
        </div>
      ))}
    </Window>
  );
}

/* Marketplace · des salariés numériques qu'on loue, l'un d'eux passe en service */
function Market() {
  const roles = [
    { e: "🎯", l: "Prospecteur", tone: "purple" },
    { e: "📬", l: "Assistant", tone: "green", hired: true },
    { e: "🔔", l: "Relanceur", tone: "pink" },
  ];
  return (
    <div className="m-market">
      {roles.map((r, i) => (
        <div className={`m-role tone-${r.tone}${r.hired ? " is-hired" : ""}`} key={r.l} style={v({ "--i": i })}>
          <span className="m-role-face" aria-hidden="true">
            {r.e}
          </span>
          <span className="m-role-name">{r.l}</span>
          <Bar w="80%" small />
          <Bar w="56%" small />
          <span className="m-hire">
            <span className="m-hire-a">Louer</span>
            {r.hired && <span className="m-hire-b">● En service</span>}
          </span>
        </div>
      ))}
    </div>
  );
}

/* Rick · la carte sur téléphone, et une suggestion qui s'ajoute au panier */
function Menu() {
  const dishes = [
    { c: "linear-gradient(135deg, #ffd866, #ffadad)", w: "64%", price: "14 €" },
    { c: "linear-gradient(135deg, #a386e2, #ffadad)", w: "52%", price: "18 €" },
    { c: "linear-gradient(135deg, #2f9a66, #ffd866)", w: "58%", price: "9 €" },
  ];
  return (
    <div className="m-menu">
      <div className="m-phone">
        <div className="m-langs">
          {["FR", "EN", "IT", "ES"].map((l, i) => (
            <span key={l} style={v({ "--i": i })}>
              {l}
            </span>
          ))}
        </div>
        {dishes.map((d, i) => (
          <div className="m-dish" key={i} style={v({ "--i": i })}>
            <span className="m-plate" style={{ background: d.c }} />
            <span className="m-lines">
              <Bar w={d.w} />
              <Bar w="40%" small />
            </span>
            <span className="m-price">{d.price}</span>
          </div>
        ))}
        <div className="m-cart">
          <span className="m-cart-a">Panier · 2</span>
          <span className="m-cart-b">Panier · 3</span>
        </div>
      </div>
      <div className="m-upsell">
        <span className="m-upsell-head">
          <span aria-hidden="true">✨</span> Avec ce plat
        </span>
        <span className="m-upsell-item">
          <span className="m-plate m-plate-sm" style={{ background: "linear-gradient(135deg, #a386e2, #ffd866)" }} />
          <span className="m-lines">
            <Bar w="80%" />
            <b>+ 6 €</b>
          </span>
        </span>
        <span className="m-add">Ajouter</span>
      </div>
    </div>
  );
}

/* GameStudio · des contenus de marque deviennent un mini-jeu */
function Studio() {
  return (
    <div className="m-studio">
      <div className="m-assets" aria-hidden="true">
        <i style={{ background: "linear-gradient(135deg, #ffadad, #ffd866)" }} />
        <i style={{ background: "linear-gradient(135deg, #a386e2, #ffadad)" }} />
        <i style={{ background: "linear-gradient(135deg, #2f9a66, #a386e2)" }} />
      </div>
      <div className="m-forge">
        {["Idées", "Visuels", "Code"].map((s, i) => (
          <span key={s} style={v({ "--i": i })}>
            {s}
          </span>
        ))}
      </div>
      <div className="m-game">
        <div className="m-score">
          Score <b>120</b>
        </div>
        <div className="m-coins" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="m-hero" aria-hidden="true" />
        <div className="m-ground" />
      </div>
    </div>
  );
}

/* MySDR · de la recherche jusqu'au premier contact */
function Pipeline() {
  const steps = [
    { e: "🔎", l: "Recherche" },
    { e: "🏷️", l: "Qualification" },
    { e: "👤", l: "Décideur" },
    { e: "✅", l: "Vérification" },
    { e: "✍️", l: "Message" },
    { e: "💬", l: "Contact", key: true },
  ];
  return (
    <div className="m-pipe">
      <div className="m-pipe-line" aria-hidden="true">
        <span className="m-pulse" />
      </div>
      {steps.map((s, i) => (
        <div className={`m-step${s.key ? " is-key" : ""}`} key={s.l} style={v({ "--i": i })}>
          <span className="m-node" aria-hidden="true">
            {s.e}
          </span>
          <span className="m-step-label">{s.l}</span>
        </div>
      ))}
    </div>
  );
}
