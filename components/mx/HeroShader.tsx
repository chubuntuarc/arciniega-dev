import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import styles from "../../styles/mx.module.css";

const MeshGradient = dynamic(
  () =>
    import("@paper-design/shaders-react").then((mod) => mod.MeshGradient),
  { ssr: false }
);

const SHADER_COLORS = ["#FAFAF7", "#D4F7F3", "#00BCA6", "#007A6C"];

type HeroShaderProps = {
  reducedMotion: boolean;
};

export default function HeroShader({ reducedMotion }: HeroShaderProps) {
  const layerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [inView, setInView] = useState(true);
  const [compact, setCompact] = useState(false);
  const [shift, setShift] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setMounted(true);
    const media = window.matchMedia("(max-width: 719px)");
    const sync = () => setCompact(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const node = layerRef.current;
    if (!node) {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.02 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || compact) {
      setShift({ x: 0, y: 0 });
      return;
    }
    const fine = window.matchMedia("(pointer: fine)");
    if (!fine.matches) {
      return;
    }
    const onMove = (event: PointerEvent) => {
      const node = layerRef.current;
      if (!node) {
        return;
      }
      const rect = node.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 18;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 12;
      setShift({ x, y });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [compact, reducedMotion]);

  const showShader = mounted && !reducedMotion;
  const speed = inView ? (compact ? 0.38 : 0.62) : 0;

  return (
    <div ref={layerRef} className={styles.heroShader} aria-hidden="true">
      <div className={styles.heroShaderFallback} />
      {showShader ? (
        <div
          className={styles.heroShaderCanvas}
          style={{
            transform: `translate3d(${shift.x}px, ${shift.y}px, 0) scale(1.06)`,
          }}
        >
          <MeshGradient
            colors={SHADER_COLORS}
            distortion={0.78}
            swirl={0.46}
            grainMixer={0.12}
            grainOverlay={0.03}
            speed={speed}
            minPixelRatio={1}
            maxPixelCount={compact ? 720 * 1280 : 1440 * 900}
            style={{ width: "100%", height: "100%" }}
          />
        </div>
      ) : null}
      <div className={styles.heroShaderScrim} />
    </div>
  );
}
