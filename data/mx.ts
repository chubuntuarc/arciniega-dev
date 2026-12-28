export const mxSite = {
  brand: "Arciniega",
  url: "https://arciniega.dev/mx",
  title: "Sitios web para tu negocio | Arciniega",
  description:
    "Sitios web para negocios en México, con contacto directo por WhatsApp. Diseño y desarrollo desde Chihuahua.",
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

export function siteWhatsAppMessage(name: string) {
  return `¡Hola, Jesús! Vi tu página arciniega.dev y quiero un sitio como ${name}.`;
}
