import Image from "next/image";
import Link from "next/link";
import type { Plan } from "./content";
import { ASSET } from "./nav";

/** Pricing-table card as on tuhotelaldia.com: white header, grey image band, centred list, grey footer. */
export function PlanCard({
  plan,
  ctaLabel,
  ctaHref,
  headingLevel = "h3",
}: {
  plan: Plan;
  ctaLabel: string;
  ctaHref: string;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <article className="relative flex flex-col overflow-hidden border border-[#dddddd] bg-white text-center text-[#333]">
      {plan.highlight && (
        <Image
          src={ASSET("popular.jpg")}
          alt="Popular"
          width={70}
          height={70}
          className="absolute right-0 top-0 size-[70px]"
        />
      )}
      <header className="px-5 pb-[26px] pt-[26px]">
        <Heading className="font-sans text-[25px] font-medium leading-[35px] text-[#333]">{plan.name}</Heading>
        <p className="mt-[6px] text-[11px] font-normal uppercase leading-[17px] text-[#333]">{plan.tagline}</p>
      </header>
      <div className="bg-[#f6f6f6]">
        <Image
          src={ASSET(plan.image)}
          alt={`Plan ${plan.name} de Tu Hotel al Día`}
          width={401}
          height={213}
          sizes="(min-width: 1170px) 350px, 100vw"
          className="mx-auto h-auto w-full max-w-[473px]"
        />
      </div>
      <ul className="flex-1 space-y-6 px-6 pb-9 pt-[22px] text-[16px] font-normal leading-[25px]">
        {plan.includes && <li>{plan.includes}</li>}
        {plan.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <div className="bg-[#f6f6f6] py-[19px]">
        <Link
          href={ctaHref}
          className="inline-flex h-[53px] min-w-[139px] items-center justify-center bg-black px-6 text-[15px] font-semibold tracking-[0.5px] text-white transition-colors hover:bg-[#333]"
        >
          {plan.price ?? ctaLabel}
        </Link>
      </div>
    </article>
  );
}
