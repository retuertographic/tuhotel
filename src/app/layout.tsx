import type { Metadata, Viewport } from "next";
import { Lato, Poppins } from "next/font/google";
import { Header } from "@/components/sites/tuhotelaldia/Header";
import { Footer } from "@/components/sites/tuhotelaldia/Footer";
import { SITE_NAME, SITE_URL, organizationJsonLd, socialDefaults } from "@/components/sites/tuhotelaldia/seo";
import "./globals.css";

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["700", "900"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const description =
  "Revenue Management, distribución digital y marketing digital para hoteles y alojamientos turísticos en Tenerife y toda España. Trato personalizado y sin comisiones.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Tu Hotel al Día - Gestión Hotelera Online | Revenue Management",
    template: "%s - Tu Hotel al Día",
  },
  description,
  applicationName: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    ...socialDefaults.openGraph,
    title: "Tu Hotel al Día - Gestión Hotelera Online",
    description,
    url: "/",
  },
  twitter: { ...socialDefaults.twitter, title: "Tu Hotel al Día - Gestión Hotelera Online", description },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#ad064e" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${lato.variable} ${poppins.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white">
        <script
          type="application/ld+json"
          // JSON-LD must be inlined as raw JSON.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
