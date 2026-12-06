import { useEffect, useRef } from "react";
import { Form, Link, useSearchParams, useSubmit } from "react-router";
import type { Route } from "./+types/listings";
import { demoSource, getClientListingsSource } from "../features/listings/data/listings-source";
import { listingSorts, parseListingQuery } from "../features/listings/model";
import { CategoryLinks, ListingGrid } from "../features/listings/listing-ui";
import { SearchRequest } from "../features/listings/search-request";
import styles from "../features/listings/listings.module.css";

export const meta: Route.MetaFunction = () => [
  { title: "Actueel aanbod | Mike Janssen" },
  { name: "description", content: "Bekijk woningen, bedrijfsruimte en agrarisch vastgoed." },
];

export async function loader({ request }: Route.LoaderArgs) {
  const query = parseListingQuery(new URL(request.url));
  return { query, ...await demoSource.list(query, request.signal) };
}

export async function clientLoader({ request }: Route.ClientLoaderArgs) {
  const query = parseListingQuery(new URL(request.url));
  return { query, ...await getClientListingsSource().list(query, request.signal) };
}
clientLoader.hydrate = true as const;

export default function Listings({ loaderData }: Route.ComponentProps) {
  const { query, items, total, places } = loaderData;
  const [search] = useSearchParams();
  const submit = useSubmit();
  const formRef = useRef<HTMLFormElement>(null);
  const pageCount = Math.max(1, Math.ceil(total / query.pageSize));

  useEffect(() => {
    // Static HTML contains the default filters. Restore the URL selection once the client loader has run.
    const values = { plaats: query.place ?? "", aanbod: query.offer ?? "", sortering: query.sort };
    for (const [name, value] of Object.entries(values)) {
      const field = formRef.current?.elements.namedItem(name);
      if (field instanceof HTMLSelectElement) field.value = value;
    }
  }, [query.place, query.offer, query.sort, query.category, query.page]);

  function pageUrl(page: number) {
    const next = new URLSearchParams(search);
    if (page > 1) next.set("pagina", String(page));
    else next.delete("pagina");
    return next.size ? `?${next}` : "/aanbod";
  }

  return (
    <>
      <header className={`section ${styles.titleBand}`}>
        <div className="container"><h1>Actueel aanbod</h1><p>Een huis kopen of huren? Bekijk ook onze bedrijfsruimtes en agrarische panden.</p></div>
      </header>
      <section className={`container section ${styles.overview}`} aria-label="Zoekresultaten">
        <CategoryLinks current={query.category} onOverview search={search} />
        <Form
          method="get"
          action="/aanbod"
          className={styles.filters}
          ref={formRef}
          preventScrollReset
          replace
          onChange={(event) => {
            // Each selection gets a history entry. Confirming it again should not add a duplicate.
            void submit(event.currentTarget, { preventScrollReset: true, replace: false });
          }}
        >
          {query.category && <input type="hidden" name="categorie" value={query.category} />}
          <label>Plaats
            <select name="plaats" defaultValue={query.place ?? ""}>
              <option value="">Alle plaatsen</option>
              {query.place && !places.includes(query.place) && <option>{query.place}</option>}
              {places.map((place) => <option key={place}>{place}</option>)}
            </select>
          </label>
          <label>Koop of huur
            <select name="aanbod" defaultValue={query.offer ?? ""}>
              <option value="">Koop en huur</option>
              <option value="koop">Te koop</option>
              <option value="huur">Te huur</option>
            </select>
          </label>
          <label>Sorteer op
            <select name="sortering" defaultValue={query.sort}>
              {listingSorts.map(({ value, label }) => <option value={value} key={value}>{label}</option>)}
            </select>
          </label>
          <button className="button button-outline" type="submit">Toon resultaten</button>
          {(query.category || query.place || query.offer) && <Link className="button" to="/aanbod">Wis filters</Link>}
        </Form>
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
      </section>
      <SearchRequest />
    </>
  );
}
