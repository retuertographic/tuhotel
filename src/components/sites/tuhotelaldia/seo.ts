import type { Metadata } from "next";

/** Production origin; canonical URLs, sitemap and social previews use it. */
export const SITE_URL = "https://tuhotelaldia.com";
export const SITE_NAME = "Tu Hotel al Día";

const ogImage = { url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "Tu Hotel al Día - Gestión Hotelera Online" };

/** Open Graph / Twitter defaults; page metadata replaces these objects wholesale, so every page repeats them. */
export const socialDefaults = {
  openGraph: { type: "website" as const, locale: "es_ES", siteName: SITE_NAME, images: [ogImage] },
  twitter: { card: "summary_large_image" as const, images: [ogImage.url] },
};

export function pageMeta(title: string, description: string, path: string): Metadata {
  const fullTitle = `${title} - ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...socialDefaults.openGraph, title: fullTitle, description, url: path },
    twitter: { ...socialDefaults.twitter, title: fullTitle, description },
  };
}

/** Routes listed in sitemap.xml, with relative priority. */
export const sitemapRoutes: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/servicios/principales", priority: 0.9 },
  { path: "/servicios/otros", priority: 0.8 },
  { path: "/planes", priority: 0.9 },
  { path: "/nosotros/10-razones", priority: 0.7 },
  { path: "/nosotros/nuestro-equipo", priority: 0.7 },
  { path: "/nosotros/testimonios", priority: 0.7 },
  { path: "/saber-mas/faq", priority: 0.7 },
  { path: "/contacto", priority: 0.8 },
  { path: "/sitemap", priority: 0.2 },
  { path: "/aviso-legal", priority: 0.1 },
  { path: "/cookies", priority: 0.1 },
  { path: "/politica-de-privacidad", priority: 0.1 },
];

/** schema.org data for Google (business card, address, phone). */
export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE_NAME,
  alternateName: "Tu Hotel al Día - Gestión Hotelera Online",
  url: SITE_URL,
  logo: `${SITE_URL}/sites/tuhotelaldia/logo_negative-1.png`,
  image: `${SITE_URL}/opengraph-image.jpg`,
  description:
    "Revenue Management, distribución digital y marketing digital para hoteles y alojamientos turísticos. Trato personalizado y sin comisiones.",
  email: "info@tuhotelaldia.com",
  telephone: "+34 922 714 386",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Calle Montaña Clara, 5, local 4",
    postalCode: "38660",
    addressLocality: "Fañabé, Adeje",
    addressRegion: "Santa Cruz de Tenerife",
    addressCountry: "ES",
  },
  areaServed: "ES",
  founder: { "@type": "Person", name: "Pepa Ruiz" },
  knowsAbout: ["Revenue Management", "Distribución digital hotelera", "Marketing digital", "Channel manager", "Motor de reservas"],
};
