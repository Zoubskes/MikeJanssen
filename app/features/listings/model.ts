export const categories = [
  { value: "wonen", label: "Wonen" },
  { value: "bedrijfsmatig", label: "Bedrijfsmatig" },
  { value: "agrarisch", label: "Agrarisch" },
] as const;

export type Category = typeof categories[number]["value"];
export type Offer = "koop" | "huur";

export const listingSorts = [
  { value: "newest", label: "Nieuwste eerst" },
  { value: "oldest", label: "Oudste eerst" },
  { value: "price_asc", label: "Prijs laag naar hoog" },
  { value: "price_desc", label: "Prijs hoog naar laag" },
] as const;
export type ListingSort = typeof listingSorts[number]["value"];

type Price =
  | { kind: "on_request" }
  | { kind: "asking" | "monthly" | "square_meter_year"; amount: number };

export interface Listing {
  slug: string;
  title: string;
  place: string;
  category: Category;
  offer: Offer;
  price: Price;
  publishedAt: string;
  description: string;
  features: { label: string; value: string }[];
  image?: { src: string; alt: string; width: number; height: number };
}

export interface ListingQuery {
  category?: Category;
  place?: string;
  offer?: Offer;
  sort: ListingSort;
  page: number;
  pageSize: number;
}

export interface ListingPage {
  items: Listing[];
  total: number;
  places: string[];
}

export function isCategory(value: unknown): value is Category {
  return categories.some((category) => category.value === value);
}

export function isOffer(value: unknown): value is Offer {
  return value === "koop" || value === "huur";
}

export function parseListingQuery(url: URL): ListingQuery {
  const category = url.searchParams.get("categorie");
  const offer = url.searchParams.get("aanbod");
  const sort = listingSorts.find((option) => option.value === url.searchParams.get("sortering"))?.value ?? "newest";
  const page = Number(url.searchParams.get("pagina"));
  return {
    category: isCategory(category) ? category : undefined,
    place: url.searchParams.get("plaats")?.trim() || undefined,
    offer: isOffer(offer) ? offer : undefined,
    sort,
    page: Number.isSafeInteger(page) && page > 0 ? page : 1,
    pageSize: 12,
  };
}

const priceGroup = { asking: 0, monthly: 1, square_meter_year: 2, on_request: 3 };

export function compareListings(a: Listing, b: Listing, sort: ListingSort) {
  const newestFirst = Date.parse(b.publishedAt) - Date.parse(a.publishedAt);
  const tie = a.slug.localeCompare(b.slug, "nl");
  if (sort === "oldest") return -newestFirst || tie;
  if (sort === "price_asc" || sort === "price_desc") {
    const group = priceGroup[a.price.kind] - priceGroup[b.price.kind];
    if (group) return group;
    if (a.price.kind !== "on_request" && b.price.kind !== "on_request") {
      const difference = a.price.amount - b.price.amount;
      if (difference) return sort === "price_asc" ? difference : -difference;
    }
  }
  return newestFirst || tie;
}

const euros = new Intl.NumberFormat("nl-NL", {
  style: "currency", currency: "EUR", minimumFractionDigits: 0,
});
const priceSuffix = { asking: " k.k.", monthly: " per maand", square_meter_year: " per m² per jaar" };

export function formatPrice(price: Price) {
  return price.kind === "on_request" ? "Prijs op aanvraag" : euros.format(price.amount) + priceSuffix[price.kind];
}
