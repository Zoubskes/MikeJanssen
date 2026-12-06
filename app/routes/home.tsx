import { Link } from "react-router";
import type { Route } from "./+types/home";
import { demoSource, getClientListingsSource } from "../features/listings/data/listings-source";
import { CategoryLinks } from "../features/listings/listing-ui";
import { FeaturedListings } from "../features/listings/featured-listings";
import { InquirySection } from "../features/inquiry/inquiry-section";
import { PracticeStats } from "../features/home/practice-stats";
import { Services } from "../features/home/services";
import styles from "./home.module.css";

const featuredQuery = { page: 1, pageSize: 8, sort: "newest" } as const;

export const meta: Route.MetaFunction = () => [
  { title: "Mike Janssen | Uw makelaar voor huis en bedrijf" },
  { name: "description", content: "Bekijk woningen, bedrijfsruimten en agrarische panden te koop of te huur. Mike Janssen begeleidt u persoonlijk bij aankoop, verkoop, huur en verhuur." },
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
      <section className={styles.hero}>
        <picture className={styles.heroPhoto}>
          <source media="(max-width: 40rem)" srcSet="/images/aan-het-water-mobiel.webp" />
          <img src="/images/aan-het-water.webp" alt="" width="1938" height="812" fetchPriority="high" />
        </picture>
        <div className={`container ${styles.heroContent}`}>
          <h1>Uw makelaar voor huis en bedrijf</h1>
          <p>Kopen, huren, verkopen of verhuren? Mike begeleidt u persoonlijk bij woningen, bedrijfsruimten en agrarische panden.</p>
          <div className={styles.heroActions}>
            <Link className="button button-primary" to="/aanbod">Bekijk het aanbod <span aria-hidden="true">→</span></Link>
            <a className="button button-outline" href="#aanvraag">Doe een aanvraag</a>
          </div>
        </div>
      </section>
      <div className={styles.categories}><div className="container"><CategoryLinks /></div></div>
      <FeaturedListings items={loaderData.items} />
      <PracticeStats />
      <Services />
      <InquirySection />
    </>
  );
}
