import Head from "next/head";
import Link from "next/link";
import { Inter } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import WhatsAppCta from "../components/WhatsAppCta";
import {
  mxChips,
  mxSite,
  mxSites,
  mxSteps,
  mxValues,
  siteWhatsAppMessage,
} from "../data/mx";
import styles from "../styles/mx.module.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Sitios web para tu negocio",
  description: mxSite.description,
  url: mxSite.url,
  areaServed: "MX",
  provider: {
    "@type": "Person",
    name: "Jesús Arciniega",
    url: "https://arciniega.dev",
    address: {
      "@type": "PostalAddress",
      addressCountry: "MX",
    },
  },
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

function HeroVisual() {
  const reducedMotion = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const shown = reducedMotion ? 0 : index;
  const active = mxSites[shown];

  useEffect(() => {
    if (reducedMotion || paused) {
      return;
    }
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % mxSites.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion]);

  return (
    <div
      className={`${styles.heroVisual} ${styles.heroEnterVisual}`}
      tabIndex={0}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {mxSites.map((item, slideIndex) => (
        <img
          key={item.name}
          className={`${styles.heroSlide} ${
            slideIndex === shown ? styles.heroSlideActive : ""
          }`}
          src={item.image}
          alt={slideIndex === shown ? item.imageAlt : ""}
          width={1280}
          height={800}
          fetchPriority={slideIndex === 0 ? "high" : "low"}
          loading={slideIndex === 0 ? "eager" : "lazy"}
        />
      ))}
      <div className={styles.heroVisualMeta}>
        <p className={styles.heroCaption}>{active.name}</p>
        <div className={styles.heroDots} aria-label="Sitios publicados">
          {mxSites.map((item, slideIndex) => (
            <button
              key={item.name}
              type="button"
              className={`${styles.heroDot} ${
                slideIndex === shown ? styles.heroDotActive : ""
              }`}
              aria-label={`Ver ${item.name}`}
              aria-current={slideIndex === shown ? "true" : undefined}
              onClick={() => setIndex(slideIndex)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function MxPage() {
  const heroRef = useRef<HTMLElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const [heroOut, setHeroOut] = useState(false);
  const [revealReady, setRevealReady] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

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
        heroOut ? styles.pageSticky : ""
      } ${inter.className}`}
      style={{ ["--font-sans" as string]: inter.style.fontFamily }}
    >
      <Head>
        <title>{mxSite.title}</title>
        <meta name="description" content={mxSite.description} />
        <link rel="canonical" href={mxSite.url} />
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
      </Head>

      <a className={styles.skip} href="#content">
        Saltar al contenido
      </a>

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/mx" className={styles.brand} aria-label="Arciniega">
            <img src="/arc-logo.svg" alt="" width={36} height={36} />
          </Link>
          <WhatsAppCta className={styles.headerCta} location="header">
            <WhatsAppIcon size={16} />
            Cotizar ahora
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
            <p className={styles.kicker}>México</p>
            <h1 id="hero-heading" className={styles.heroEnterHeading}>
              Sitios web para tu negocio, con contacto directo por WhatsApp
            </h1>
            <p className={`${styles.lede} ${styles.heroEnterLede}`}>
              Diseño y desarrollo sitios web rápidos y fáciles de usar en el
              celular, para que tus clientes entiendan lo que ofreces y te
              escriban.
            </p>
            <div className={`${styles.ctaBlock} ${styles.heroEnterCtas}`}>
              <div className={styles.ctaRow}>
                <WhatsAppCta className={styles.primaryCta} location="hero">
                  <WhatsAppIcon size={18} />
                  Cotizar mi sitio por WhatsApp
                  <span className={styles.pulseDot} aria-hidden="true" />
                </WhatsAppCta>
                <a className={styles.secondaryCta} href="#sitios">
                  Ver sitios publicados
                </a>
              </div>
              <p className={styles.trustLine}>
                Respuesta directa por WhatsApp · Sin compromiso · Te envío
                propuesta con alcance y fecha.
              </p>
            </div>
          </div>
          <HeroVisual />
        </section>

        <section
          className={styles.section}
          id="sitios"
          aria-labelledby="sitios-heading"
        >
          <h2 id="sitios-heading">Sitios publicados</h2>
          <p className={styles.sectionLead}>
            Sitios realizados con Black Tiger Partners.
          </p>
          <ul className={styles.siteGrid}>
            {mxSites.map((item) => (
              <li className={styles.siteCard} data-reveal="" key={item.name}>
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
              </li>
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
          <h2 id="proceso-heading">Cómo trabajamos</h2>
          <ol className={styles.steps}>
            {mxSteps.map((step) => (
              <li data-reveal="" key={step}>
                {step}
              </li>
            ))}
          </ol>
          <p className={styles.procesoNote}>
            El precio depende de las páginas y las funciones que necesite tu
            negocio.
          </p>
        </div>
      </section>

      <section className={styles.about} aria-labelledby="about-heading">
        <div className={styles.sectionInner}>
          <h2 id="about-heading">Quién soy</h2>
          <ul className={styles.valueGrid}>
            {mxValues.map((value) => (
              <li className={styles.valueCard} data-reveal="" key={value}>
                {value}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.chipsSection} aria-labelledby="chips-heading">
        <div className={styles.sectionInner}>
          <h2 id="chips-heading">1 toque y listo</h2>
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
        className={styles.close}
        data-reveal=""
        aria-labelledby="close-heading"
      >
        <div className={styles.sectionInner}>
          <h2 id="close-heading">Cotiza tu sitio por WhatsApp</h2>
          <p>
            Cuéntame de tu negocio y te envío una propuesta con alcance y fecha
            de entrega.
          </p>
          <WhatsAppCta className={styles.brandCta} location="cierre">
            Cotizar mi sitio por WhatsApp
          </WhatsAppCta>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <Link className={styles.backLink} href="/">
            Ver portafolio profesional (en inglés)
          </Link>
        </div>
      </footer>

      {heroOut ? (
        <div className={styles.stickyBar}>
          <WhatsAppCta className={styles.primaryCta} location="sticky">
            Cotizar mi sitio por WhatsApp
          </WhatsAppCta>
        </div>
      ) : null}
    </div>
  );
}
