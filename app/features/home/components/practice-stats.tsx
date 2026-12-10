import { useEffect, useRef, useState } from "react";
import styles from "./practice-stats.module.css";

const stats = [
  { value: 29, suffix: "+", label: "Jaar ervaring" },
  { value: 3, suffix: "", label: "Soorten aanbod" },
  { value: 1, suffix: "", label: "Vast aanspreekpunt" },
  { value: 3, suffix: "", label: "Stappen naar een aanvraag" },
];

export function PracticeStats() {
  const metrics = useRef<HTMLDListElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const node = metrics.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      setProgress(0);

      function count(now: number) {
        const elapsed = Math.min(1, Math.max(0, (now - start) / 1350));
        setProgress(reducedMotion.matches ? 1 : 1 - (1 - elapsed) ** 2);
        if (elapsed < 1 && !reducedMotion.matches) frame = requestAnimationFrame(count);
      }

      frame = requestAnimationFrame(count);
    }, { threshold: .35 });
    observer.observe(node);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className={styles.band} aria-label="Mike Janssen in cijfers">
      <dl ref={metrics} className={`container ${styles.stats}`}>
        {stats.map(({ value, suffix, label }) => (
          <div className={styles.metric} key={label}>
            <dt>{label}</dt>
            <dd>
              <span aria-hidden="true">{Math.floor(value * progress)}{suffix}</span>
              <span className={styles.srOnly}>{value}{suffix}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
