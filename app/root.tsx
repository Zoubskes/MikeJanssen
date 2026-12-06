import { Links, Meta, Outlet, Scripts, ScrollRestoration, isRouteErrorResponse, useLocation, useRouteError } from "react-router";
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { SiteFooter, SiteHeader } from "./shared/layout/site-layout";
import { FloatingContact } from "./shared/layout/floating-contact";
import { PageMessage } from "./shared/ui/page-message";
import { RouteProgress } from "./shared/ui/route-progress";
import { categories } from "./features/listings/model";
import "./shared/styles/global.css";

const categoryLinks = categories.map(({ value, label }) => ({ href: `/aanbod?categorie=${value}`, label }));

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const previousPath = useRef(pathname);
  const content = useRef<HTMLElement>(null);

  useEffect(() => {
    if (previousPath.current !== pathname) {
      content.current?.focus({ preventScroll: true });
      previousPath.current = pathname;
    }
  }, [pathname]);

  return (
    <html lang="nl">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="noindex, nofollow" />
        <link rel="icon" type="image/png" sizes="64x64" href="/favicon.png" />
        <noscript><style>{"[data-route-progress] { display: none; }"}</style></noscript>
        <Meta />
        <Links />
      </head>
      <body>
        <a className="skip-link" href="#inhoud">Naar inhoud</a>
        <SiteHeader />
        <RouteProgress />
        <main id="inhoud" data-hero={pathname === "/" ? "true" : undefined} ref={content} tabIndex={-1}>{children}</main>
        <SiteFooter categoryLinks={categoryLinks} />
        <FloatingContact />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function HydrateFallback() {
  return null;
}

export function ErrorBoundary() {
  const error = useRouteError();
  if (isRouteErrorResponse(error) && error.status === 404) {
    return <PageMessage title="Pand niet gevonden" description="Bekijk het actuele aanbod voor andere mogelijkheden." />;
  }
  return <PageMessage title="Er ging iets mis" description="Probeer het over een moment opnieuw." retry />;
}
