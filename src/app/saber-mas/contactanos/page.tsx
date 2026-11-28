import type { Metadata } from "next";
import { pageMeta } from "@/components/sites/tuhotelaldia/seo";
import { ContactPage } from "@/components/sites/tuhotelaldia/ContactPage";

export const metadata: Metadata = pageMeta("Contáctanos", "Contacta con Tu Hotel al Día: Calle Montaña Clara 5, Fañabé (Tenerife). Tel. 0034 922 714 386. Pide tu presupuesto personalizado.", "/contacto");

export default function Page() {
  return <ContactPage path="/saber-mas/contactanos" />;
}
