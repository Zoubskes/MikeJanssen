import type { Route } from "./+types/home";
import { demoSource, getClientListingsSource } from "../features/listings/data/listings-source";
import { FeaturedListings } from "../features/listings/components/featured-listings";
import { InquirySection } from "../features/inquiry/components/inquiry-section";
import { PracticeStats } from "../features/home/components/practice-stats";
import { HomeCategories } from "../features/home/components/home-categories";
import { HomeHero } from "../features/home/components/home-hero";
import { Services } from "../features/home/components/services";

const featuredQuery = { page: 1, pageSize: 8, sort: "newest" } as const;

export const meta: Route.MetaFunction = () => [
  { title: "Mike Janssen | Uw makelaar voor huis en bedrijf" },
  { name: "description", content: "Bekijk woningen, bedrijfsruimten en agrarische objecten te koop of te huur. Mike Janssen begeleidt u persoonlijk bij aankoop, verkoop, huur en verhuur." },
];

export async function loader() {
  return demoSource.list(featuredQuery);
}

export async function clientLoader({ request }: Route.ClientLoaderArgs) {
  return getClientListingsSource().list(featuredQuery, request.signal);
}
clientLoader.hydrate = true as const;

export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    <>
      <HomeHero />
      <HomeCategories />
      <FeaturedListings items={loaderData.items} />
      <PracticeStats />
      <Services />
      <InquirySection />
    </>
  );
}
