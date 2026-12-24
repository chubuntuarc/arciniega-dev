import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { Source_Sans_3 } from "next/font/google";
import {
  experience,
  featuredWork,
  moreProjects,
  site,
  skills,
} from "../data/home";
import styles from "../styles/home.module.css";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "600", "700"],
});

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: site.title,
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

const Home = () => {
  return (
    <div
      className={`${styles.page} ${sourceSans.className}`}
      style={{ ["--font-sans" as string]: sourceSans.style.fontFamily }}
    >
      <Head>
        <title>{`${site.name} | ${site.title}`}</title>
        <meta name="description" content={site.description} />
        <link rel="canonical" href={site.url} />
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
      </Head>

      <a className={styles.skip} href="#content">
        Skip to content
      </a>

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.brand}>
            {site.name}
          </Link>
          <nav className={styles.nav} aria-label="Primary">
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="content" className={styles.main}>
        <section className={styles.hero} aria-labelledby="hero-name">
          <p className={styles.kicker}>{site.location}</p>
          <h1 id="hero-name">{site.name}</h1>
          <p className={styles.role}>{site.title}</p>
          <p className={styles.lede}>
            I build and maintain production Shopify and React products. 10+ years
            of storefront, app, and full-stack work for US and remote teams.
          </p>
          <div className={styles.ctaRow}>
            <a className={styles.primaryCta} href={`mailto:${site.email}`}>
              Contact
            </a>
            <a className={styles.secondaryCta} href="#work">
              View work
            </a>
          </div>
          <ul className={styles.social}>
            <li>
              <a href={site.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
          </ul>
        </section>

        <section className={styles.section} id="about" aria-labelledby="about-heading">
          <h2 id="about-heading">About</h2>
          <div className={styles.prose}>
            <p>
              I am a Senior Frontend / Full-stack Software Engineer based in
              Chihuahua, Mexico. For more than 10 years I have shipped production
              web products, with a focus on Shopify — Liquid, Shopify Plus,
              headless storefronts, and apps — and on React, Next.js, and
              TypeScript. I also use Supabase when a product needs a hosted
              backend.
            </p>
            <p>
              I currently own the Sola Wood Flowers storefront and, part-time,
              lead technology at Black Tiger Partners. I work with AI coding
              agents under strict quality gates: draft pull requests, type
              checks, lint, Vitest, CI, and automated QA.
            </p>
            <p>
              Education: Software Development, Universidad Tecnológica de
              Chihuahua.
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

        <section className={styles.section} id="work" aria-labelledby="work-heading">
          <h2 id="work-heading">Selected work</h2>
          <div className={styles.cases}>
            {featuredWork.map((project) => (
              <article
                className={`${styles.case} ${project.image ? "" : styles.caseTextOnly}`}
                key={project.id}
              >
                {project.image ? (
                  <div className={styles.caseMedia}>
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      width={800}
                      height={500}
                    />
                  </div>
                ) : null}
                <div>
                  <h3>{project.name}</h3>
                  <p className={styles.context}>{project.context}</p>
                  <dl>
                    <div>
                      <dt>Problem</dt>
                      <dd>{project.problem}</dd>
                    </div>
                    <div>
                      <dt>What I did</dt>
                      <dd>{project.work}</dd>
                    </div>
                    <div>
                      <dt>Outcome</dt>
                      <dd>{project.outcome}</dd>
                    </div>
                  </dl>
                  <ul className={styles.stack}>
                    {project.stack.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  {project.external ? (
                    <a
                      className={styles.caseLink}
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.hrefLabel}
                    </a>
                  ) : (
                    <Link className={styles.caseLink} href={project.href}>
                      {project.hrefLabel}
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className={styles.section}
          id="more-work"
          aria-labelledby="more-work-heading"
        >
          <h2 id="more-work-heading">More projects</h2>
          <ul className={styles.moreGrid}>
            {moreProjects.map((project) => (
              <li className={styles.moreItem} key={project.name}>
                {project.external ? (
                  <a href={project.href} target="_blank" rel="noopener noreferrer">
                    <span className={styles.moreName}>
                      {project.name}
                      {project.status ? (
                        <span className={styles.status}>{project.status}</span>
                      ) : null}
                    </span>
                    <span className={styles.moreDesc}>{project.description}</span>
                  </a>
                ) : (
                  <Link href={project.href}>
                    <span className={styles.moreName}>
                      {project.name}
                      {project.status ? (
                        <span className={styles.status}>{project.status}</span>
                      ) : null}
                    </span>
                    <span className={styles.moreDesc}>{project.description}</span>
                  </Link>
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
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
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
          <ul className={styles.footerLinks}>
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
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
