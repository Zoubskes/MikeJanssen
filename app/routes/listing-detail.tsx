import { Link } from "react-router";
import type { Route } from "./+types/listing-detail";
import { demoSource, getClientListingsSource } from "../features/listings/data/listings-source";
import { formatPrice } from "../features/listings/model";
import type { ListingsSource } from "../features/listings/data/listings-source";
import { ContactActions } from "../shared/layout/site-layout";
import { InquiryPanel } from "../features/inquiry/inquiry-section";
import { Fragment } from "react";
import styles from "../features/listings/listings.module.css";

async function loadDetail(source: ListingsSource, slug: string, signal: AbortSignal) {
  const item = await source.detail(slug, signal);
  if (!item) throw new Response(null, { status: 404 });
  return item;
}

export async function loader({ params, request }: Route.LoaderArgs) {
  return loadDetail(demoSource, params.slug, request.signal);
}

export async function clientLoader({ params, request }: Route.ClientLoaderArgs) {
  return loadDetail(getClientListingsSource(), params.slug, request.signal);
}
clientLoader.hydrate = true as const;

export const meta: Route.MetaFunction = ({ data }) => [
  { title: data ? `${data.title} in ${data.place} | Mike Janssen` : "Pand niet gevonden | Mike Janssen" },
];

export default function ListingDetail({ loaderData: item }: Route.ComponentProps) {
  return (
    <>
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
      <InquiryPanel listing={item} />
    </>
  );
}
