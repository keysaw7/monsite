import type { Metadata } from "next";
import { Palmares } from "@/components/palmares/Palmares";
import "./palmares.css";

export const metadata: Metadata = {
  title: "Palmarès · Proximadeus",
  description:
    "Prospection, e-mails, outils sur mesure : les automatisations déjà réalisées par Proximadeus.",
  alternates: { canonical: "/palmares" },
};

export default function Page() {
  return <Palmares />;
}
