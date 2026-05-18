import { LayoutGrid, MessageSquare, BadgeCheck, MapPin } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";

const benefits = [
  {
    icon: LayoutGrid,
    title: "Catálogo completo",
    text: "Más de 20 servicios de impresión y rotulación bajo el mismo techo.",
  },
  {
    icon: MessageSquare,
    title: "Asesoramiento real",
    text: "Te ayudamos a elegir soporte, acabado y formato; no rellenas un formulario a ciegas.",
  },
  {
    icon: BadgeCheck,
    title: "Presupuesto sin compromiso",
    text: "Cuéntanos tu proyecto y te decimos qué cuesta, sin sorpresas.",
  },
  {
    icon: MapPin,
    title: "Ubicación céntrica",
    text: "En pleno Chamberí, fácil de visitar y recoger tu pedido.",
  },
];

export default function WhyUs() {
  return (
    <section className="section-y bg-surface-muted">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Por qué los negocios de Madrid eligen Copy 5
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.08}>
              <div className="h-full rounded-2xl bg-white p-7 shadow-card">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand text-white">
                  <b.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{b.title}</h3>
                <p className="mt-2 text-sm text-ink/70">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10">
          <LinkButton href="/contacto" variant="primary">
            Pide tu presupuesto
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
