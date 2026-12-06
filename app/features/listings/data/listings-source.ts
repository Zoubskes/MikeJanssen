import { compareListings, isCategory, isOffer } from "../model";
import type { Listing, ListingPage, ListingQuery } from "../model";
import { demoListings } from "./demo-listings";

export interface ListingsSource {
  list(query: ListingQuery, signal?: AbortSignal): Promise<ListingPage>;
  detail(slug: string, signal?: AbortSignal): Promise<Listing | null>;
}

export const demoSource: ListingsSource = {
  async list(query, signal) {
    signal?.throwIfAborted();
    const matches = demoListings.filter((item) =>
      (!query.category || item.category === query.category) &&
      (!query.place || item.place === query.place) &&
      (!query.offer || item.offer === query.offer)
    ).sort((a, b) => compareListings(a, b, query.sort));
    const offset = (query.page - 1) * query.pageSize;
    return {
      items: matches.slice(offset, offset + query.pageSize),
      total: matches.length,
      places: [...new Set(demoListings.map(({ place }) => place))].sort((a, b) => a.localeCompare(b, "nl")),
    };
  },
  async detail(slug, signal) {
    signal?.throwIfAborted();
    return demoListings.find((item) => item.slug === slug) ?? null;
  },
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isListing(value: unknown): value is Listing {
  if (!isRecord(value) || !isRecord(value.price)) return false;
  const { price, image } = value;
  const priced = typeof price.kind === "string" && ["asking", "monthly", "square_meter_year"].includes(price.kind) &&
    typeof price.amount === "number" && Number.isFinite(price.amount) && price.amount >= 0;
  return typeof value.slug === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.slug) &&
    typeof value.title === "string" && typeof value.place === "string" &&
    isCategory(value.category) && isOffer(value.offer) &&
    typeof value.publishedAt === "string" && Number.isFinite(Date.parse(value.publishedAt)) &&
    typeof value.description === "string" &&
    (price.kind === "on_request" || priced) &&
    Array.isArray(value.features) && value.features.every((feature: unknown) =>
      isRecord(feature) && typeof feature.label === "string" && typeof feature.value === "string") &&
    (image === undefined || (isRecord(image) && typeof image.src === "string" &&
      (image.src.startsWith("https://") || /^\/(?![\\/])/.test(image.src)) &&
      typeof image.alt === "string" && isPositiveInteger(image.width) && isPositiveInteger(image.height)));
}

function isPositiveInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value > 0;
}

export function createHttpSource(baseUrl: string, fetcher: typeof fetch = fetch): ListingsSource {
  const endpoint = `${baseUrl.replace(/\/$/, "")}/listings`;

  return {
    async list(query, signal) {
      const params = new URLSearchParams({
        page: String(query.page), pageSize: String(query.pageSize), sort: query.sort,
      });
      if (query.category) params.set("category", query.category);
      if (query.place) params.set("place", query.place);
      if (query.offer) params.set("offer", query.offer);
      const response = await fetcher(`${endpoint}?${params}`, { signal });
      if (!response.ok) throw new Error(`Aanbod ophalen mislukt (${response.status})`);
      const body: unknown = await response.json();
      if (!isRecord(body) || !Array.isArray(body.items) || !body.items.every(isListing) ||
        typeof body.total !== "number" || !Number.isSafeInteger(body.total) || body.total < body.items.length ||
        !Array.isArray(body.places) || !body.places.every((place: unknown) => typeof place === "string")) {
        throw new Error("Ongeldige API-respons voor aanbod");
      }
      return { items: body.items, total: body.total, places: body.places };
    },
    async detail(slug, signal) {
      const response = await fetcher(`${endpoint}/${encodeURIComponent(slug)}`, { signal });
      if (response.status === 404) return null;
      if (!response.ok) throw new Error(`Object ophalen mislukt (${response.status})`);
      const body: unknown = await response.json();
      if (!isListing(body)) throw new Error("Ongeldige API-respons voor object");
      return body;
    },
  };
}

export function getClientListingsSource(): ListingsSource {
  const baseUrl = import.meta.env.VITE_LISTINGS_API_BASE?.trim();
  return baseUrl ? createHttpSource(baseUrl) : demoSource;
}
