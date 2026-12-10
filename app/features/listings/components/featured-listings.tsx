import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { ListingCard, ListingGrid } from "./listing-ui";
import type { Listing } from "../model";
import styles from "./featured-listings.module.css";

export function FeaturedListings({ items }: { items: Listing[] }) {
  const rail = useRef<HTMLUListElement>(null);
  const [position, setPosition] = useState({ overflow: false, ratio: 0 });

  function readPosition(element: HTMLUListElement) {
    const max = element.scrollWidth - element.clientWidth;
    setPosition({ overflow: max > 2, ratio: max > 2 ? Math.min(1, Math.max(0, element.scrollLeft / max)) : 0 });
  }

  useEffect(() => {
    const element = rail.current;
    if (!element) return;
    readPosition(element);
    const observer = new ResizeObserver(() => readPosition(element));
    observer.observe(element);
    return () => observer.disconnect();
  }, [items.length]);

  function move(direction: -1 | 1) {
    const element = rail.current;
    const first = element?.children[0] as HTMLElement | undefined;
    const second = element?.children[1] as HTMLElement | undefined;
    if (!element || !first || !second) return;
    const stride = second.offsetLeft - first.offsetLeft;
    const index = element.scrollLeft / stride;
    const target = direction > 0 ? Math.floor(index + .02) + 1 : Math.ceil(index - .02) - 1;
    element.scrollTo({ left: Math.max(0, target) * stride, behavior: "auto" });
  }

  if (items.length === 0) return null;

  return (
    <section className={`section ${styles.section}`} aria-labelledby="uitgelicht-titel">
      <div className={`container ${styles.header}`}>
        <h2 id="uitgelicht-titel">Uitgelicht aanbod</h2>
        <Link className={styles.all} to="/aanbod">Bekijk volledig aanbod <span aria-hidden="true">↗</span></Link>
      </div>
      {items.length > 1 ? (
        <ul ref={rail} id="uitgelicht-kaarten" className={styles.rail} onScroll={(event) => readPosition(event.currentTarget)}>
          {items.map((item) => <li key={item.slug}><ListingCard item={item} /></li>)}
        </ul>
      ) : <div className="container"><ListingGrid items={items} /></div>}
      {position.overflow && (
        <div className={`container ${styles.controls}`}>
          <div className={styles.arrows}>
            <button type="button" aria-controls="uitgelicht-kaarten" aria-label="Vorige advertentie" disabled={position.ratio < .005} onClick={() => move(-1)}>←</button>
            <button type="button" aria-controls="uitgelicht-kaarten" aria-label="Volgende advertentie" disabled={position.ratio > .995} onClick={() => move(1)}>→</button>
          </div>
          <div className={styles.track} aria-hidden="true"><span style={{ width: `${18 + 82 * position.ratio}%` }} /></div>
        </div>
      )}
    </section>
  );
}
