import { BUSINESS } from "@/lib/constants";

export default function MapEmbed({ className = "" }: { className?: string }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-brand/10 shadow-card ${className}`}
    >
      <iframe
        src={BUSINESS.mapsEmbed}
        title={`Mapa de Copy 5 en ${BUSINESS.addressFull}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-full min-h-[320px] w-full border-0"
        allowFullScreen
      />
    </div>
  );
}
