"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface FormValues {
  name: string;
  email: string;
  phone?: string;
  message: string;
  privacy: boolean;
}

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>();
  const [sent, setSent] = useState(false);

  const onSubmit = handleSubmit(async () => {
    // Demo: simulate a submission. No real backend in this rebuild proposal.
    await new Promise((r) => setTimeout(r, 600));
    setSent(true);
    reset();
  });

  if (sent) {
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-4 rounded-2xl border border-brand/10 bg-white p-10 text-center shadow-card"
      >
        <CheckCircle className="h-12 w-12 text-accent" aria-hidden="true" />
        <h3 className="text-xl font-semibold">¡Solicitud enviada!</h3>
        <p className="text-ink/70">
          Gracias por contactar con Copy 5. Te responderemos lo antes posible
          con un presupuesto a medida.
        </p>
        <Button variant="secondary" onClick={() => setSent(false)}>
          Enviar otra solicitud
        </Button>
      </div>
    );
  }

  const fieldBase =
    "w-full rounded-lg border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20";

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-2xl border border-brand/10 bg-white p-6 shadow-card sm:p-8"
    >
      <div className="space-y-5">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
            Nombre <span className="text-accent">*</span>
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            aria-invalid={!!errors.name}
            className={`${fieldBase} ${
              errors.name ? "border-red-400" : "border-brand/15"
            }`}
            {...register("name", { required: "Indica tu nombre" })}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
              Email <span className="text-accent">*</span>
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              aria-invalid={!!errors.email}
              className={`${fieldBase} ${
                errors.email ? "border-red-400" : "border-brand/15"
              }`}
              {...register("email", {
                required: "Indica tu email",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Email no válido",
                },
              })}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">
              Teléfono
            </label>
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              className={`${fieldBase} border-brand/15`}
              {...register("phone")}
            />
          </div>
        </div>

        <div>
          <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
            Mensaje <span className="text-accent">*</span>
          </label>
          <textarea
            id="message"
            rows={5}
            aria-invalid={!!errors.message}
            placeholder="Cuéntanos qué necesitas imprimir o rotular"
            className={`${fieldBase} resize-y ${
              errors.message ? "border-red-400" : "border-brand/15"
            }`}
            {...register("message", { required: "Escribe tu mensaje" })}
          />
          {errors.message && (
            <p className="mt-1 text-xs text-red-600">
              {errors.message.message}
            </p>
          )}
        </div>

        <div>
          <label className="flex items-start gap-3 text-sm text-ink/80">
            <input
              type="checkbox"
              className="mt-0.5 h-4 w-4 rounded border-brand/30 text-accent focus:ring-accent"
              aria-invalid={!!errors.privacy}
              {...register("privacy", {
                required: "Debes aceptar la política de protección de datos",
              })}
            />
            <span>
              Acepto la política de protección de datos{" "}
              <span className="text-accent">*</span>
            </span>
          </label>
          {errors.privacy && (
            <p className="mt-1 text-xs text-red-600">
              {errors.privacy.message}
            </p>
          )}
        </div>

        <Button type="submit" disabled={isSubmitting} className="w-full">
          <Send size={18} />
          {isSubmitting ? "Enviando..." : "Enviar solicitud"}
        </Button>
      </div>
    </form>
  );
}
