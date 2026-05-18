import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import {
  BUSINESS,
  SCHEDULE,
  SEO_LINKS,
  LEGAL_LINKS,
  NAV_LINKS,
} from "@/lib/constants";
import { InstagramIcon, FacebookIcon } from "@/components/ui/SocialIcons";

export default function Footer() {
  return (
    <footer className="bg-brand text-white">
      <div className="container-x grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image
            src="/assets/logo_copy5.png"
            alt="Logo de Copy 5"
            width={150}
            height={56}
            className="h-14 w-auto rounded bg-white/95 p-2"
          />
          <p className="mt-4 text-sm text-white/70">
            Tu imprenta de gran formato, rotulación y papelería en Chamberí,
            Madrid. Presupuesto sin compromiso.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={BUSINESS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/25 p-2.5 transition-colors hover:bg-white/10"
              aria-label="Instagram de Copy 5"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a
              href={BUSINESS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/25 p-2.5 transition-colors hover:bg-white/10"
              aria-label="Facebook de Copy 5"
            >
              <FacebookIcon className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div>
          <h2 className="text-base font-semibold text-white">Contacto</h2>
          <ul className="mt-4 space-y-3 text-sm text-white/75">
            <li className="flex items-start gap-2">
              <MapPin size={18} className="mt-0.5 shrink-0 text-accent" />
              <span>{BUSINESS.addressFull}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={18} className="shrink-0 text-accent" />
              <a href={BUSINESS.phoneHref} className="hover:text-white">
                {BUSINESS.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={18} className="shrink-0 text-accent" />
              <a
                href={`mailto:${BUSINESS.email}`}
                className="break-all hover:text-white"
              >
                {BUSINESS.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Clock size={18} className="mt-0.5 shrink-0 text-accent" />
              <div>
                {SCHEDULE.map((s) => (
                  <p key={s.day}>
                    <span className="font-medium text-white/90">{s.day}:</span>{" "}
                    {s.hours}
                  </p>
                ))}
              </div>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-base font-semibold text-white">
            Enlaces de interés
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            {SEO_LINKS.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-base font-semibold text-white">Navegación</h2>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <h2 className="mt-6 text-base font-semibold text-white">Legal</h2>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            {LEGAL_LINKS.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-xs text-white/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}. Todos los derechos
            reservados.
          </p>
          <p>Imprenta · Rotulación · Gran formato — Chamberí, Madrid</p>
        </div>
      </div>
    </footer>
  );
}
