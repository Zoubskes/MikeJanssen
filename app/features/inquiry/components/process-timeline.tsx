import { useEffect, useRef, useState } from "react";
import styles from "./inquiry-section.module.css";

const steps = [
  { title: "Vertel wat u zoekt", description: "Gaat het om een woning, bedrijfsruimte of agrarisch object? Vertel kort waarmee Mike u kan helpen." },
  { title: "We nemen contact op", description: "Mike bespreekt uw wensen en vertelt wat hij voor u kan betekenen." },
  { title: "Samen bepalen we het vervolg", description: "Afhankelijk van uw vraag maken we bijvoorbeeld een afspraak, plannen we een bezichtiging of spreken we advies af." },
];

export function ProcessTimeline() {
  const timeline = useRef<HTMLOListElement>(null);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const list = timeline.current;
    if (!list || typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const narrow = window.matchMedia("(max-width: 46rem)").matches;
    const cards = Array.from(list.children);
    let reached = 0;
    let playing = 0;
    let timer: number | undefined;

    function advance() {
      if (timer !== undefined || playing >= reached) return;
      playing += 1;
      setStage(playing);
      timer = window.setTimeout(() => {
        timer = undefined;
        advance();
      }, 760);
    }

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        reached = narrow ? Math.max(reached, cards.indexOf(entry.target) + 1) : cards.length;
      }
      advance();
    }, { threshold: .42 });

    if (narrow) cards.forEach((card) => observer.observe(card));
    else observer.observe(list);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <section className={styles.guide} aria-labelledby="aanvraag-uitleg">
      <div className="container section">
        <h2 id="aanvraag-uitleg">Hoe werkt het?</h2>
        <ol className={styles.steps} ref={timeline} data-stage={stage}>
          {steps.map(({ title, description }, index) => (
            <li className={styles.step} key={title} data-state={stage === index + 1 ? "active" : stage > index + 1 ? "passed" : undefined}>
              <span className={styles.stepNumber} aria-hidden="true">{index + 1}</span>
              <div className={styles.stepCard}><h3>{title}</h3><p>{description}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
