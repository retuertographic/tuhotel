import Image from "next/image";
import { ASSET } from "./nav";

export type ServiceBlock = { title: string; image?: string; paragraphs: string[] };

/** Service pages on tuhotelaldia.com: optional 900×400 image, centred heading, full-width text. */
export function ServiceBlocks({ pageTitle, blocks }: { pageTitle: string; blocks: ServiceBlock[] }) {
  return (
    <section className="bg-white pt-[50px]">
      <h1 className="sr-only">{pageTitle}</h1>
      <div className="mx-auto w-full max-w-[1140px] space-y-[117px] px-[15px]">
        {blocks.map(({ title, image, paragraphs }) => (
          <article key={title}>
            {image && (
              <Image
                src={ASSET(image)}
                alt={title}
                width={900}
                height={400}
                sizes="(min-width: 930px) 900px, 100vw"
                className="mx-auto mb-[33px] h-auto w-full max-w-[904px]"
              />
            )}
            <h2 className="text-center font-sans text-[24px] font-medium leading-[30px] text-[#333]">{title}</h2>
            <div className="mt-[28px] space-y-[16px] text-[16px] font-normal leading-[24px] text-[#333]">
              {paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
