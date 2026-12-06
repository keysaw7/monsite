# proximadeus.com

Site vitrine de Proximadeus : une page unique, un bouton « Automatiser mon activité » qui ouvre un formulaire de contact envoyé par [Resend](https://resend.com) à contact@proximadeus.com.

## Démarrer

```bash
pnpm install
cp .env.example .env   # puis renseigner RESEND_API_KEY
pnpm dev
```

## Variables d'environnement

| Variable | Rôle |
| --- | --- |
| `RESEND_API_KEY` | Clé API Resend |
| `CONTACT_FROM` | Expéditeur, sur un domaine vérifié dans Resend (défaut : `Proximadeus <site@proximadeus.com>`) |
| `CONTACT_TO` | Destinataire des demandes (défaut : `contact@proximadeus.com`) |

Le visiteur est mis en `reply-to` : répondre au mail reçu lui répond directement.

## Où modifier quoi

- Statistiques qui tournent : `lib/stats.ts`
- Textes de la page : `components/Hero.tsx`
- Formulaire : `components/ContactModal.tsx`, envoi : `app/api/contact/route.ts`
- Styles et animations : `app/globals.css`
- Logo : `public/logo.svg` (favicon : `app/icon.svg`)
