// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, expect, it } from "vitest";
import { CategoryLinks, ListingGrid } from "./listing-ui";
import { demoListings } from "../data/demo-listings";

afterEach(cleanup);

it("toont de actieve categorie en behoudt filters bij het wisselen", () => {
  render(
    <MemoryRouter>
      <CategoryLinks current="wonen" onOverview search={new URLSearchParams("categorie=wonen&plaats=Well&pagina=2")} />
    </MemoryRouter>,
  );
  expect(screen.getByRole("link", { name: "Wonen" }).getAttribute("aria-current")).toBe("true");
  expect(screen.getByRole("link", { name: "Agrarisch" }).getAttribute("href"))
    .toBe("/aanbod?categorie=agrarisch&plaats=Well");
});

it("toont een object met prijs op aanvraag en een detailroute", () => {
  render(<MemoryRouter><ListingGrid items={[demoListings[2]]} /></MemoryRouter>);
  expect(screen.getByText("Prijs op aanvraag")).toBeTruthy();
  expect(screen.getByRole("link", { name: "Agrarisch erf met grond" }).getAttribute("href"))
    .toBe("/aanbod/agrarisch-erf-driel");
});
