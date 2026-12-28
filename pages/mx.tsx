import Head from "next/head";
import Link from "next/link";
import { Petrona, Source_Sans_3 } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import WhatsAppCta, { WHATSAPP_PHONE } from "../components/WhatsAppCta";
import {
  mxAbout,
  mxBenefits,
  mxChips,
  mxSite,
  mxSites,
  mxSteps,
  siteWhatsAppMessage,
} from "../data/mx";
import styles from "../styles/mx.module.css";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

const petrona = Petrona({
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600"],
});

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Catálogo digital para tu negocio",
  serviceType: "Diseño y desarrollo de sitios web",
  description: mxSite.description,
  url: mxSite.url,
  areaServed: "MX",
  provider: {
    "@type": "Person",
    name: "Jesús Arciniega",
    url: "https://arciniega.dev",
    description:
      "Diseño y desarrollo sitios web rápidos y fáciles de usar en el celular, para negocios en México.",
    telephone: "+526141578690",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chihuahua",
      addressCountry: "MX",
    },
  },
};

const visibleFaqs = [
  {
    question: "¿Es una plantilla o un sitio a la medida?",
    answer:
      "A la medida. Cada sitio publicado se armó para ese negocio, y el tuyo también.",
  },
  {
    question: "¿Hay facilidad de pago y facturación?",
    answer:
      "Sí. Hay facilidad de pago y se puede facturar. El precio depende de las páginas y las funciones. Cómo se paga, cómo se factura, el alcance y la fecha quedan escritos en la propuesta.",
  },
  {
    question: "¿Cómo empiezo?",
    answer:
      "Me escribes, me cuentas del negocio y te respondo con alcance, precio y fecha. Si ya tienes página, dime qué no está funcionando.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: visibleFaqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

function WhatsAppIcon({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="currentColor"
        d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.41a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 13.99c-.24.68-1.4 1.25-1.94 1.33-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.93-4.36-.14-.19-1.15-1.53-1.15-2.92 0-1.39.73-2.07.99-2.35.26-.28.57-.35.76-.35h.55c.17 0 .41-.07.64.49.24.58.81 2 .88 2.14.07.14.12.31.02.5-.1.19-.14.31-.28.48-.14.17-.3.37-.42.5-.14.14-.28.29-.12.56.16.28.71 1.17 1.53 1.9 1.05.93 1.94 1.22 2.21 1.36.28.14.44.12.6-.07.17-.19.7-.81.89-1.09.19-.28.37-.23.64-.14.26.1 1.67.79 1.96.93.28.14.47.21.54.33.07.12.07.68-.17 1.36z"
      />
    </svg>
  );
}

function BrandMark({ draw }: { draw: boolean }) {
  return (
    <svg
      className={`${styles.brandMark} ${draw ? styles.brandMarkDraw : ""}`}
      viewBox="0 0 128 128"
      aria-hidden="true"
      focusable="false"
    >
      <circle className={styles.brandDisc} cx="64" cy="64" r="64" />
      <circle className={styles.brandRing} cx="57.8" cy="64" r="28.4" />
      <rect
        className={styles.brandStem}
        x="87.9"
        y="33.6"
        width="3.5"
        height="60.8"
        rx="0.3"
      />
    </svg>
  );
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return reduced;
}

function SiteCard({ item }: { item: (typeof mxSites)[number] }) {
  return (
    <li className={styles.siteCard} data-reveal="">
      <a
        className={styles.siteMedia}
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Ver sitio de ${item.name}`}
      >
        <img
          src={item.image}
          alt={item.imageAlt}
          width={1280}
          height={800}
          loading="lazy"
        />
      </a>
      <div className={styles.siteCopy}>
        <h3>{item.name}</h3>
        <p className={styles.siteDesc}>{item.description}</p>
        <div className={styles.siteActions}>
          <WhatsAppCta
            className={styles.cardPrimary}
            location={`sitios-${item.name}`}
            message={siteWhatsAppMessage(item.name)}
          >
            Quiero un sitio así
          </WhatsAppCta>
          <a
            className={styles.cardSecondary}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ver sitio de ${item.name}, se abre en otra pestaña`}
          >
            Ver sitio
          </a>
        </div>
      </div>
    </li>
  );
}

export default function MxPage() {
  const heroRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const [heroOut, setHeroOut] = useState(false);
  const [nearEnd, setNearEnd] = useState(false);
  const [revealReady, setRevealReady] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const previous = {
      htmlBg: html.style.background,
      bodyBg: body.style.background,
      bodyColor: body.style.color,
    };
    html.style.background = "#f6f5f2";
    body.style.background = "#f6f5f2";
    body.style.color = "#141414";
    return () => {
      html.style.background = previous.htmlBg;
      body.style.background = previous.bodyBg;
      body.style.color = previous.bodyColor;
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const node = heroRef.current;
    if (!node) {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setHeroOut(!entry.isIntersecting);
      },
      { threshold: 0 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = closeRef.current;
    if (!node) {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setNearEnd(entry.isIntersecting);
      },
      { threshold: 0.18, rootMargin: "0px 0px -12% 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) {
      return;
    }
    const nodes = Array.from(root.querySelectorAll("[data-reveal]"));
    setRevealReady(true);
    const reveal = (node: Element) => node.classList.add(styles.revealed);
    if (reducedMotion) {
      nodes.forEach(reveal);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -4% 0px" }
    );
    nodes.forEach((node) => {
      const rect = node.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        reveal(node);
        return;
      }
      observer.observe(node);
    });
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <div
      ref={pageRef}
      className={`${styles.page} ${revealReady ? styles.revealReady : ""} ${
        heroOut && !nearEnd ? styles.pageSticky : ""
      } ${scrolled ? styles.pageScrolled : ""} ${sourceSans.className}`}
      style={{
        ["--font-sans" as string]: sourceSans.style.fontFamily,
        ["--font-display" as string]: petrona.style.fontFamily,
      }}
    >
      <Head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <meta name="theme-color" content="#f6f5f2" />
        <title>{mxSite.title}</title>
        <meta name="description" content={mxSite.description} />
        <link rel="canonical" href={mxSite.url} />
        <link rel="alternate" hrefLang="es-MX" href={mxSite.url} />
        <link rel="alternate" hrefLang="en" href="https://arciniega.dev/" />
        <link rel="alternate" hrefLang="x-default" href="https://arciniega.dev/" />
        <link
          rel="alternate"
          type="text/markdown"
          href="https://arciniega.dev/mx.md"
        />
        <meta name="robots" content="index,follow" />
        <meta name="is-agentic-site-type" content="business" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="es_MX" />
        <meta property="og:title" content={mxSite.title} />
        <meta property="og:description" content={mxSite.description} />
        <meta property="og:url" content={mxSite.url} />
        <meta property="og:image" content="https://arciniega.dev/og.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={mxSite.title} />
        <meta name="twitter:description" content={mxSite.description} />
        <meta name="twitter:image" content="https://arciniega.dev/og.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </Head>

      <a className={styles.skip} href="#content">
        Saltar al contenido
      </a>

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/mx" className={styles.brand} aria-label="Arciniega">
            <BrandMark draw={!reducedMotion} />
          </Link>
          <nav className={styles.nav} aria-label="Secciones de la página">
            <a href="#sitios">Ejemplos</a>
            <a href="#beneficios">Cómo ayuda</a>
            <a href="#proceso">Proceso</a>
            <a href="#contacto">Contacto</a>
          </nav>
          <WhatsAppCta className={styles.headerCta} location="header">
            <WhatsAppIcon size={16} />
            Escríbeme
          </WhatsAppCta>
        </div>
      </header>

      <main id="content" className={styles.main}>
        <section
          ref={heroRef}
          className={styles.hero}
          aria-labelledby="hero-heading"
        >
          <div className={styles.heroCopy}>
            <h1 id="hero-heading">
              Tus clientes entienden lo que ofreces y te escriben
            </h1>
            <p className={styles.lede}>
              Un catálogo digital es una página clara con lo que ofreces, para
              que tus clientes te encuentren y te escriban. Te la hago
              profesional, rápida y fácil de usar en el celular.
            </p>
            <div className={styles.ctaBlock}>
              <div className={styles.ctaRow}>
                <WhatsAppCta className={styles.primaryCta} location="hero">
                  <WhatsAppIcon size={18} />
                  Escríbeme por WhatsApp
                </WhatsAppCta>
                <a className={styles.secondaryCta} href="#sitios">
                  Ver ejemplos
                </a>
              </div>
              <p className={styles.trustLine}>
                Respuesta directa por WhatsApp. Sin compromiso.
              </p>
            </div>
            <ul className={styles.gainList}>
              <li>Ven tus servicios en un solo enlace, desde el celular.</li>
              <li>Te escriben por WhatsApp sin buscar tu número.</li>
              <li>Queda preparado para Google y para asistentes como ChatGPT.</li>
              <li>Es a la medida de tu negocio, no una plantilla genérica.</li>
              <li>Hay facilidad de pago y se puede facturar.</li>
            </ul>
          </div>
          <a className={styles.heroProof} href="#sitios">
            <img
              src="/work/wemake.webp"
              alt="Página de inicio de WeMake, con botón para cotizar por WhatsApp"
              width={1280}
              height={800}
            />
            <span>WeMake, un sitio ya publicado</span>
          </a>
        </section>

        <section
          className={styles.section}
          id="sitios"
          aria-labelledby="sitios-heading"
        >
          <div className={styles.sectionInner}>
            <h2 id="sitios-heading">Sitios que ya están publicados</h2>
            <p className={styles.asideNote}>
              ¿Es una plantilla o un sitio a la medida? A la medida. Cada uno de
              estos se armó para ese negocio, y el tuyo también.
            </p>
          </div>
          <ul className={styles.siteShowcase}>
            {mxSites.map((item) => (
              <SiteCard item={item} key={item.name} />
            ))}
          </ul>
        </section>

        <section
          className={styles.section}
          id="beneficios"
          aria-labelledby="beneficios-heading"
        >
          <div className={styles.sectionInner}>
            <h2 id="beneficios-heading">Lo que cambia cuando el enlace es claro</h2>
            <ul className={styles.changeList}>
              {mxBenefits.map((benefit) => (
                <li key={benefit.title}>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <section
        className={styles.proceso}
        id="proceso"
        aria-labelledby="proceso-heading"
      >
        <div className={styles.sectionInner}>
          <h2 id="proceso-heading">Tres pasos. El precio llega por escrito en la propuesta</h2>
          <ol className={styles.steps}>
            {mxSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p className={styles.procesoNote}>
            ¿Hay facilidad de pago y facturación? Sí. Hay facilidad de pago y se
            puede facturar. El precio depende de las páginas y las funciones.
            Cómo se paga, cómo se factura, el alcance y la fecha quedan escritos
            en la propuesta.
          </p>
          <WhatsAppCta className={styles.primaryCta} location="proceso">
            <WhatsAppIcon size={18} />
            Escríbeme por WhatsApp
          </WhatsAppCta>
        </div>
      </section>

      <section className={styles.about} id="quien" aria-labelledby="about-heading">
        <div className={styles.sectionInner}>
          <h2 id="about-heading">Jesús Arciniega</h2>
          <div className={styles.aboutCopy}>
            <p>{mxAbout.intro}</p>
            <p>{mxAbout.detail}</p>
          </div>
        </div>
      </section>

      <section
        ref={closeRef}
        className={styles.close}
        id="contacto"
        aria-labelledby="close-heading"
      >
        <div className={styles.sectionInner}>
          <h2 id="close-heading">La propuesta llega con alcance, precio y fecha</h2>
          <p>
            ¿Cómo empiezo? Me escribes, me cuentas del negocio y te respondo con
            alcance, precio y fecha. Hay facilidad de pago y se puede facturar;
            esas condiciones también quedan en la propuesta. Si ya tienes
            página, dime qué no está funcionando.
          </p>
          <p className={styles.phoneLine}>
            Si WhatsApp no abre, llama o escribe al{" "}
            <a href={`tel:+${WHATSAPP_PHONE}`}>+52 614 157 8690</a>.
          </p>
          <WhatsAppCta className={styles.brandCta} location="cierre">
            <WhatsAppIcon size={18} />
            Escríbeme por WhatsApp
          </WhatsAppCta>
          <div className={styles.chipRow}>
            {mxChips.map((chip) => (
              <WhatsAppCta
                key={chip.location}
                className={styles.chip}
                location={chip.location}
                message={chip.message}
              >
                {chip.label}
              </WhatsAppCta>
            ))}
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <Link className={styles.backLink} href="/">
            Ver portafolio profesional (en inglés)
          </Link>
          <Link className={styles.backLink} href="/privacidad">
            Aviso de privacidad
          </Link>
          <a className={styles.backLink} href={`tel:+${WHATSAPP_PHONE}`}>
            +52 614 157 8690
          </a>
        </div>
      </footer>

      {heroOut && !nearEnd ? (
        <div className={styles.stickyBar}>
          <WhatsAppCta className={styles.primaryCta} location="sticky">
            <WhatsAppIcon size={18} />
            Escríbeme por WhatsApp
          </WhatsAppCta>
        </div>
      ) : null}
    </div>
  );
}
