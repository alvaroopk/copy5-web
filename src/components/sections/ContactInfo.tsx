"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { InstagramIcon, FacebookIcon } from "@/components/ui/SocialIcons";
import { BUSINESS, SCHEDULE } from "@/lib/constants";

export default function ContactInfo({
  headingLevel = "h3",
}: {
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="rounded-2xl border border-brand/10 bg-white p-6 shadow-card sm:p-8">
      <Heading className="text-xl font-semibold">
        Datos de contacto — Copy 5 Chamberí
      </Heading>
      <ul className="mt-5 space-y-4 text-sm text-ink/80">
        <li className="flex items-start gap-3">
          <MapPin size={20} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
          <span>{BUSINESS.addressFull} ({BUSINESS.addressArea})</span>
        </li>
        <li className="flex items-center gap-3">
          <Phone size={20} className="shrink-0 text-accent" aria-hidden="true" />
          <a
            href={BUSINESS.phoneHref}
            className="font-medium hover:text-accent"
          >
            {BUSINESS.phoneDisplay}
          </a>
        </li>
        <li className="flex items-center gap-3">
          <Mail size={20} className="shrink-0 text-accent" aria-hidden="true" />
          <a
            href={`mailto:${BUSINESS.email}`}
            className="break-all font-medium hover:text-accent"
          >
            {BUSINESS.email}
          </a>
        </li>
        <li className="flex items-start gap-3">
          <Clock size={20} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
          <div>
            {SCHEDULE.map((s) => (
              <p key={s.day}>
                <span className="font-medium">{s.day}:</span> {s.hours}
              </p>
            ))}
          </div>
        </li>
      </ul>

      <div className="mt-6 flex flex-wrap gap-3">
        <Button variant="secondary" onClick={copyEmail} type="button">
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? "Email copiado" : "Copiar email"}
        </Button>
        <a
          href={BUSINESS.mapsLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-brand/20 bg-white px-6 py-3 text-sm font-semibold text-brand transition-all hover:-translate-y-0.5 hover:border-brand"
        >
          <MapPin size={16} />
          Cómo llegar
        </a>
      </div>

      <div className="mt-6 flex gap-3">
        <a
          href={BUSINESS.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-brand/15 p-2.5 text-brand transition-colors hover:bg-brand hover:text-white"
          aria-label="Instagram de Copy 5"
        >
          <InstagramIcon className="h-5 w-5" />
        </a>
        <a
          href={BUSINESS.facebook}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-brand/15 p-2.5 text-brand transition-colors hover:bg-brand hover:text-white"
          aria-label="Facebook de Copy 5"
        >
          <FacebookIcon className="h-5 w-5" />
        </a>
      </div>
    </div>
  );
}
