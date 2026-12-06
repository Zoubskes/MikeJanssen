import { index, route } from "@react-router/dev/routes";
import type { RouteConfig } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("aanbod", "routes/listings.tsx"),
  route("aanbod/:slug", "routes/listing-detail.tsx"),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
