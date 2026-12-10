import type { Route } from "./+types/listing-detail";
import { demoSource, getClientListingsSource } from "../features/listings/data/listings-source";
import type { ListingsSource } from "../features/listings/data/listings-source";
import { ListingDetails } from "../features/listings/components/listing-details";
import { InquiryPanel } from "../features/inquiry/components/inquiry-section";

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
      <ListingDetails item={item} />
      <InquiryPanel listing={item} />
    </>
  );
}
