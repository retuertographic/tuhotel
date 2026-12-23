import Link from "next/link";
import { GearsIcon, LaptopIcon, MoneyIcon, SignalIcon } from "@/components/sites/tuhotelaldia/PillarIcons";
import { PlanCard } from "@/components/sites/tuhotelaldia/PlanCard";
import { ShareSection } from "@/components/sites/tuhotelaldia/ShareSection";
import { homePlans, homeTestimonials } from "@/components/sites/tuhotelaldia/content";
import { ASSET } from "@/components/sites/tuhotelaldia/nav";
import { cn } from "@/lib/utils";

const MAGENTA = "#ae054e";
const DARK = "#292929";
const GREEN = "#abc453";

/** The source page uses a 970px Bootstrap container (940px of content). */
function Wrap({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-[1140px] px-[15px]", className)}>{children}</div>;
}

const services = [
  {
    title: "REVENUE MANAGEMENT",
    color: MAGENTA,
    items: ["Estudio personalizado", "Estrategias tarifarias", "Previsiones e informes Pick Up"],
  },
  {
    title: "DISTRIBUCIÓN DIGITAL",
    color: DARK,
    items: [
      "Contratación de canales de distribución",
      "Integración y Gestión de herramientas:",
      "Canales de venta, channel manager y motor de reservas",
    ],
  },
  {
    title: "MARKETING DIGITAL",
    color: GREEN,
    items: ["Creación y seguimiento de Campañas de Marketing", "Acciones de Fidelización"],
  },
];

const pillarCards = [
  { label: "ESTUDIO", color: MAGENTA, Icon: LaptopIcon, glyph: "w-[109px]" },
  { label: "RESULTADOS", color: DARK, Icon: SignalIcon, glyph: "w-[101px]" },
  { label: "GESTIÓN", color: DARK, Icon: GearsIcon, glyph: "w-[111px]" },
  { label: "SIN COMISIONES", color: MAGENTA, Icon: MoneyIcon, glyph: "w-[109px]" },
];

// Texts exactly as published on tuhotelaldia.com.
const pillarTexts = [
  {
    title: "Estudio",
    text: "Estudiamos su producto y asesorándole en técnicas de mejora en cuanto a presencia online, política de tarifas y estrategias de rentabilidad",
  },
  {
    title: "Gestión",
    text: "Mediamos entre su establecimiento y portales de reservas online gestionando directamente contenidos, precios, disponibilidades, campañas y promociones con garantías de tiempo de reacción.",
  },
  {
    title: "Sin Comisiones",
    text: "Realizamos seguimiento de sus ventas elaborando informes de producción, comparativas de competencia y evolución de rentabilidad actuando con el fin de optimizar sus ventas.",
  },
  {
    title: "Resultados",
    text: "No trabajamos con comisiones. Nuestra garantía de permanencia trabajando para su empresa será la conversión positiva de su establecimiento en cuanto a resultados. Su éxito será también el nuestro.",
  },
];

const testimonials = [homeTestimonials[0], homeTestimonials[2], homeTestimonials[1]];

/** Subtle paper texture used on the grey bands of the source site. */
const greyBand =
  "bg-[#e0e0e0] bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22160%22 height=%22160%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%222%22 stitchTiles=%22stitch%22/><feColorMatrix values=%220 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.07 0%22/></filter><rect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/></svg>')]";

function QuoteIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 38 33" className={className} aria-hidden fill="currentColor">
      <path d="M0 33V19C0 8.5 4.6 2.2 13.6 0l2 4.4C10.8 6 8.5 9.3 8.4 14.5H16V33H0Zm22 0V19c0-10.5 4.6-16.8 13.6-19l2 4.4c-4.8 1.6-7.1 4.9-7.2 10.1H38V33H22Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <h1 className="sr-only">Tu Hotel al Día - Gestión Hotelera Online</h1>

      {/* Hero: intro + three service boxes over the door-hanger photo */}
      <section
        className="relative bg-cover bg-top lg:min-h-[856px]"
        style={{ backgroundImage: `url(${ASSET("fondo-inicio.jpg")})` }}
      >
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.9)_0%,rgba(255,255,255,0.86)_45%,rgba(255,255,255,0.45)_100%)]"
        />
        <Wrap className="relative pb-[130px] pt-[53px] text-[16px] font-normal leading-[25px] text-[#333]">
          <div className="space-y-[15px]">
            <p>
              La distribución digital hotelera ha venido para quedarse, transformando los sistemas de venta estáticos,
              por una comercialización dinámica y evolutiva.
            </p>
            <p>
              El Revenue Management es clave para hoteles y alojamientos turísticos a la hora de realizar una gestión
              óptima. Ganando presencia online, impulsando la venta directa, eligiendo los canales de distribución
              apropiados y marcando estrategias tarifarias.
            </p>
            <p>
              Tu Hotel al día, nace impulsado por esta necesidad, colaborando con establecimientos hoteleros y
              alojamientos turísticos en optimizar sus resultados.
            </p>
            <p>
              Ofrecemos un trato personalizado. Adaptamos nuestros servicios a cada necesidad con el objetivo de mantener
              TU HOTEL AL DÍA.
            </p>
          </div>

          <div className="mt-[55px] grid items-start gap-[31px] md:grid-cols-3">
            {services.map(({ title, color, items }) => (
              <div key={title} className="flex flex-col items-center">
                <h2
                  className="flex h-[73px] w-full items-center justify-center px-3 text-center font-sans text-[19px] font-medium uppercase text-white"
                  style={{ backgroundColor: color }}
                >
                  {title}
                </h2>
                <ul
                  className="mt-2 w-full space-y-[15px] px-6 pb-5 pt-[25px] text-center text-[16px] leading-[25px] text-white"
                  style={{ backgroundColor: color }}
                >
                  {items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
                <Link
                  href="/servicios/principales"
                  className="mt-[20px] inline-flex h-[54px] w-[101px] items-center justify-center text-[15px] font-semibold text-white transition-opacity hover:opacity-85"
                  style={{ backgroundColor: color }}
                >
                  Más<span className="sr-only"> sobre {title.toLowerCase()}</span>
                </Link>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      {/* Pillars: four icon cards + their texts */}
      <section className={greyBand}>
        <Wrap className="flex flex-col gap-[31px] pb-[127px] pt-[85px] lg:flex-row">
          <div className="grid shrink-0 grid-cols-2 gap-x-[31px] gap-y-[27px] sm:w-[545px]">
            {pillarCards.map(({ label, color, Icon, glyph }) => (
              <div key={label} className="flex h-[315px] flex-col items-center bg-white pt-[40px]">
                <span className="flex size-[169px] items-center justify-center" style={{ backgroundColor: color }}>
                  <Icon bg={color} className={glyph} />
                </span>
                <span className="mt-[26px] text-[14px] font-normal uppercase text-[#333]">{label}</span>
              </div>
            ))}
          </div>
          <div className="space-y-[24px] lg:pl-[2px]">
            {pillarTexts.map(({ title, text }) => (
              <div key={title}>
                <h3 className="font-sans text-[26px] font-normal leading-[35px] text-[#333]">{title}</h3>
                <p className="mt-[2px] text-[15px] font-normal leading-[25px] text-[#333]">{text}</p>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      {/* Plans */}
      <section className="bg-white pt-[81px]">
        <Wrap>
          <hr className="border-[#ebebeb]" />
          <div className="pt-[165px] text-center">
            <h2 className="font-sans text-[25px] font-medium uppercase leading-[35px] text-[#333]">
              Tenemos un plan a tu medida
            </h2>
            <p className="mt-[5px] text-[16px] font-normal leading-[25px] tracking-[0.3px] text-[#999]">
              Elige el Plan que más se adapte a tus necesidades o si lo prefieres, creamos uno a tu medida.
            </p>
          </div>
          <div className="mt-[116px] grid gap-[31px] md:grid-cols-3">
            {homePlans.map((p) => (
              <PlanCard key={p.name} plan={p} ctaLabel="Detalles" ctaHref="/planes" />
            ))}
          </div>

          <div className="mt-[103px] grid items-start gap-[31px] pb-[86px] md:grid-cols-3">
            <p className="text-[11px] font-normal leading-[24px] text-[#999]">
              *Tarifario sujeto a condiciones de contratación. Pida su presupuesto personalizado a través de nuestro
              formulario de contacto. Le enviaremos información de condiciones, promociones, suplementos y descuentos.
            </p>
            <div className="flex flex-col gap-5 border border-[#e5e5e5] px-5 pb-[45px] pt-[21px] sm:flex-row sm:items-start md:col-span-2">
              <div className="flex-1">
                <h2 className="font-sans text-[15px] font-medium uppercase leading-[20px] text-[#333]">
                  Presupuesto¿Tienes alguna duda? Contacta con nosotros para ofrecerte una solución personalizada
                </h2>
                <p className="mt-[6px] text-[9px] font-normal leading-[15px] text-[#333]">
                  Disponemos de un amplio horario de trabajo que nos permitirá una gran dedicación a su establecimiento.
                </p>
              </div>
              <Link
                href="/contacto"
                className="inline-flex h-[52px] w-[189px] shrink-0 items-center justify-center text-[15px] font-semibold uppercase tracking-[1px] text-white transition-opacity hover:opacity-85 sm:mr-[8px] sm:mt-[1px]"
                style={{ backgroundColor: GREEN }}
              >
                Presupuesto
              </Link>
            </div>
          </div>
        </Wrap>
      </section>

      {/* Ventajas + Garantías */}
      <section className={greyBand}>
        <Wrap className="grid gap-10 pb-[100px] pt-[114px] md:grid-cols-2 md:gap-[35px]">
          <div className="md:pl-2">
            <h2 className="font-sans text-[26px] font-medium uppercase leading-[35px] text-[#333]">
              Ventajas de Tu Hotel al Día
            </h2>
            <p className="mt-[7px] text-[15px] font-normal leading-[25px] text-[#333]">
              Te damos 10 razones para contratarnos.
            </p>
            <Link
              href="/nosotros/10-razones"
              className="mt-[15px] inline-flex h-[54px] w-[149px] items-center justify-center text-[15px] font-semibold uppercase tracking-[1px] text-white transition-opacity hover:opacity-85"
              style={{ backgroundColor: MAGENTA }}
            >
              Leer más
            </Link>
          </div>
          <div className="md:-mt-[11px]">
            <h2 className="font-sans text-[26px] font-medium uppercase leading-[35px] text-[#333]">
              Garantías del servicio
            </h2>
            <p className="mt-[5px] text-[16px] font-normal leading-[25px] text-[#333]">
              Garantizamos resultados y tiempos de actuación en cuanto a actualización de movimientos, cambios de precio
              y disponibilidades
            </p>
          </div>
        </Wrap>
      </section>

      {/* Testimonials */}
      <section className="bg-white pt-[54px]">
        <Wrap>
          <h2 className="text-center font-sans text-[21px] font-medium leading-[31px] text-[#333]">
            Testimonios de Clientes
          </h2>
          <div className="mt-[35px] grid gap-x-[35px] gap-y-[66px] md:grid-cols-2">
            {testimonials.map((t) => (
              <figure key={t.author}>
                <QuoteIcon className="h-[39px] w-[45px] text-[#ae054e]" />
                <blockquote className="mt-[27px] text-[15px] font-normal leading-[25px] text-[#888]">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-[17px] text-[12px] font-semibold uppercase tracking-[0.5px] text-[#aaa]">
                  {t.author}
                </figcaption>
              </figure>
            ))}
          </div>
        </Wrap>
      </section>

      <ShareSection path="/" title="Inicio" />
    </>
  );
}
