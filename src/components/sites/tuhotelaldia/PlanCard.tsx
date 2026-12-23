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
          className="absolute right-0 top-0 size-[59px]"
        />
      )}
      <header className="px-5 pb-[22px] pt-[22px]">
        <Heading className="font-sans text-[21px] font-medium leading-[30px] text-[#333]">{plan.name}</Heading>
        <p className="mt-[5px] text-[9px] font-normal uppercase leading-[14px] text-[#333]">{plan.tagline}</p>
      </header>
      <div className="bg-[#f6f6f6]">
        <Image
          src={ASSET(plan.image)}
          alt={`Plan ${plan.name} de Tu Hotel al Día`}
          width={401}
          height={213}
          sizes="(min-width: 1000px) 300px, 100vw"
          className="mx-auto h-auto w-full max-w-[401px]"
        />
      </div>
      <ul className="flex-1 space-y-5 px-5 pb-8 pt-[19px] text-[13px] font-normal leading-[21px]">
        {plan.includes && <li>{plan.includes}</li>}
        {plan.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <div className="bg-[#f6f6f6] py-4">
        <Link
          href={ctaHref}
          className="inline-flex h-[45px] min-w-[118px] items-center justify-center bg-black px-6 text-[13px] font-semibold tracking-[0.5px] text-white transition-colors hover:bg-[#333]"
        >
          {plan.price ?? ctaLabel}
        </Link>
      </div>
    </article>
  );
}
