import type { Metadata } from "next";
import { pageMeta } from "@/components/sites/tuhotelaldia/seo";
import { LegalPage, avisoLegal } from "@/components/sites/tuhotelaldia/legal";

export const metadata: Metadata = pageMeta("Aviso legal", "Aviso legal del sitio web www.tuhotelaldia.com: condiciones de acceso y uso, contenidos, responsabilidad y propiedad intelectual.", "/aviso-legal");

export default function Page() {
  return <LegalPage title="Aviso legal" blocks={avisoLegal} />;
}
