export interface ServicePillar {
  title: string;
  description: string;
  icon: "image" | "pen-tool" | "signpost" | "printer";
  image?: string;
  /** true cuando `image` es una ilustración de marca (se muestra sin recortar) */
  illustration?: boolean;
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    title: "Cartelería de gran formato",
    description:
      "El corazón de Copy 5. Lonas, carteles y vinilos de gran tamaño con impresión nítida y colores que llaman la atención, listos para interior y exterior.",
    icon: "image",
    image: "/assets/copy5_granformato.png",
    illustration: true,
  },
  {
    title: "Rotulación",
    description:
      "Rótulos y lettering corporativo que dan identidad a tu negocio. Diseño, producción e instalación de tu imagen de marca en cualquier soporte.",
    icon: "pen-tool",
    image: "/assets/copy5_rotulacion.png",
    illustration: true,
  },
  {
    title: "Señalización",
    description:
      "Señalética y wayfinding profesional para que clientes y visitantes se orienten en tu espacio con claridad y buen diseño.",
    icon: "signpost",
    image: "/assets/copy5_senales.png",
    illustration: true,
  },
  {
    title: "Imprenta y tarjetas de visita",
    description:
      "Tarjetas de visita a color o B/N, flyers, sobres, carteles y papelería corporativa con la calidad de imprenta de toda la vida.",
    icon: "printer",
    image: "/assets/copy5_tarjetavisita.png",
    illustration: true,
  },
];

export interface ServiceBlock {
  id: string;
  title: string;
  intro: string;
  services: string[];
  images: { src: string; alt: string }[];
}

export const SERVICE_BLOCKS: ServiceBlock[] = [
  {
    id: "gran-formato",
    title: "Gran formato y rotulación",
    intro:
      "Nuestro fuerte. Damos visibilidad a tu marca con impresión de gran tamaño y rotulación a medida.",
    services: [
      "Cartelería gran formato",
      "Rotulación",
      "Señalización",
      "Lonas",
      "Pegatinas en vinilo",
      "Forex (PVC espumado)",
      "Placas de Dibond",
      "Metacrilato",
      "Photo-call",
      "Roll-up",
      "Pop-up",
      "Mostrador expositor",
    ],
    images: [
      { src: "/assets/trabajo_05.webp", alt: "Impresión de cartelería de gran formato realizada por Copy 5 en Chamberí, Madrid" },
      { src: "/assets/trabajo_08.webp", alt: "Roll-up y lona vertical de gran formato impresos por Copy 5 en Madrid" },
    ],
  },
  {
    id: "imprenta",
    title: "Imprenta y papelería",
    intro:
      "La calidad de la imprenta de toda la vida para tu papelería corporativa y tu día a día.",
    services: [
      "Tarjetas de visita (color y B/N)",
      "Flyers publicitarios",
      "Carteles y pósters",
      "Impresión de sobres",
      "Impresión de ilustraciones",
      "Impresión de fotografías",
      "Encuadernación",
      "Encapsulados y plastificados",
      "Fotocopias y plotter de planos",
      "Impresión digital",
    ],
    images: [
      { src: "/assets/producto_la_foto_3.webp", alt: "Trabajo de imprenta y papelería corporativa de Copy 5 en Chamberí, Madrid" },
    ],
  },
  {
    id: "textil",
    title: "Textil y regalo publicitario",
    intro:
      "Lleva tu marca puesta. Personalizamos textil y regalos de empresa.",
    services: [
      "Camisetas impresas / serigrafía textil",
      "Bordados",
      "Regalos publicitarios",
    ],
    images: [
      { src: "/assets/trabajo_06.webp", alt: "Textil y regalo publicitario personalizado por Copy 5 en Madrid" },
    ],
  },
];

export const PORTFOLIO = [
  { src: "/assets/trabajo_01.webp", alt: "Proyecto de rotulación y cartelería de gran formato de Copy 5 en Chamberí, Madrid", vertical: false },
  { src: "/assets/trabajo_05.webp", alt: "Impresión de gran formato realizada por Copy 5 para un negocio de Madrid", vertical: false },
  { src: "/assets/trabajo_06.webp", alt: "Trabajo de personalización textil y serigrafía de Copy 5 en Madrid", vertical: false },
  { src: "/assets/producto_la_foto_2.webp", alt: "Detalle de un trabajo de imprenta digital de Copy 5 en Chamberí", vertical: false },
  { src: "/assets/producto_la_foto_3.webp", alt: "Material gráfico y papelería corporativa producidos por Copy 5 en Madrid", vertical: false },
  { src: "/assets/trabajo_08.webp", alt: "Roll-up vertical de gran formato impreso por Copy 5 en Chamberí, Madrid", vertical: true },
];

export const PROCESS_STEPS = [
  {
    title: "Cuéntanos tu proyecto",
    description:
      "Escríbenos, llámanos o pásate por la imprenta y explícanos qué necesitas imprimir o rotular.",
  },
  {
    title: "Te asesoramos y presupuestamos",
    description:
      "Te ayudamos a elegir soporte, acabado y formato, y te pasamos un presupuesto a medida sin compromiso.",
  },
  {
    title: "Producimos con calidad",
    description:
      "Imprimimos y acabamos tu proyecto con técnica de gran formato y el cuidado de la imprenta de barrio.",
  },
  {
    title: "Recoges o te lo entregamos",
    description:
      "Pasas a recogerlo por Cristóbal Bordiú 40 o coordinamos la entrega de tu pedido.",
  },
];
