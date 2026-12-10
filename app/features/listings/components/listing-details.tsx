import { Fragment } from "react";
import { Link } from "react-router";
import { ContactActions } from "../../../shared/layout/site-layout";
import { formatPrice } from "../model";
import type { Listing } from "../model";
import styles from "./listings.module.css";

export function ListingDetails({ item }: { item: Listing }) {
  return (
    <section className="container section">
      <Link to="/aanbod">← Terug naar aanbod</Link>
      <div className={styles.detail}>
        {item.image && <img {...item.image} fetchPriority="high" />}
        <div>
          <p>{item.place} · {item.offer === "koop" ? "Te koop" : "Te huur"}</p>
          <h1>{item.title}</h1>
          <p><strong>{formatPrice(item.price)}</strong></p>
          <p>{item.description}</p>
          {item.features.length > 0 && <dl>
            {item.features.map(({ label, value }) => (
              <Fragment key={label}><dt>{label}</dt><dd>{value}</dd></Fragment>
            ))}
          </dl>}
          <div className={styles.detailActions}>
            <a className="button button-outline" href="#aanvraag">Doe een aanvraag</a>
            <ContactActions subject={`Vraag over ${item.title} in ${item.place}`} />
          </div>
        </div>
      </div>
    </section>
  );
}
