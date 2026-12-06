import type { Config } from "@react-router/dev/config";
import { demoListings } from "./app/features/listings/data/demo-listings";

export default {
  ssr: false,
  prerender: ["/", "/aanbod", ...demoListings.map(({ slug }) => `/aanbod/${slug}`)],
} satisfies Config;
