import Head from "next/head";
import Link from "next/link";
import { Inter } from "next/font/google";
import styles from "../styles/mx.module.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

export default function NotFoundPage() {
  return (
    <div
      className={`${styles.page} ${inter.className}`}
      style={{ ["--font-sans" as string]: inter.style.fontFamily }}
    >
      <Head>
        <title>Página no encontrada | Arciniega</title>
        <meta name="robots" content="noindex" />
      </Head>
      <main className={styles.section}>
        <div className={styles.sectionInner}>
          <h1>No encontré esa página</h1>
          <p className={styles.sectionLead}>
            El enlace no existe o cambió de lugar. Puedes volver al catálogo de
            servicios o revisar el mapa del sitio.
          </p>
          <p>
            <Link className={styles.backLink} href="/mx">
              Ir al inicio
            </Link>
          </p>
          <p>
            <a className={styles.backLink} href="/sitemap.xml">
              Ver el mapa del sitio
            </a>
          </p>
          <p>
            <a className={styles.backLink} href="/llms.txt">
              Leer la guía para asistentes
            </a>
          </p>
        </div>
      </main>
    </div>
  );
}
