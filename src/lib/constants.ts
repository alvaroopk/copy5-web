export const SITE_INDEXED = false;
export const ORIGINAL_URL = "https://www.fotocopias-copy5.com/";

export const SITE_URL = "https://copy5-web.vercel.app";

export const BUSINESS = {
  name: "Copy 5",
  legalName: "Copy 5",
  tagline: "Imprenta y cartelería de gran formato en Chamberí, Madrid",
  phoneDisplay: "915 34 10 94",
  phoneHref: "tel:+34915341094",
  email: "copy5@copy5sa.com",
  addressLine: "Cristóbal Bordiú 40",
  addressCity: "28003 Madrid",
  addressArea: "Chamberí",
  addressFull: "Cristóbal Bordiú 40, 28003 Madrid",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Cristóbal+Bordiú+40,+28003+Madrid",
  mapsEmbed:
    "https://www.google.com/maps?q=Crist%C3%B3bal%20Bordi%C3%BA%2040%2C%2028003%20Madrid&output=embed",
  instagram: "https://www.instagram.com/copy5sa",
  facebook: "https://www.facebook.com/255567984535029",
} as const;

export const SCHEDULE = [
  { day: "Lunes a Jueves", hours: "09:00–14:00 y 16:00–18:00" },
  { day: "Viernes", hours: "09:00–14:00" },
  { day: "Sábado y Domingo", hours: "Cerrado" },
] as const;

export const NAV_LINKS = [
  { label: "Inicio", href: "/" },
  { label: "Servicios", href: "/servicios" },
  { label: "Contacto", href: "/contacto" },
] as const;

export const SEO_LINKS = [
  { label: "Cartelería gran formato Chamberí", href: "/servicios#gran-formato" },
  { label: "Impresión de lonas Chamberí", href: "/servicios#gran-formato" },
  { label: "Imprimir Roll Up Chamberí", href: "/servicios#gran-formato" },
  { label: "Impresión de carteles Chamberí", href: "/servicios#imprenta" },
  { label: "Crear flyers publicitarios Chamberí", href: "/servicios#imprenta" },
  { label: "Impresión de ilustraciones Chamberí", href: "/servicios#imprenta" },
] as const;

export const LEGAL_LINKS = [
  { label: "Aviso legal", href: "/contacto" },
  { label: "Política de privacidad", href: "/contacto" },
  { label: "Política de cookies", href: "/contacto" },
] as const;
