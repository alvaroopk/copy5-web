import type { Metadata } from "next";
import PageHeader from "@/components/sections/PageHeader";
import ServiceBlocks from "@/components/sections/ServiceBlocks";
import Process from "@/components/sections/Process";
import { SITE_INDEXED } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Servicios de imprenta, rotulación y gran formato en Madrid",
  description:
    "Imprenta en Chamberí, Madrid: cartelería de gran formato, rotulación, señalización, lonas, vinilos, tarjetas de visita y flyers. Presupuesto sin compromiso.",
  keywords: [
    "servicios de imprenta Madrid",
    "rotulación Chamberí",
    "cartelería gran formato Chamberí",
    "impresión de lonas Madrid",
    "señalización Madrid",
  ],
  alternates: { canonical: "/servicios" },
  robots: { index: SITE_INDEXED, follow: SITE_INDEXED },
  openGraph: {
    title: "Servicios de imprenta, rotulación y gran formato en Madrid | Copy 5",
    description:
      "Todo lo que tu negocio necesita imprimir, rotular o señalizar con asesoramiento profesional en Chamberí.",
    url: "/servicios",
    images: ["/assets/trabajo_05.webp"],
  },
};

export default function ServiciosPage() {
  return (
    <>
      <PageHeader
        title="Servicios de imprenta, rotulación y gran formato en Madrid"
        subtitle="Todo lo que tu negocio necesita imprimir, rotular o señalizar — con asesoramiento profesional en Chamberí."
      />
      <ServiceBlocks />
      <Process />
    </>
  );
}
