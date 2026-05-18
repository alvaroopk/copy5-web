"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { NAV_LINKS, BUSINESS } from "@/lib/constants";
import { LinkButton } from "@/components/ui/Button";

function subscribeScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

function useScrolled() {
  return useSyncExternalStore(
    subscribeScroll,
    () => window.scrollY > 12,
    () => false,
  );
}

export default function Navbar() {
  const scrolled = useScrolled();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openPath, setOpenPath] = useState(pathname);

  // Close the mobile menu whenever the route changes, without an effect.
  if (open && openPath !== pathname) {
    setOpen(false);
  }

  const toggle = () => {
    setOpenPath(pathname);
    setOpen((v) => !v);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 shadow-card backdrop-blur"
          : "bg-white/80 backdrop-blur"
      }`}
    >
      <div className="container-x flex h-20 items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2"
          aria-label="Copy 5 — Inicio"
        >
          <Image
            src="/assets/logo_copy5.png"
            alt="Logo de Copy 5"
            width={130}
            height={48}
            priority
            className="h-11 w-auto"
          />
        </Link>

        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Navegación principal"
        >
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-accent ${
                  active ? "text-accent" : "text-brand"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
          <LinkButton href="/contacto" variant="primary">
            Pide tu presupuesto
          </LinkButton>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <a
            href={BUSINESS.phoneHref}
            className="rounded-lg bg-accent p-2.5 text-white"
            aria-label={`Llamar al ${BUSINESS.phoneDisplay}`}
          >
            <Phone size={18} />
          </a>
          <button
            type="button"
            onClick={toggle}
            className="rounded-lg p-2.5 text-brand"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="border-t border-brand/10 bg-white md:hidden"
          aria-label="Navegación móvil"
        >
          <ul className="container-x flex flex-col py-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base font-medium text-brand hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-3">
              <LinkButton
                href="/contacto"
                variant="primary"
                className="w-full"
              >
                Pide tu presupuesto
              </LinkButton>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
