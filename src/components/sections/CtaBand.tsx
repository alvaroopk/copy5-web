import { Phone } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { BUSINESS } from "@/lib/constants";

export default function CtaBand() {
  return (
    <section className="bg-gradient-to-r from-brand to-brand-medium">
      <div className="container-x flex flex-col items-center gap-8 py-16 text-center lg:flex-row lg:justify-between lg:text-left">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Tu próximo proyecto de impresión o rotulación en Madrid
          </h2>
          <p className="mt-4 text-lg text-white/85">
            Cuéntanos qué necesitas imprimir o rotular y te preparamos un
            presupuesto a medida, sin compromiso.
          </p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row">
          <LinkButton href="/contacto" variant="primary" className="text-base">
            Pedir presupuesto
          </LinkButton>
          <LinkButton
            href={BUSINESS.phoneHref}
            variant="ghost"
            className="text-base"
            ariaLabel={`Llamar al ${BUSINESS.phoneDisplay}`}
          >
            <Phone size={18} />
            Llamar: {BUSINESS.phoneDisplay}
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
