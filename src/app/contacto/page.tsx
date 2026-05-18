import type { Metadata } from "next";
import { Phone, MapPin } from "lucide-react";
import PageHeader from "@/components/sections/PageHeader";
import ContactSection from "@/components/sections/ContactSection";
import { LinkButton } from "@/components/ui/Button";
import { SITE_INDEXED, BUSINESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Pide tu presupuesto sin compromiso — Contacto",
  description:
    "Contacta con Copy 5 en Chamberí, Madrid. Pide presupuesto de impresión, cartelería o rotulación sin compromiso. Cristóbal Bordiú 40, teléfono 915 34 10 94.",
  keywords: [
    "imprenta Chamberí contacto",
    "presupuesto imprenta Madrid",
    "presupuesto rotulación Chamberí",
    "Copy 5 Madrid",
  ],
  alternates: { canonical: "/contacto" },
  robots: { index: SITE_INDEXED, follow: SITE_INDEXED },
  openGraph: {
    title: "Pide tu presupuesto sin compromiso | Copy 5",
    description:
      "Cuéntanos qué necesitas imprimir o rotular. Te respondemos rápido con un presupuesto a medida.",
    url: "/contacto",
    images: ["/assets/presentacion.jpg"],
  },
};

export default function ContactoPage() {
  return (
    <>
      <PageHeader
        title="Pide tu presupuesto sin compromiso"
        subtitle="Cuéntanos qué necesitas imprimir o rotular. Te respondemos rápido con un presupuesto a medida."
      />
      <section className="bg-surface-muted pt-10">
        <div className="container-x flex flex-col gap-4 sm:flex-row">
          <LinkButton
            href={BUSINESS.phoneHref}
            variant="primary"
            ariaLabel={`Llamar al ${BUSINESS.phoneDisplay}`}
          >
            <Phone size={18} />
            Llamar ahora: {BUSINESS.phoneDisplay}
          </LinkButton>
          <LinkButton href={BUSINESS.mapsLink} variant="secondary" external>
            <MapPin size={18} />
            Cómo llegar
          </LinkButton>
        </div>
      </section>
      <ContactSection withHeading={false} />
    </>
  );
}
