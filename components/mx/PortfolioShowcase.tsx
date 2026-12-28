import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  KeyboardEvent,
  MouseEvent,
  RefObject,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import WhatsAppCta from "../WhatsAppCta";
import { mxSites, siteWhatsAppMessage } from "../../data/mx";
import styles from "../../styles/mx.module.css";

type Site = (typeof mxSites)[number];

type PortfolioShowcaseProps = {
  reducedMotion: boolean;
};

function ShowcaseCard({
  item,
  scrollerRef,
  reducedMotion,
  onOpen,
}: {
  item: Site;
  scrollerRef: RefObject<HTMLDivElement | null>;
  reducedMotion: boolean;
  onOpen: (item: Site, trigger: HTMLElement) => void;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const distance = useMotionValue(0);
  const scale = useSpring(useTransform(distance, [0, 1], [1, 0.78]), {
    stiffness: 220,
    damping: 26,
  });
  const y = useSpring(useTransform(distance, [0, 1], [0, 36]), {
    stiffness: 220,
    damping: 26,
  });
  const opacity = useSpring(useTransform(distance, [0, 1], [1, 0.55]), {
    stiffness: 220,
    damping: 26,
  });
  const { scrollX } = useScroll({ container: scrollerRef, axis: "x" });

  const measure = useCallback(() => {
    const scroller = scrollerRef.current;
    const card = cardRef.current;
    if (!scroller || !card) {
      return;
    }
    const scrollerBox = scroller.getBoundingClientRect();
    const cardBox = card.getBoundingClientRect();
    const mid = scrollerBox.left + scrollerBox.width / 2;
    const cardMid = cardBox.left + cardBox.width / 2;
    const next = Math.min(
      1,
      Math.abs(cardMid - mid) / Math.max(scrollerBox.width * 0.72, 1)
    );
    distance.set(next);
  }, [distance, scrollerRef]);

  useMotionValueEvent(scrollX, "change", measure);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  return (
    <motion.article
      ref={cardRef}
      className={styles.showcaseCard}
      style={reducedMotion ? undefined : { scale, y, opacity }}
    >
      <button
        type="button"
        className={styles.showcaseOpen}
        aria-haspopup="dialog"
        onClick={(event) => onOpen(item, event.currentTarget)}
      >
        <img
          src={item.image}
          alt={item.imageAlt}
          width={1280}
          height={800}
          loading={item.name === "Ensō Tower Baja" || item.name === "WeMake" ? "eager" : "lazy"}
        />
        <span className={styles.showcaseName}>{item.name}</span>
        <span className={styles.showcaseDesc}>{item.description}</span>
      </button>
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
    </motion.article>
  );
}

function ProjectDialog({
  item,
  reducedMotion,
  onClose,
}: {
  item: Site;
  reducedMotion: boolean;
  onClose: () => void;
}) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) {
        return;
      }
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
      if (focusable.length === 0) {
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const stop = (event: MouseEvent<HTMLDivElement>) => event.stopPropagation();

  return (
    <motion.div
      className={styles.dialogBackdrop}
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={reducedMotion ? { duration: 0 } : { duration: 0.2 }}
      onClick={onClose}
    >
      <motion.div
        ref={dialogRef}
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={reducedMotion ? false : { opacity: 0, y: 28, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : { type: "spring", stiffness: 320, damping: 32 }
        }
        onClick={stop}
      >
        <button
          ref={closeRef}
          type="button"
          className={styles.dialogClose}
          onClick={onClose}
        >
          Cerrar
        </button>
        <img
          className={styles.dialogImage}
          src={item.image}
          alt={item.imageAlt}
          width={1280}
          height={800}
        />
        <div className={styles.dialogCopy}>
          <h3 id={titleId}>{item.name}</h3>
          <p>{item.description}</p>
          <div className={styles.siteActions}>
            <WhatsAppCta
              className={styles.cardPrimary}
              location={`dialog-${item.name}`}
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
      </motion.div>
    </motion.div>
  );
}

export default function PortfolioShowcase({
  reducedMotion,
}: PortfolioShowcaseProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState<Site | null>(null);

  const scrollByCard = (direction: -1 | 1) => {
    const scroller = scrollerRef.current;
    if (!scroller) {
      return;
    }
    const cards = Array.from(
      scroller.querySelectorAll<HTMLElement>(`.${styles.showcaseCard}`)
    );
    if (cards.length === 0) {
      return;
    }
    const maxScroll = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
    const snapLeft = (card: HTMLElement) => {
      const raw =
        card.offsetLeft - (scroller.clientWidth - card.offsetWidth) / 2;
      return Math.max(0, Math.min(maxScroll, raw));
    };
    let index = 0;
    let best = Number.POSITIVE_INFINITY;
    cards.forEach((card, cardIndex) => {
      const dist = Math.abs(snapLeft(card) - scroller.scrollLeft);
      if (dist < best) {
        best = dist;
        index = cardIndex;
      }
    });
    const next = Math.max(0, Math.min(cards.length - 1, index + direction));
    scroller.scrollTo({
      left: snapLeft(cards[next]),
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollByCard(1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollByCard(-1);
    }
  };

  const open = (item: Site, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setActive(item);
  };

  const close = () => {
    setActive(null);
    triggerRef.current?.focus();
  };

  return (
    <div className={styles.showcase}>
      <div className={styles.showcaseToolbar}>
        <p className={styles.showcaseHint}>Desliza o usa las flechas para ver cada sitio.</p>
        <div className={styles.showcaseControls}>
          <button
            type="button"
            className={styles.showcaseNav}
            aria-label="Sitio anterior"
            onClick={() => scrollByCard(-1)}
          >
            Anterior
          </button>
          <button
            type="button"
            className={styles.showcaseNav}
            aria-label="Sitio siguiente"
            onClick={() => scrollByCard(1)}
          >
            Siguiente
          </button>
        </div>
      </div>
      <div
        ref={scrollerRef}
        className={styles.showcaseScroller}
        tabIndex={0}
        role="region"
        aria-roledescription="carrusel"
        aria-label="Sitios publicados"
        onKeyDown={onKeyDown}
      >
        {mxSites.map((item) => (
          <ShowcaseCard
            key={item.name}
            item={item}
            scrollerRef={scrollerRef}
            reducedMotion={reducedMotion}
            onOpen={open}
          />
        ))}
      </div>
      <AnimatePresence>
        {active ? (
          <ProjectDialog
            key={active.name}
            item={active}
            reducedMotion={reducedMotion}
            onClose={close}
          />
        ) : null}
      </AnimatePresence>
    </div>
  );
}
