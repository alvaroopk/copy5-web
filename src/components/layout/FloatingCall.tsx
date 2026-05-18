import { Phone } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

export default function FloatingCall() {
  return (
    <a
      href={BUSINESS.phoneHref}
      className="fixed bottom-20 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white shadow-card-hover transition-transform hover:scale-105 md:hidden"
      aria-label={`Llamar a Copy 5 al ${BUSINESS.phoneDisplay}`}
    >
      <Phone size={24} />
    </a>
  );
}
