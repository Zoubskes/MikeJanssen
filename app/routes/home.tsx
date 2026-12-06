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
  { title: "Mike Janssen | Uw makelaar in de Bommelerwaard" },
  { name: "description", content: "Een huis kopen, huren of verkopen? Ontdek hoe Mike Janssen u helpt in de Bommelerwaard." },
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
          <source media="(max-width: 40rem)" srcSet="/images/rivierlicht-mobiel.webp" />
          <img src="/images/rivierlicht.webp" alt="" width="1600" height="800" fetchPriority="high" />
        </picture>
        <div className={`container ${styles.heroContent}`}>
          <h1>Uw makelaar in de Bommelerwaard</h1>
          <p>Een huis kopen, huren of verkopen? Mike helpt u graag verder. Ook voor bedrijfsruimte of agrarische panden.</p>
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
