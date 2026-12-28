export const mxSite = {
  url: "https://arciniega.dev/mx",
  title: "Sitios web para tu negocio | Arciniega",
  description:
    "Sitios web para negocios en México, con contacto directo por WhatsApp. Diseño y desarrollo claros y fáciles de usar en el celular.",
};

export const mxSites = [
  {
    name: "Ensō Tower Baja",
    description:
      "Desarrollo residencial frente al mar en Rosarito. Sitio bilingüe con botón de reserva y acceso por llamada y WhatsApp.",
    image: "/work/enso-tower.webp",
    imageAlt: "Página de inicio de Ensō Tower Baja con terraza frente al mar",
    href: "https://ensotowerbaja.com",
  },
  {
    name: "WeMake",
    description:
      "Uniformes, promocionales y publicidad en Tijuana. Menú por línea de producto, formulario de cotización y botón de WhatsApp.",
    image: "/work/wemake.webp",
    imageAlt: "Página de inicio de WeMake con productos promocionales",
    href: "https://wmideas.com",
  },
  {
    name: "Freddy Express",
    description:
      "Envío de paquetes puerta a puerta de Estados Unidos a México. Cotización y rastreo por WhatsApp desde el inicio.",
    image: "/work/freddy-express.webp",
    imageAlt: "Página de inicio de Freddy Express para envíos de EE. UU. a México",
    href: "https://paqueteriafreddyexpress.com",
  },
  {
    name: "IFB",
    description:
      "Logística binacional y consolidación de carga entre México y Estados Unidos, con servicios, nosotros y contacto.",
    image: "/work/ifb.webp",
    imageAlt: "Página de inicio de IFB para consolidación de carga binacional",
    href: "https://www.ifbrokers.us",
  },
];

export const mxSteps = [
  "Me cuentas de tu negocio por WhatsApp.",
  "Te envío una propuesta con alcance, precio y fecha de entrega.",
  "Diseño el sitio, lo revisas y lo publicamos.",
];

export const mxChips = [
  {
    label: "Landing para captar clientes",
    location: "chip-landing",
    message:
      "¡Hola, Jesús! Vi arciniega.dev y quiero cotizar una landing para captar clientes.",
  },
  {
    label: "Sitio para mi negocio",
    location: "chip-negocio",
    message:
      "¡Hola, Jesús! Vi arciniega.dev y quiero cotizar un sitio web para mi negocio.",
  },
  {
    label: "Renovar mi página actual",
    location: "chip-renovar",
    message:
      "¡Hola, Jesús! Vi arciniega.dev y quiero renovar la página actual de mi negocio.",
  },
];

export const mxValues = [
  "Trato directo, sin agencias ni intermediarios.",
  "Sitios rápidos en celular, listos para recibir campañas de Meta y Google.",
  "Entrega llave en mano con botón de WhatsApp y medición lista.",
];

export function siteWhatsAppMessage(name: string) {
  return `¡Hola, Jesús! Vi tu página arciniega.dev y quiero un sitio como ${name}.`;
}
