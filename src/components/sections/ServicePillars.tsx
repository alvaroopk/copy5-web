import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import ServiceIcon from "@/components/ui/ServiceIcon";
import Reveal from "@/components/ui/Reveal";
import { SERVICE_PILLARS } from "@/lib/services";

export default function ServicePillars() {
  return (
    <section className="section-y bg-surface">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Imprenta y gran formato en Chamberí para tu negocio
          </h2>
          <p className="mt-4 text-lg text-ink/70">
            De la tarjeta de visita a la lona que viste tu fachada. Cubrimos
            todo tu material gráfico bajo un mismo techo en Chamberí, con
            asesoramiento real y acabados que se notan.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {SERVICE_PILLARS.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.08}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand/10 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
                {pillar.image ? (
                  <div className="relative h-36 w-full overflow-hidden bg-brand/5 sm:h-44">
                    <Image
                      src={pillar.image}
                      alt={
                        pillar.illustration
                          ? `Ilustración del servicio de ${pillar.title.toLowerCase()} de Copy 5 en Chamberí, Madrid`
                          : `${pillar.title} — trabajo de Copy 5`
                      }
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className={
                        pillar.illustration
                          ? "object-contain p-5 transition-transform duration-500 group-hover:scale-105"
                          : "object-cover transition-transform duration-500 group-hover:scale-105"
                      }
                    />
                  </div>
                ) : (
                  <div className="flex h-36 w-full items-center justify-center bg-brand/5 sm:h-44">
                    <ServiceIcon
                      icon={pillar.icon}
                      className="h-14 w-14 text-brand-medium"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                    <ServiceIcon
                      icon={pillar.icon}
                      className="h-5 w-5 text-accent"
                    />
                  </div>
                  <h3 className="text-lg font-semibold">{pillar.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-ink/70">
                    {pillar.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-10">
          <LinkButton href="/servicios" variant="secondary">
            Ver todos los servicios
            <ArrowRight size={18} />
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
