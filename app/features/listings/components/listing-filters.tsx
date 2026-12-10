import { useEffect, useRef } from "react";
import { Form, Link, useSubmit } from "react-router";
import { listingSorts } from "../model";
import type { ListingQuery } from "../model";
import styles from "./listings.module.css";

export function ListingFilters({ query, places }: { query: ListingQuery; places: string[] }) {
  const submit = useSubmit();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    // Static HTML contains the default filters. Restore the URL selection once the client loader has run.
    const values = { plaats: query.place ?? "", aanbod: query.offer ?? "", sortering: query.sort };
    for (const [name, value] of Object.entries(values)) {
      const field = formRef.current?.elements.namedItem(name);
      if (field instanceof HTMLSelectElement) field.value = value;
    }
  }, [query.place, query.offer, query.sort, query.category, query.page]);

  return (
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
  );
}
