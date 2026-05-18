import ContactForm from "@/components/sections/ContactForm";
import ContactInfo from "@/components/sections/ContactInfo";
import MapEmbed from "@/components/sections/MapEmbed";

export default function ContactSection({
  withHeading = true,
}: {
  withHeading?: boolean;
}) {
  return (
    <section className="section-y bg-surface-muted" id="contacto">
      <div className="container-x">
        {withHeading && (
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Tu imprenta en Chamberí: hablemos de tu proyecto
            </h2>
            <p className="mt-4 text-lg text-ink/70">
              Escríbenos, llámanos o pásate por la imprenta en Chamberí. Te
              respondemos rápido.
            </p>
          </div>
        )}

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div>
            {withHeading ? (
              <h3 className="mb-5 text-xl font-semibold">
                Pide tu presupuesto de impresión o rotulación
              </h3>
            ) : (
              <h2 className="mb-5 text-xl font-semibold">
                Pide tu presupuesto de impresión o rotulación en Chamberí
              </h2>
            )}
            <ContactForm />
          </div>
          <div className="space-y-6">
            <ContactInfo headingLevel={withHeading ? "h3" : "h2"} />
            <MapEmbed className="h-72" />
          </div>
        </div>
      </div>
    </section>
  );
}
