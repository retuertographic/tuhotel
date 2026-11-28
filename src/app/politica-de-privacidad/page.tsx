import type { Metadata } from "next";
import { pageMeta } from "@/components/sites/tuhotelaldia/seo";
import { LegalPage, proteccionDatos } from "@/components/sites/tuhotelaldia/legal";

export const metadata: Metadata = pageMeta("Política de privacidad", "Política de privacidad y protección de datos personales de Tu Hotel al Día.", "/politica-de-privacidad");

export default function Page() {
  return <LegalPage title="Política de privacidad" blocks={proteccionDatos} />;
}
