import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const markdownPages: Record<string, string> = {
  "/mx": `# Catálogo digital para tu negocio

Jesús Arciniega diseña y desarrolla sitios web rápidos y fáciles de usar en el celular, para que tus clientes entiendan lo que ofreces y te escriban.

## Qué ganas

- Tus clientes ven tus servicios en un solo enlace, desde el celular.
- Te escriben por WhatsApp sin buscar tu número.
- El sitio queda preparado para Google y para asistentes como ChatGPT.
- Es a la medida del negocio, no una plantilla genérica.
- Facilidad de pago y facturación.

Tener el sitio es tener un catálogo digital profesional.

## Contacto

WhatsApp: https://wa.me/526141578690
Landing: https://arciniega.dev/mx
Privacidad: https://arciniega.dev/privacidad
`,
  "/": `# Jesus Arciniega

Senior Frontend and Full-stack Software Engineer. Portfolio: https://arciniega.dev/
Spanish sales landing: https://arciniega.dev/mx
WhatsApp: https://wa.me/526141578690
`,
  "/privacidad": `# Aviso de privacidad

Jesús Arciniega usa el número y el mensaje de WhatsApp solo para responder y preparar una propuesta. El sitio usa Google Analytics y Meta Pixel para medir visitas y clics. Contacto: https://wa.me/526141578690
`,
};

const knownPaths = new Set([
  "/",
  "/mx",
  "/mx.md",
  "/privacidad",
  "/llms.txt",
  "/sitemap.xml",
  "/robots.txt",
  "/work/sola-wood-flowers",
  "/work/headless-shopify-plus",
  "/work/btp-crm",
  "/work/btp-performance",
]);

function wantsMarkdown(request: NextRequest) {
  return (request.headers.get("accept") || "").includes("text/markdown");
}

function markdownResponse(body: string, status = 200) {
  return new NextResponse(body, {
    status,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
    },
  });
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (!wantsMarkdown(request)) {
    const response = NextResponse.next();
    response.headers.set("Vary", "Accept");
    return response;
  }

  if (markdownPages[pathname]) {
    return markdownResponse(markdownPages[pathname]);
  }

  if (!knownPaths.has(pathname) && !pathname.startsWith("/_next/")) {
    return markdownResponse(
      `# Página no encontrada

Esa ruta no existe en arciniega.dev. Vuelve a https://arciniega.dev/mx, revisa https://arciniega.dev/sitemap.xml o lee https://arciniega.dev/llms.txt.
`,
      404
    );
  }

  const response = NextResponse.next();
  response.headers.set("Vary", "Accept");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
