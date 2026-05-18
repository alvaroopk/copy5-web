import { LinkButton } from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { PROCESS_STEPS } from "@/lib/services";

export default function Process() {
  return (
    <section className="section-y bg-brand">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Cómo trabajamos tu proyecto de imprenta y rotulación
          </h2>
        </Reveal>

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.08}>
              <li className="h-full rounded-2xl bg-white/5 p-7 ring-1 ring-white/10">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent text-lg font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-white/70">
                  {step.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>

        <div className="mt-10">
          <LinkButton href="/contacto" variant="primary">
            Pide tu presupuesto
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
