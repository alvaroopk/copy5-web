import Image from "next/image";
import { Check } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { SERVICE_BLOCKS } from "@/lib/services";

export default function ServiceBlocks() {
  return (
    <>
      {SERVICE_BLOCKS.map((block, i) => (
        <section
          key={block.id}
          id={block.id}
          className={`section-y scroll-mt-24 ${
            i % 2 === 1 ? "bg-surface-muted" : "bg-surface"
          }`}
        >
          <div className="container-x grid items-start gap-10 lg:grid-cols-2">
            <Reveal>
              <h2 className="text-3xl font-bold sm:text-4xl">{block.title}</h2>
              <p className="mt-4 text-lg text-ink/70">{block.intro}</p>

              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {block.services.map((s) => (
                  <li
                    key={s}
                    className="flex items-start gap-2 rounded-lg border border-brand/10 bg-white px-4 py-3 text-sm shadow-card"
                  >
                    <Check
                      size={16}
                      className="mt-0.5 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <LinkButton href="/contacto" variant="primary">
                  Pide tu presupuesto
                </LinkButton>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="grid gap-4">
              {block.images.map((img) => (
                <div
                  key={img.src}
                  className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-card"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </Reveal>
          </div>
        </section>
      ))}
    </>
  );
}
