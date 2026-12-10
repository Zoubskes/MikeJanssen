import { useId, useState } from "react";
import { Link } from "react-router";
import { ScrollReveal } from "../../../shared/ui/scroll-reveal";
import styles from "./services.module.css";

const services = [
  {
    title: "Beheer",
    description: "Van contact met huurders tot inspecties en onderhoud. Mike helpt u overzicht te houden over uw panden.",
    image: "/images/dienst-beheer.webp",
    topic: "beheer",
    action: "Vraag over beheer",
  },
  {
    title: "Taxatie",
    description: "Een onderbouwde waardebepaling voor uw pand of grond, afgestemd op het doel waarvoor u de taxatie nodig heeft.",
    image: "/images/dienst-taxatie.webp",
    topic: "advies",
    action: "Vraag een taxatie aan",
  },
  {
    title: "Beleggingspanden",
    description: "Persoonlijke begeleiding als u een beleggingspand wilt kopen, verhuren of verkopen.",
    image: "/images/dienst-belegging.webp",
    topic: "belegging",
    action: "Vraag beleggingsadvies",
  },
];

export function Services() {
  const [selected, setSelected] = useState(0);
  const panelId = useId();
  const service = services[selected];

  return (
    <section id="diensten" className={styles.section} aria-labelledby="diensten-titel">
      <ScrollReveal className={`container section ${styles.layout}`}>
        <div className={styles.intro}>
          <h2 id="diensten-titel">Onze dienstverlening</h2>
          <p>Van weten wat uw pand waard is tot hulp bij beheer of verhuur.</p>
          <div className={styles.choices} role="group" aria-label="Kies een dienst">
            {services.map(({ title }, index) => (
              <button key={title} aria-pressed={selected === index} aria-controls={panelId} type="button" onClick={() => setSelected(index)}>
                {title}<span aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
        </div>
        <div id={panelId} className={styles.panel} aria-live="polite">
          <div className={styles.scene} key={service.topic}>
            <img src={service.image} width="760" height="502" alt="" loading="lazy" decoding="async" />
            <div className={styles.sceneText}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <Link className="button button-outline" to={`/?onderwerp=${service.topic}#aanvraag`}>{service.action} <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
