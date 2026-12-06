import { describe, expect, it, vi } from "vitest";
import { formatPrice, parseListingQuery } from "../model";
import { demoListings } from "./demo-listings";
import { createHttpSource, demoSource } from "./listings-source";

const query = { page: 1, pageSize: 12, sort: "newest" } as const;

describe("aanbodfilters", () => {
  it("vertaalt URL-waarden en gebruikt veilige standaardwaarden", () => {
    expect(parseListingQuery(new URL("http://demo/aanbod?categorie=agrarisch&aanbod=koop&plaats=Driel&pagina=2&sortering=oldest")))
      .toEqual({ category: "agrarisch", offer: "koop", place: "Driel", page: 2, pageSize: 12, sort: "oldest" });
    expect(parseListingQuery(new URL("http://demo/aanbod?categorie=overig&aanbod=anders&pagina=-1&sortering=anders")))
      .toEqual({ ...query, category: undefined, offer: undefined, place: undefined });
  });

  it("combineert filters en past paginering toe na sorteren", async () => {
    const filtered = await demoSource.list({ ...query, category: "bedrijfsmatig", offer: "huur", place: "Hedel" });
    expect(filtered.items.map(({ slug }) => slug)).toEqual(["bedrijfsruimte-hedel"]);
    expect((await demoSource.list({ ...query, category: "agrarisch", offer: "huur" })).total).toBe(0);
    const page = await demoSource.list({ ...query, page: 2, pageSize: 1 });
    expect(page.total).toBe(6);
    expect(page.items[0].slug).toBe("bedrijfsruimte-hedel");
    expect(await demoSource.detail("onbekend")).toBeNull();
  });

  it("sorteert prijs binnen elke eenheid en zet prijs op aanvraag onderaan", async () => {
    const ascending = await demoSource.list({ ...query, sort: "price_asc" });
    const descending = await demoSource.list({ ...query, sort: "price_desc" });
    expect(ascending.items.map(({ slug }) => slug)).toEqual([
      "hoekwoning-kerkdriel", "vrijstaande-woning-well", "bedrijfsunit-ammerzoden",
      "bedrijfsruimte-hedel", "agrarisch-erf-driel", "landbouwgrond-rossum",
    ]);
    expect(descending.items.map(({ slug }) => slug)).toEqual([
      "vrijstaande-woning-well", "hoekwoning-kerkdriel", "bedrijfsruimte-hedel",
      "bedrijfsunit-ammerzoden", "agrarisch-erf-driel", "landbouwgrond-rossum",
    ]);
  });

  it("toont de prijseenheid naast het bedrag", () => {
    expect(formatPrice({ kind: "monthly", amount: 3250 })).toMatch(/3\.250 per maand$/);
    expect(formatPrice({ kind: "square_meter_year", amount: 65 })).toMatch(/65 per m² per jaar$/);
    expect(formatPrice({ kind: "on_request" })).toBe("Prijs op aanvraag");
  });
});

describe("ASP.NET Core HTTP-adapter", () => {
  it("vertaalt de query en geeft het abort-signaal door", async () => {
    const mock = vi.fn<typeof fetch>().mockResolvedValue(Response.json({
      items: [demoListings[2]], total: 1, places: ["Driel"],
    }));
    const signal = new AbortController().signal;
    const source = createHttpSource("/api/v1/", mock);
    expect((await source.list({ ...query, sort: "price_asc", category: "agrarisch", place: "Driel", offer: "koop" }, signal)).total).toBe(1);
    expect(mock).toHaveBeenCalledWith(
      "/api/v1/listings?page=1&pageSize=12&sort=price_asc&category=agrarisch&place=Driel&offer=koop",
      { signal },
    );
  });

  it("leest detail, accepteert lege resultaten en vertaalt een 404", async () => {
    const mock = vi.fn<typeof fetch>()
      .mockResolvedValueOnce(Response.json(demoListings[0]))
      .mockResolvedValueOnce(Response.json({ items: [], total: 0, places: [] }))
      .mockResolvedValueOnce(new Response(null, { status: 404 }));
    const source = createHttpSource("/api/v1", mock);
    expect(await source.detail(demoListings[0].slug)).toEqual(demoListings[0]);
    expect(await source.list(query)).toEqual({ items: [], total: 0, places: [] });
    expect(await source.detail("onbekend")).toBeNull();
  });

  it("meldt tijdelijke fouten en ongeldige payloads", async () => {
    const mock = vi.fn<typeof fetch>()
      .mockResolvedValueOnce(new Response(null, { status: 503 }))
      .mockResolvedValueOnce(Response.json({ items: [{}], total: 1, places: [] }));
    const source = createHttpSource("/api/v1", mock);
    await expect(source.list(query)).rejects.toThrow("503");
    await expect(source.list(query)).rejects.toThrow("Ongeldige API-respons");
  });
});
