import type { Metadata } from "next";
import { pageMeta } from "@/components/sites/tuhotelaldia/seo";
import { LegalPage, proteccionDatos } from "@/components/sites/tuhotelaldia/legal";

export const metadata: Metadata = pageMeta("Política de cookies", "Política de cookies y protección de datos de Tu Hotel al Día.", "/cookies");

export default function Page() {
  return <LegalPage title="Política de cookies" blocks={proteccionDatos} />;
}
