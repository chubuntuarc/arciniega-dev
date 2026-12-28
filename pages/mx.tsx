import Head from "next/head";
import Link from "next/link";
import { Inter, Newsreader } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import WhatsAppCta from "../components/WhatsAppCta";
import {
  mxAbout,
  mxBenefits,
  mxChips,
  mxFaqs,
  mxSite,
  mxSites,
  mxSteps,
  siteWhatsAppMessage,
} from "../data/mx";
import styles from "../styles/mx.module.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

const newsreader = Newsreader({
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600"],
  fallback: ["Georgia", "Times New Roman", "serif"],
  adjustFontFallback: false,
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

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: mxFaqs.map((item) => ({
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
          >
            Ver sitio ↗
          </a>
        </div>
      </div>
    </li>
  );
}

export default function MxPage() {
  const heroRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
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
    const root = pageRef.current;
    if (!root || reducedMotion) {
      root?.style.setProperty("--scroll", "0");
      root?.style.setProperty("--footer-progress", "0");
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      root.style.setProperty("--scroll", `${window.scrollY}`);
      const footer = footerRef.current;
      if (!footer) {
        return;
      }
      const rect = footer.getBoundingClientRect();
      const span = window.innerHeight + rect.height;
      const progress = Math.min(
        1,
        Math.max(0, (window.innerHeight - rect.top) / span)
      );
      root.style.setProperty("--footer-progress", progress.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, [reducedMotion]);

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
      } ${scrolled ? styles.pageScrolled : ""} ${inter.className}`}
      style={{
        ["--font-sans" as string]: inter.style.fontFamily,
        ["--font-display" as string]: newsreader.style.fontFamily,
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
            <a href="#beneficios">Cómo ayuda</a>
            <a href="#sitios">Ejemplos</a>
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
          <div className={styles.heroAmbient} aria-hidden="true">
            <span className={styles.heroDepth} />
            <span className={`${styles.heroOrb} ${styles.heroOrbA}`} />
            <span className={`${styles.heroOrb} ${styles.heroOrbB}`} />
            <span className={`${styles.heroOrb} ${styles.heroOrbC}`} />
            <span className={styles.heroGrid} />
            <span className={styles.heroSweep} />
          </div>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Diseño y desarrollo web a la medida</p>
            <h1 id="hero-heading">
              Tus clientes entienden lo que ofreces y te escriben
            </h1>
            <p className={styles.lede}>
              Te hago un catálogo digital profesional, rápido y fácil de usar en
              el celular. Ganas una página clara para que te encuentren y te
              contacten.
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
              <li>Facilidad de pago y facturación.</li>
            </ul>
          </div>
        </section>

        <section
          className={styles.section}
          id="beneficios"
          aria-labelledby="beneficios-heading"
        >
          <div className={styles.sectionInner}>
            <h2 id="beneficios-heading">Cómo ayuda a tu negocio</h2>
            <p className={styles.sectionLead}>
              Tener tu sitio es tener un catálogo digital profesional: tus
              clientes ven lo que ofreces, lo entienden y te contactan.
            </p>
            <ul className={styles.benefitGrid}>
              {mxBenefits.map((benefit, index) => (
                <li className={styles.benefitCard} key={benefit.title}>
                  <span className={styles.benefitIndex}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.text}</p>
                </li>
              ))}
            </ul>
            <WhatsAppCta className={styles.primaryCta} location="beneficios">
              <WhatsAppIcon size={18} />
              Escríbeme por WhatsApp
            </WhatsAppCta>
          </div>
        </section>

        <section
          className={styles.section}
          id="sitios"
          aria-labelledby="sitios-heading"
        >
          <h2 id="sitios-heading" data-reveal="">
            Ejemplos de sitios publicados
          </h2>
          <ul className={styles.siteShowcase}>
            {mxSites.map((item) => (
              <SiteCard item={item} key={item.name} />
            ))}
          </ul>
        </section>
      </main>

      <section
        className={styles.proceso}
        id="proceso"
        aria-labelledby="proceso-heading"
      >
        <div className={styles.sectionInner}>
          <h2 id="proceso-heading" data-reveal="">
            Cómo trabajamos
          </h2>
          <ol className={styles.steps}>
            {mxSteps.map((step) => (
              <li data-reveal="" key={step}>
                {step}
              </li>
            ))}
          </ol>
          <p className={styles.procesoNote}>
            El precio depende de las páginas y las funciones que necesite tu
            negocio. Hay facilidad de pago y facturación.
          </p>
        </div>
      </section>

      <section className={styles.about} aria-labelledby="about-heading">
        <div className={styles.sectionInner}>
          <h2 id="about-heading" data-reveal="">
            Quién soy
          </h2>
          <div className={styles.aboutCopy} data-reveal="">
            <p>{mxAbout.intro}</p>
            <p>{mxAbout.detail}</p>
          </div>
        </div>
      </section>

      <section className={styles.faq} id="faq" aria-labelledby="faq-heading">
        <div className={styles.sectionInner}>
          <h2 id="faq-heading">Preguntas frecuentes</h2>
          <div className={styles.faqList}>
            {mxFaqs.map((item) => (
              <details className={styles.faqItem} key={item.question}>
                <summary>
                  <span>{item.question}</span>
                  <span className={styles.faqIcon} aria-hidden="true" />
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section
        className={styles.chipsSection}
        id="contacto"
        aria-labelledby="chips-heading"
      >
        <div className={styles.sectionInner}>
          <h2 id="chips-heading" data-reveal="">
            Cuéntame qué necesitas
          </h2>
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

      <section
        ref={closeRef}
        className={styles.close}
        data-reveal=""
        aria-labelledby="close-heading"
      >
        <div className={styles.sectionInner}>
          <h2 id="close-heading">¿Listo para tu catálogo digital?</h2>
          <p>
            Si tus clientes ya buscan en Google o le preguntan a ChatGPT, tu
            negocio necesita una página clara. Escríbeme hoy y te envío una
            propuesta con alcance y fecha.
          </p>
          <WhatsAppCta className={styles.brandCta} location="cierre">
            Escríbeme por WhatsApp
          </WhatsAppCta>
        </div>
      </section>

      <footer ref={footerRef} className={styles.footer}>
        <div className={styles.footerAmbient} aria-hidden="true">
          <span className={styles.footerDepth} />
          <span className={styles.footerGrid} />
        </div>
        <div className={styles.footerInner}>
          <Link className={styles.backLink} href="/">
            Ver portafolio profesional (en inglés)
          </Link>
          <Link className={styles.backLink} href="/privacidad">
            Aviso de privacidad
          </Link>
        </div>
      </footer>

      {heroOut && !nearEnd ? (
        <div className={styles.stickyBar}>
          <WhatsAppCta className={styles.primaryCta} location="sticky">
            Escríbeme por WhatsApp
          </WhatsAppCta>
        </div>
      ) : null}
    </div>
  );
}
