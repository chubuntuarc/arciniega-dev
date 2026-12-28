import Head from "next/head";
import Link from "next/link";
import { Inter } from "next/font/google";
import {
  brands,
  btpSites,
  experience,
  featuredWork,
  moreProjects,
  site,
  skills,
  stats,
} from "../data/home";
import styles from "../styles/home.module.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: site.title,
  description: site.description,
  telephone: "+526141578690",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chihuahua",
    addressCountry: "MX",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Universidad Tecnológica de Chihuahua",
  },
  sameAs: [site.github, site.linkedin],
};

const sitesJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Websites built at Black Tiger Partners",
  itemListElement: btpSites.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    url: item.href,
  })),
};

const Home = () => {
  return (
    <div
      className={`${styles.page} ${inter.className}`}
      style={{ ["--font-sans" as string]: inter.style.fontFamily }}
    >
      <Head>
        <title>{`${site.name} | ${site.title}`}</title>
        <meta name="description" content={site.description} />
        <link rel="canonical" href={site.url} />
        <link rel="alternate" hrefLang="en" href={site.url} />
        <link rel="alternate" hrefLang="es-MX" href="https://arciniega.dev/mx" />
        <link rel="alternate" hrefLang="x-default" href={site.url} />
        <meta name="is-agentic-site-type" content="business" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={`${site.name} | ${site.title}`} />
        <meta property="og:description" content={site.description} />
        <meta property="og:url" content={site.url} />
        <meta property="og:image" content={`${site.url}/og.png`} />
        <meta property="og:locale" content="en_US" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${site.name} | ${site.title}`} />
        <meta name="twitter:description" content={site.description} />
        <meta name="twitter:image" content={`${site.url}/og.png`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(sitesJsonLd) }}
        />
      </Head>

      <a className={styles.skip} href="#content">
        Skip to content
      </a>

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.brand} aria-label="Arciniega">
            <img src="/arc-logo.svg" alt="" width={36} height={36} />
          </Link>
          <nav className={styles.nav} aria-label="Primary">
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
            <Link href="/mx">Sitios web</Link>
          </nav>
        </div>
      </header>

      <main id="content" className={styles.main}>
        <section className={styles.hero} aria-labelledby="hero-name">
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>{site.location}</p>
            <h1 id="hero-name">{site.name}</h1>
            <p className={styles.role}>{site.title}</p>
            <p className={styles.lede}>
              I build and maintain production Shopify and React products for US
              and remote teams.
            </p>
            <div className={styles.ctaRow}>
              <a
                className={styles.primaryCta}
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                Contact on LinkedIn
              </a>
              <a className={styles.secondaryCta} href="#work">
                View work
              </a>
            </div>
          </div>

          {/* Swap this work mockup for a portrait later by replacing the devices markup. */}
          <div className={styles.heroVisual} data-visual="work-mockup">
            <div className={styles.devices}>
              <div className={styles.laptop}>
                <img
                  src="/work/swf-laptop.webp"
                  alt="Sola Wood Flowers storefront on a laptop"
                  width={1200}
                  height={750}
                  fetchPriority="high"
                />
              </div>
              <div className={styles.laptopBase} aria-hidden="true" />
              <div className={styles.phone}>
                <img
                  src="/work/swf-phone.webp"
                  alt="Sola Wood Flowers storefront on a phone"
                  width={390}
                  height={844}
                />
              </div>
            </div>
          </div>

          <ul className={styles.stats}>
            {stats.map((stat) => (
              <li key={stat.value}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.trust} aria-labelledby="trust-heading">
          <h2 id="trust-heading" className={styles.trustLabel}>
            Brands I&apos;ve built for
          </h2>
          <ul className={styles.trustList}>
            {brands.map((brand) => (
              <li key={brand}>{brand}</li>
            ))}
          </ul>
        </section>

        <section className={styles.section} id="work" aria-labelledby="work-heading">
          <h2 id="work-heading">Selected work</h2>
          <div className={styles.cases}>
            {featuredWork.map((project, index) => (
              <article
                className={`${styles.case} ${index % 2 === 1 ? styles.caseReverse : ""}`}
                key={project.slug}
              >
                <Link
                  href={`/work/${project.slug}`}
                  className={styles.caseMedia}
                  aria-label={`${project.name} case study`}
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    width={1280}
                    height={800}
                  />
                </Link>
                <div>
                  {project.metric ? (
                    <p className={styles.metric}>{project.metric}</p>
                  ) : null}
                  <h3>{project.name}</h3>
                  <p className={styles.context}>{project.context}</p>
                  <p className={styles.caseSummary}>{project.summary}</p>
                  <p className={styles.tags}>{project.stack.join(" · ")}</p>
                  <Link className={styles.caseLink} href={`/work/${project.slug}`}>
                    Read case study
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className={styles.section}
          id="btp-sites"
          aria-labelledby="btp-sites-heading"
        >
          <h2 id="btp-sites-heading">Websites built at Black Tiger Partners</h2>
          <p className={styles.sectionLead}>
            Client websites designed and developed with Black Tiger Partners.
          </p>
          <ul className={styles.siteGrid}>
            {btpSites.map((item) => (
              <li className={styles.siteCard} key={item.name}>
                <a
                  className={styles.siteMedia}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.name} website`}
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
                <p className={styles.tags}>
                  {[item.role, item.year, ...item.facts].filter(Boolean).join(" · ")}
                </p>
                <a
                  className={styles.caseLink}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit site
                </a>
              </li>
            ))}
          </ul>
          <p className={styles.siteNote}>
            Black Tiger Partners also runs an in-house CRM that I built, with a
            lead pipeline, AI WhatsApp, boards, and a client portal.{" "}
            <Link href="/work/btp-crm">Read the CRM case</Link>
          </p>
        </section>

        <section className={styles.section} id="about" aria-labelledby="about-heading">
          <h2 id="about-heading">About</h2>
          <div className={styles.prose}>
            <p>
              I work across Shopify and React: Liquid themes, headless
              storefronts, and product interfaces. I use AI coding agents with
              quality gates, including draft pull requests, type checks, lint,
              tests, CI, and QA before anything ships. I am based in Chihuahua,
              Mexico, and work with US and remote teams.
            </p>
          </div>
        </section>

        <section
          className={styles.section}
          id="experience"
          aria-labelledby="experience-heading"
        >
          <h2 id="experience-heading">Experience</h2>
          <ol className={styles.timeline}>
            {experience.map((job) => (
              <li className={styles.job} key={`${job.company}-${job.dates}`}>
                <div className={styles.jobMeta}>{job.dates}</div>
                <div>
                  <h3>{job.company}</h3>
                  <p className={styles.jobRole}>{job.role}</p>
                  {job.note ? <span className={styles.note}>{job.note}</span> : null}
                  <p>{job.summary}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section
          className={styles.section}
          id="more-work"
          aria-labelledby="more-work-heading"
        >
          <h2 id="more-work-heading">More projects</h2>
          <ul className={styles.moreList}>
            {moreProjects.map((project) => (
              <li className={styles.moreItem} key={project.name}>
                {project.href ? (
                  project.external ? (
                    <a href={project.href} target="_blank" rel="noopener noreferrer">
                      <span className={styles.moreName}>{project.name}</span>
                      <span className={styles.moreType}>{project.type}</span>
                    </a>
                  ) : (
                    <Link href={project.href}>
                      <span className={styles.moreName}>{project.name}</span>
                      <span className={styles.moreType}>{project.type}</span>
                    </Link>
                  )
                ) : (
                  <div className={styles.moreStatic}>
                    <span className={styles.moreName}>{project.name}</span>
                    <span className={styles.moreType}>{project.type}</span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section
          className={styles.section}
          id="skills"
          aria-labelledby="skills-heading"
        >
          <h2 id="skills-heading">Skills</h2>
          <div className={styles.skillGroups}>
            {skills.map((group) => (
              <div className={styles.skillGroup} key={group.group}>
                <h3>{group.group}</h3>
                <p className={styles.tags}>{group.items.join(" · ")}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className={styles.footer} id="contact">
        <div className={styles.footerInner}>
          <h2>Contact</h2>
          <p>
            Open to senior frontend and full-stack roles, and to Shopify or
            product engineering work with US and remote teams.
          </p>
          <div className={styles.ctaRow}>
            <a
              className={styles.primaryCta}
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              Contact on LinkedIn
            </a>
          </div>
          <ul className={styles.footerLinks}>
            <li>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={site.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </div>
  );
};

export default Home;
