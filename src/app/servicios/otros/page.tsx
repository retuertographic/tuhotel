import type { Metadata } from "next";
import { pageMeta } from "@/components/sites/tuhotelaldia/seo";
import { ServiceBlocks } from "@/components/sites/tuhotelaldia/ServiceBlocks";
import { ShareSection } from "@/components/sites/tuhotelaldia/ShareSection";

export const metadata: Metadata = pageMeta(
  "Otros",
  "Otros servicios para alojamientos: diseño web, gestión de reservas y reputación online. Dominio, hosting, SEO, rooming list y respuesta a reviews.",
  "/servicios/otros",
);

export default function Page() {
  return (
    <>
      <ServiceBlocks
        pageTitle="Otros servicios"
        blocks={[
          {
            title: "Diseño Web",
            image: "imgs-servicios3.jpg",
            paragraphs: [
              "Una web dinámica, sencilla y atractiva para el usuario.",
              "Dominio y Hosting, Posicionamiento SEO, gestión de contenidos, traducciones, mantenimiento, soporte y servicio técnico.",
            ],
          },
          {
            title: "Gestión de Reservas",
            image: "imgs-servicios4.jpg",
            paragraphs: [
              "Atendemos y gestionamos las reservas de Alojamientos turísticos, manteniendo la comunicación con el cliente hasta su llegada, elaborando Rooming List e informando al propietario en todo momento quien sólo deberá preocuparse por recibir al cliente.",
            ],
          },
          {
            title: "Reputación",
            image: "imgs-servicios5.jpg",
            paragraphs: [
              "Seguimiento y gestión de canales de reputación online.",
              "Revisamos reviews, contestamos consultas y comentarios.",
            ],
          },
        ]}
      />
      <ShareSection path="/servicios/otros" title="Otros" />
    </>
  );
}
