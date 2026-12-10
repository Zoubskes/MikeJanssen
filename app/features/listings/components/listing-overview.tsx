import { useSearchParams } from "react-router";
import { ListingFilters } from "./listing-filters";
import { ListingResults } from "./listing-results";
import { CategoryLinks } from "./listing-ui";
import type { ListingPage, ListingQuery } from "../model";
import styles from "./listings.module.css";

export function ListingOverview({ query, items, total, places }: ListingPage & { query: ListingQuery }) {
  const [search] = useSearchParams();

  return (
    <>
      <header className={`section ${styles.titleBand}`}>
        <div className="container"><h1>Actueel aanbod</h1><p>Een huis kopen of huren? Bekijk ook onze bedrijfsruimtes en agrarische objecten.</p></div>
      </header>
      <section className={`container section ${styles.overview}`} aria-label="Zoekresultaten">
        <CategoryLinks current={query.category} onOverview search={search} />
        <ListingFilters query={query} places={places} />
        <ListingResults query={query} items={items} total={total} search={search} />
      </section>
    </>
  );
}
