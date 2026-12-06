import { Link } from "react-router";
import styles from "./search-request.module.css";

export function SearchRequest() {
  return (
    <section className={styles.section} aria-labelledby="zoekwensen-titel">
      <div className={`container section ${styles.content}`}>
        <div>
          <h2 id="zoekwensen-titel">Niet gevonden wat u zocht?</h2>
          <p>Vertel Mike wat u zoekt, waar en binnen welk budget. Hij denkt graag met u mee.</p>
        </div>
        <Link className="button button-primary" to="/?onderwerp=zoekwensen#aanvraag">
          Geef uw wensen door <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
