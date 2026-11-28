import type { Metadata } from "next";
import { SectionRedirect } from "@/components/sites/tuhotelaldia/SectionRedirect";

export const metadata: Metadata = { robots: { index: false, follow: true } };

export default function Page() {
  return <SectionRedirect to="/servicios/principales" label="Servicios principales" />;
}
