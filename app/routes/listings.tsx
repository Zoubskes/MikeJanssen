import type { Route } from "./+types/listings";
import { demoSource, getClientListingsSource } from "../features/listings/data/listings-source";
import { ListingOverview } from "../features/listings/components/listing-overview";
import { parseListingQuery } from "../features/listings/model";
import { SearchRequest } from "../features/listings/components/search-request";

export const meta: Route.MetaFunction = () => [
  { title: "Actueel aanbod | Mike Janssen" },
  { name: "description", content: "Bekijk woningen, bedrijfsruimte en agrarische objecten." },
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
  return (
    <>
      <ListingOverview {...loaderData} />
      <SearchRequest />
    </>
  );
}
