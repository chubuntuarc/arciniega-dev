import { AnchorHTMLAttributes, ReactNode } from "react";

export const WHATSAPP_PHONE = "5216141561723";
export const WHATSAPP_DEFAULT_MESSAGE =
  "¡Hola, Jesús! Vi tu página arciniega.dev y quiero cotizar un sitio web para mi negocio.";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: any[]) => void;
  }
}

export function whatsappHref(message: string = WHATSAPP_DEFAULT_MESSAGE) {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export function trackWhatsAppClick(location: string) {
  if (typeof window === "undefined") {
    return;
  }
  if (typeof window.fbq === "function") {
    window.fbq("track", "Contact", { content_name: location });
  }
  if (typeof window.gtag === "function") {
    window.gtag("event", "whatsapp_click", { location });
  }
}

type WhatsAppCtaProps = {
  location: string;
  message?: string;
  className?: string;
  children: ReactNode;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick">;

export default function WhatsAppCta({
  location,
  message = WHATSAPP_DEFAULT_MESSAGE,
  className,
  children,
  ...rest
}: WhatsAppCtaProps) {
  return (
    <a
      {...rest}
      className={className}
      href={whatsappHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(location)}
    >
      {children}
    </a>
  );
}
