import Image from "next/image";
import { MapPin, Award, Layers, ArrowRight } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { BUSINESS } from "@/lib/constants";

const args = [
  {
    icon: MapPin,
    title: "Trato cercano y personalizado",
    text: `Te asesoramos en persona, en ${BUSINESS.addressLine}.`,
  },
  {
    icon: Award,
    title: "Calidad profesional",
    text: "Equipo de impresión de gran formato y acabados cuidados.",
  },
  {
    icon: Layers,
    title: "Todo en un sitio",
    text: "De la tarjeta de visita a la lona, sin pasar por varios proveedores.",
  },
];

export default function About() {
  return (
    <section className="section-y bg-surface">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <Reveal className="order-2 lg:order-1">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Tu imprenta de confianza en el corazón de Chamberí
          </h2>
          <p className="mt-5 text-lg text-ink/75">
            En Copy 5 llevamos años imprimiendo las ideas de empresas y vecinos
            de Madrid. Somos una imprenta de barrio con la técnica de un gran
            taller de artes gráficas: te atendemos cara a cara, entendemos lo
            que necesitas y lo resolvemos sin rodeos. Desde una urgencia de
            última hora hasta el proyecto de cartelería que viste todo un
            comercio, ponemos el mismo cuidado en cada trabajo. Aquí no eres un
            pedido más: eres un vecino al que le ponemos cara.
          </p>

          <ul className="mt-8 space-y-5">
            {args.map((a) => (
              <li key={a.title} className="flex gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                  <a.icon className="h-5 w-5 text-accent" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-semibold">{a.title}</h3>
                  <p className="text-sm text-ink/70">{a.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-9">
            <LinkButton href={BUSINESS.mapsLink} variant="secondary" external>
              Conócenos — Cómo llegar
              <ArrowRight size={18} />
            </LinkButton>
          </div>
        </Reveal>

        <Reveal className="order-1 lg:order-2" delay={0.1}>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-card">
            <Image
              src="/assets/producto_la_foto_2.webp"
              alt="Trabajo de imprenta realizado por el equipo de Copy 5 en Chamberí"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
