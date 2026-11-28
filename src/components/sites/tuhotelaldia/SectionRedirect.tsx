import Link from "next/link";
import { BASE_PATH } from "./nav";
import { Container } from "./primitives";

/**
 * Landing URL of a menu section (e.g. /servicios) that forwards to its first page.
 * Works in the static export without JavaScript (React hoists the meta tag into <head>).
 * With a server, the redirects in next.config.ts answer first.
 */
export function SectionRedirect({ to, label }: { to: string; label: string }) {
  const href = `${BASE_PATH}${to}/`;
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${href}`} />
      <link rel="canonical" href={`https://tuhotelaldia.com${to}`} />
      <Container className="py-24 text-center">
        <p>
          Redirigiendo a{" "}
          <Link href={to} className="text-brand underline">
            {label}
          </Link>
          …
        </p>
      </Container>
    </>
  );
}
