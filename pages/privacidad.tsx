import Head from "next/head";
import Link from "next/link";
import { Inter } from "next/font/google";
import styles from "../styles/mx.module.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

export default function PrivacidadPage() {
  return (
    <div
      className={`${styles.page} ${inter.className}`}
      style={{ ["--font-sans" as string]: inter.style.fontFamily }}
    >
      <Head>
        <title>Aviso de privacidad | Arciniega</title>
        <meta
          name="description"
          content="Aviso de privacidad de arciniega.dev: qué datos se usan cuando visitas el sitio o escribes por WhatsApp."
        />
        <link rel="canonical" href="https://arciniega.dev/privacidad" />
        <meta name="robots" content="index,follow" />
      </Head>
      <main className={styles.section}>
        <div className={styles.sectionInner}>
          <h1>Aviso de privacidad</h1>
          <div className={styles.aboutCopy}>
            <p>
              Este aviso explica cómo se usa la información cuando visitas
              arciniega.dev o escribes para cotizar un sitio web. El responsable
              es Jesús Arciniega, en Chihuahua, México.
            </p>
            <p>
              Si me escribes por WhatsApp, recibo el número y el mensaje que
              envías. Uso esos datos solo para responder, preparar una propuesta
              y dar seguimiento a tu solicitud. No vendo esa información.
            </p>
            <p>
              El sitio usa Google Analytics y Meta Pixel para medir visitas y
              clics en los botones de WhatsApp. Esas herramientas pueden usar
              cookies o identificadores del navegador. Puedes bloquearlas desde
              la configuración de tu navegador.
            </p>
            <p>
              Puedes pedir que deje de usar tus datos de contacto escribiendo
              por WhatsApp al +52 614 157 8690. Esta página se actualiza cuando
              cambia la forma en que se atienden las solicitudes.
            </p>
          </div>
          <Link className={styles.backLink} href="/mx">
            Volver al inicio
          </Link>
        </div>
      </main>
    </div>
  );
}
