import type { Metadata } from "next";
import { pageMeta } from "@/components/sites/tuhotelaldia/seo";
import { ServiceBlocks } from "@/components/sites/tuhotelaldia/ServiceBlocks";
import { ShareSection } from "@/components/sites/tuhotelaldia/ShareSection";

export const metadata: Metadata = pageMeta(
  "Principales",
  "Servicios principales: Revenue Management, distribución digital y marketing digital para hoteles. Estrategias de pricing, informes pick up y gestión de canales.",
  "/servicios/principales",
);

export default function Page() {
  return (
    <>
      <ServiceBlocks
        pageTitle="Servicios principales"
        blocks={[
          {
            title: "Revenue Management",
            image: "imgs-servicios.jpg",
            paragraphs: [
              "Ofrecemos asesoramiento personalizado de forma continua, creando estrategias de venta y de pricing, con el objetivo de maximizar y rentabilizar tu establecimiento en base a análisis de mercado,  informes pick up y objetivos empresariales.",
            ],
          },
          {
            title: "Distribución digital",
            paragraphs: [
              "Intermediamos en las contrataciones con cada herramienta, channel manager, motor de reservas y canales de reservas.",
              "Nos encargamos de la implementación, integraciones y puesta en marcha de cada uno de ellos además del mantenimiento, gestión de contenidos y carga y actualización de precios y condiciones.",
            ],
          },
          {
            title: "Marketing Digital",
            image: "imgs-servicios2.jpg",
            paragraphs: ["Seleccionamos y ejecutamos estrategias de Marketing apropiadas a su establecimiento."],
          },
        ]}
      />
      <ShareSection path="/servicios/principales" title="Principales" />
    </>
  );
}
