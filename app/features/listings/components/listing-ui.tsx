import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { categories, formatPrice } from "../model";
import type { Category, Listing } from "../model";
import styles from "./listings.module.css";

const categoryPaths: Record<Category, string> = {
  wonen: "M3 11 12 3l9 8M5 10v10h5v-6h4v6h5V10",
  bedrijfsmatig: "M3 21V7l18-4v18H3Zm5 0v-8h8v8M8 9h2m4 0h2",
  agrarisch: "M5 13V6h6l2 7h6l2 4M6 17h7m-1-8h4m-7 9a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm13 1a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
};

function CategoryIcon({ category }: { category: Category }) {
  return (
    <svg aria-hidden="true" width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
      <path d={categoryPaths[category]} />
    </svg>
  );
}

export function CategoryLinks({ current, onOverview = false, search }: {
  current?: Category;
  onOverview?: boolean;
  search?: URLSearchParams;
}) {
  return (
    <nav aria-label="Categorieën in het aanbod" className={styles.categoryLinks}>
      {onOverview && (
        <Link to={categoryUrl(undefined, search)} aria-current={!current ? "true" : undefined}>Alles</Link>
      )}
      {categories.map(({ value, label }) => (
        <Link key={value} to={categoryUrl(value, search)} aria-current={current === value ? "true" : undefined}>
          <CategoryIcon category={value} /> {label}
        </Link>
      ))}
    </nav>
  );
}

function categoryUrl(category?: Category, current?: URLSearchParams) {
  const search = new URLSearchParams(current);
  search.delete("pagina");
  if (category) search.set("categorie", category);
  else search.delete("categorie");
  return search.size ? `/aanbod?${search}` : "/aanbod";
}

export function ListingGrid({ items, animate = false }: { items: Listing[]; animate?: boolean }) {
  const grid = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!animate || !grid.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animations = Array.from(grid.current.children).map((card, index) => card.animate(
      [{ opacity: .24, transform: "translateY(12px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 460, delay: (index % 3) * 65, easing: "cubic-bezier(.2,.7,.25,1)", fill: "backwards" },
    ));
    return () => animations.forEach((animation) => animation.cancel());
  }, [animate, items]);

  return (
    <ul className={styles.grid} ref={grid}>
      {items.map((item) => <li key={item.slug}><ListingCard item={item} /></li>)}
    </ul>
  );
}

export function ListingCard({ item }: { item: Listing }) {
  return (
    <article className={styles.card}>
      <div className={styles.cardMedia}>
        {item.image && <img {...item.image} loading="lazy" decoding="async" />}
        <span className={styles.status} data-offer={item.offer}>{item.offer === "koop" ? "Te koop" : "Te huur"}</span>
      </div>
      <div className={styles.cardBody}>
        <h3><Link to={`/aanbod/${item.slug}`}>{item.title}</Link></h3>
        <p>{item.place}</p>
        <strong>{formatPrice(item.price)}</strong>
      </div>
    </article>
  );
}
