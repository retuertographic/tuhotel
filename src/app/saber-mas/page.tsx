import type { Metadata } from "next";
import { SectionRedirect } from "@/components/sites/tuhotelaldia/SectionRedirect";

export const metadata: Metadata = { robots: { index: false, follow: true } };

export default function Page() {
  return <SectionRedirect to="/saber-mas/faq" label="Preguntas frecuentes" />;
}
