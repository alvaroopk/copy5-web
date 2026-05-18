"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { ArrowRight } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { PORTFOLIO } from "@/lib/services";

export default function Portfolio() {
  const [index, setIndex] = useState(-1);

  return (
    <section className="section-y bg-surface" id="portfolio">
      <div className="container-x">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Proyectos de rotulación y gran formato en Madrid
          </h2>
          <p className="mt-4 text-lg text-ink/70">
            Una muestra de proyectos reales de rotulación, cartelería de gran
            formato e impresión que hemos producido para negocios de Madrid
            desde nuestra imprenta en Chamberí.
          </p>
        </div>

        <div className="mt-10 columns-2 gap-4 sm:columns-3 [&>*]:mb-4">
          {PORTFOLIO.map((item, i) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setIndex(i)}
              className="group relative block w-full overflow-hidden rounded-xl shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              aria-label={`Ampliar imagen: ${item.alt}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={item.vertical ? 600 : 800}
                height={item.vertical ? 900 : 600}
                sizes="(max-width: 640px) 50vw, 33vw"
                className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span
                className="absolute inset-0 bg-brand/0 transition-colors duration-300 group-hover:bg-brand/20"
                aria-hidden="true"
              />
            </button>
          ))}
        </div>

        <div className="mt-10">
          <LinkButton href="/contacto" variant="primary">
            ¿Tienes un proyecto así? Pide presupuesto
            <ArrowRight size={18} />
          </LinkButton>
        </div>
      </div>

      <Lightbox
        open={index >= 0}
        index={Math.max(index, 0)}
        close={() => setIndex(-1)}
        slides={PORTFOLIO.map((p) => ({ src: p.src, alt: p.alt }))}
      />
    </section>
  );
}
