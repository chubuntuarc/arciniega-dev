import Head from "next/head";
import Link from "next/link";
import { Inter } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import WhatsAppCta from "../components/WhatsAppCta";
import { mxSite, mxSites, mxSteps, siteWhatsAppMessage } from "../data/mx";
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
      addressLocality: "Chihuahua",
      addressCountry: "MX",
    },
  },
};

export default function MxPage() {
  const heroRef = useRef<HTMLElement>(null);
  const [heroOut, setHeroOut] = useState(false);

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

  return (
    <div
      className={`${styles.page} ${heroOut ? styles.pageSticky : ""} ${inter.className}`}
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
          <Link href="/mx" className={styles.brand}>
            <img src="/arc-logo.svg" alt="" width={36} height={36} />
            {mxSite.brand}
          </Link>
          <WhatsAppCta className={styles.headerCta} location="header">
            WhatsApp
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
            <p className={styles.kicker}>Chihuahua, México</p>
            <h1 id="hero-heading">
              Sitios web para tu negocio, con contacto directo por WhatsApp
            </h1>
            <p className={styles.lede}>
              Diseño y desarrollo sitios web rápidos y fáciles de usar en el
              celular. Desde Chihuahua, para que tus clientes entiendan lo que
              ofreces y te escriban.
            </p>
            <div className={styles.ctaRow}>
              <WhatsAppCta className={styles.primaryCta} location="hero">
                Cotizar mi sitio por WhatsApp
              </WhatsAppCta>
              <a className={styles.secondaryCta} href="#sitios">
                Ver sitios publicados
              </a>
            </div>
          </div>
          <div className={styles.heroVisual}>
            <img
              src="/work/enso-tower.webp"
              alt="Sitio publicado de Ensō Tower Baja"
              width={1280}
              height={800}
              fetchPriority="high"
            />
          </div>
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
              <li className={styles.siteCard} key={item.name}>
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
                  <a
                    className={styles.caseLink}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ver sitio
                  </a>
                  <WhatsAppCta
                    className={styles.caseLink}
                    location={`sitios-${item.name}`}
                    message={siteWhatsAppMessage(item.name)}
                  >
                    Quiero un sitio así
                  </WhatsAppCta>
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
              <li key={step}>{step}</li>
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
          <p>Trabajo desde Chihuahua.</p>
          <p>Tengo experiencia en producción con Shopify y React.</p>
          <p>El trato es directo, sin intermediarios.</p>
        </div>
      </section>

      <section className={styles.close} aria-labelledby="close-heading">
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
