import Head from "next/head";
import Link from "next/link";
import { Inter } from "next/font/google";
import { GetStaticPaths, GetStaticProps } from "next";
import {
  CaseStudy,
  featuredWork,
  getCaseStudy,
  site,
} from "../../data/home";
import styles from "../../styles/home.module.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

type Props = {
  study: CaseStudy;
};

export default function WorkCasePage({ study }: Props) {
  const title = `${study.name} | ${site.name}`;
  const url = `${site.url}/work/${study.slug}`;

  return (
    <div
      className={`${styles.page} ${inter.className}`}
      style={{ ["--font-sans" as string]: inter.style.fontFamily }}
    >
      <Head>
        <title>{title}</title>
        <meta name="description" content={study.summary} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={study.summary} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={`${site.url}${study.image}`} />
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
            <Link href="/#work">Work</Link>
            <Link href="/#experience">Experience</Link>
            <Link href="/#contact">Contact</Link>
          </nav>
        </div>
      </header>

      <main id="content" className={`${styles.main} ${styles.casePage}`}>
        <Link className={styles.backLink} href="/#work">
          Back to selected work
        </Link>
        {study.metric ? <p className={styles.metric}>{study.metric}</p> : null}
        <h1>{study.name}</h1>
        <p className={styles.context}>{study.context}</p>
        <div className={styles.caseHeroMedia}>
          <img
            src={study.image}
            alt={study.imageAlt}
            width={1280}
            height={800}
            fetchPriority="high"
          />
        </div>
        <div className={styles.caseBody}>
          <section>
            <h2>Problem</h2>
            <p>{study.problem}</p>
          </section>
          <section>
            <h2>What I did</h2>
            <p>{study.work}</p>
          </section>
          <section>
            <h2>Outcome</h2>
            <p>{study.outcome}</p>
          </section>
          <p className={styles.tags}>{study.stack.join(" · ")}</p>
          <div className={styles.caseActions}>
            {study.external ? (
              <a
                className={styles.caseLink}
                href={study.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {study.hrefLabel}
              </a>
            ) : (
              <Link className={styles.caseLink} href={study.href}>
                {study.hrefLabel}
              </Link>
            )}
            {study.notesHref ? (
              <Link className={styles.caseLink} href={study.notesHref}>
                {study.notesLabel}
              </Link>
            ) : null}
          </div>
        </div>
      </main>
    </div>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: featuredWork.map((study) => ({ params: { slug: study.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const slug = typeof params?.slug === "string" ? params.slug : "";
  const study = getCaseStudy(slug);
  if (!study) {
    return { notFound: true };
  }
  return { props: { study } };
};
