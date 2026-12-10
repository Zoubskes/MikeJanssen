import { Link } from "react-router";
import { ListingGrid } from "./listing-ui";
import type { ListingPage, ListingQuery } from "../model";
import styles from "./listings.module.css";

export function ListingResults({ items, total, query, search }: Pick<ListingPage, "items" | "total"> & {
  query: ListingQuery;
  search: URLSearchParams;
}) {
  const pageCount = Math.max(1, Math.ceil(total / query.pageSize));

  function pageUrl(page: number) {
    const next = new URLSearchParams(search);
    if (page > 1) next.set("pagina", String(page));
    else next.delete("pagina");
    return next.size ? `?${next}` : "/aanbod";
  }

  return (
    <>
      <h2 aria-live="polite">{total} {total === 1 ? "resultaat" : "resultaten"}</h2>
      {(query.sort === "price_asc" || query.sort === "price_desc") && <p className={styles.sortHint}>Prijzen staan per prijstype bij elkaar, met prijs op aanvraag onderaan.</p>}
      {items.length > 0 && <ListingGrid items={items} animate />}
      {total === 0 && <p>Er is geen aanbod dat past bij deze filters.</p>}
      {query.page > pageCount && <p>Deze pagina is leeg. <Link to={pageUrl(1)}>Naar de eerste pagina</Link></p>}
      {query.page <= pageCount && pageCount > 1 && (
        <nav className={styles.pagination} aria-label="Resultaatpagina’s">
          {query.page > 1 && <Link to={pageUrl(query.page - 1)}>Vorige</Link>}
          <span>Pagina {query.page} van {pageCount}</span>
          {query.page < pageCount && <Link to={pageUrl(query.page + 1)}>Volgende</Link>}
        </nav>
      )}
    </>
  );
}
