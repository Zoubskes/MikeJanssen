import { Link } from "react-router";
import styles from "./home-hero.module.css";

export function HomeHero() {
  return (
    <section className={styles.hero}>
      <picture className={styles.heroPhoto}>
        <source media="(max-width: 40rem)" srcSet="/images/aan-het-water-mobiel.webp" />
        <img src="/images/aan-het-water.webp" alt="" width="1938" height="812" fetchPriority="high" />
      </picture>
      <div className={`container ${styles.heroContent}`}>
        <h1>Uw makelaar voor huis en bedrijf</h1>
        <p>Kopen, huren, verkopen of verhuren? Mike begeleidt u persoonlijk bij woningen, bedrijfsruimten en agrarische objecten.</p>
        <div className={styles.heroActions}>
          <Link className="button button-primary" to="/aanbod">Bekijk het aanbod <span aria-hidden="true">→</span></Link>
          <a className="button button-outline" href="#aanvraag">Doe een aanvraag</a>
        </div>
      </div>
    </section>
  );
}
