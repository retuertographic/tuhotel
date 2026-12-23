import Link from "next/link";
import { footerLinks } from "./nav";
import { BackToTop } from "./BackToTop";

export function Footer() {
  return (
    <footer className="border-t-2 border-brand bg-footer py-8 text-center text-[16px] font-light leading-[1.75] text-footer-text md:py-[25px] md:text-left md:text-[15px] md:leading-[25px]">
      <div className="mx-auto flex max-w-[1140px] flex-col gap-1 px-6 md:flex-row md:items-start md:justify-between md:gap-10 md:px-[15px]">
        <div>
          <p>
            <a href="mailto:info@tuhotelaldia.com" className="hover:text-white">
              info@tuhotelaldia.com
            </a>{" "}
            | Todos los derechos reservados.
          </p>
          <p className="mt-1 md:mt-0">
            Desarrollado por{" "}
            <a
              href="https://retuertographicdesign.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-normal text-[#d4d4d4] underline-offset-4 hover:text-white hover:underline"
            >
              Retuerto Graphic Design
            </a>
            . Ricardo Retuerto Barrera | Spain-Germany |{" "}
            <a
              href="tel:+34922971723"
              className="whitespace-nowrap hover:text-white"
            >
              0034 922 971 723
            </a>{" "}
            ·{" "}
            <a
              href="tel:+493031878629"
              className="whitespace-nowrap hover:text-white"
            >
              0049 30 31878629
            </a>
          </p>
        </div>
        <ul className="mt-1 flex shrink-0 flex-wrap justify-center gap-x-8 md:mt-0 md:gap-x-4">
          {footerLinks.map((l) => (
            <li key={l.label}>
              <Link href={l.href} className="hover:text-white">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <BackToTop />
    </footer>
  );
}
