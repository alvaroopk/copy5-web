import Image from "next/image";
import { Phone } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { BUSINESS } from "@/lib/constants";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[88vh] items-center overflow-hidden">
      <Image
        src="/assets/presentacion.jpg"
        alt="Imprenta de gran formato Copy 5 en Chamberí, Madrid"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-br from-brand/95 via-brand/80 to-brand/40"
        aria-hidden="true"
      />

      <div className="container-x relative py-24">
        <div className="max-w-3xl">
          <p className="mb-5 inline-block rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-wide text-white backdrop-blur">
            Imprenta · Rotulación · Gran formato — Chamberí, Madrid
          </p>
          <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Imprenta y cartelería de gran formato en Chamberí, Madrid
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/85">
            Damos visibilidad a tu marca con rotulación, señalización, lonas y
            vinilos de gran formato, impresos con calidad profesional y el
            trato cercano de tu imprenta de barrio en Chamberí. Presupuesto sin
            compromiso.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <LinkButton href="/contacto" variant="primary" className="text-base">
              Pide tu presupuesto
            </LinkButton>
            <LinkButton
              href={BUSINESS.phoneHref}
              variant="ghost"
              className="text-base"
              ariaLabel={`Llamar al ${BUSINESS.phoneDisplay}`}
            >
              <Phone size={18} />
              Llámanos: {BUSINESS.phoneDisplay}
            </LinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}
