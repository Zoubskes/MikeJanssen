import { expect, test } from "@playwright/test";

test("open het volledige aanbod vanuit de hero", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("picture img")).toHaveJSProperty("complete", true);
  expect(await page.locator("picture img").evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
  await page.getByRole("link", { name: "Bekijk het aanbod" }).click();
  await expect(page).toHaveURL(/\/aanbod$/);
  await expect(page.getByRole("heading", { name: "6 resultaten" })).toBeVisible();
  await expect(page.getByRole("main")).toBeFocused();
});

test("categorie, lege selectie, herladen, terug en objectdetail", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("navigation", { name: "Categorieën in het aanbod" }).getByRole("link", { name: "Agrarisch" }).click();
  await expect(page).toHaveURL(/categorie=agrarisch/);
  await page.reload();
  await expect(page.getByRole("heading", { name: "2 resultaten", exact: true })).toBeVisible();
  await page.getByLabel("Koop of huur").selectOption("huur");
  await page.getByRole("button", { name: "Toon resultaten" }).click();
  await expect(page.getByText("Er is geen aanbod dat past bij deze filters.")).toBeVisible();
  await page.goBack();
  await page.getByRole("link", { name: "Agrarisch erf met grond" }).click();
  await expect(page.getByRole("heading", { name: "Agrarisch erf met grond" })).toBeVisible();
});

test("plaats en koop of huur filteren direct, ook samen en na teruggaan", async ({ page }) => {
  await page.goto("/aanbod");
  const place = page.getByRole("combobox", { name: "Plaats", exact: true });
  const offer = page.getByLabel("Koop of huur");
  const cards = page.getByRole("article");
  await expect(cards).toHaveCount(6);
  await offer.selectOption("huur");
  await expect(cards).toHaveCount(2);
  await place.selectOption("Hedel");
  await expect(cards).toHaveCount(1);
  await expect(cards).toContainText("Hedel");
  await expect(page).toHaveURL(/plaats=Hedel/);
  await expect(page).toHaveURL(/aanbod=huur/);
  await page.reload();
  await expect(place).toHaveValue("Hedel");
  await expect(offer).toHaveValue("huur");
  await expect(cards).toHaveCount(1);
  await offer.selectOption("koop");
  await expect(page.getByText("Er is geen aanbod dat past bij deze filters.")).toBeVisible();
  await page.goBack();
  await expect(offer).toHaveValue("huur");
  await expect(cards).toHaveCount(1);
  await offer.selectOption("");
  await place.selectOption("Well");
  await expect(cards).toHaveCount(1);
  await expect(cards).toContainText("Well");
  await page.getByRole("link", { name: "Wis filters" }).click();
  await expect(place).toHaveValue("");
  await expect(offer).toHaveValue("");
  await expect(cards).toHaveCount(6);
});

test("zoekwensen leiden ook zonder resultaten naar het juiste formulier", async ({ page }) => {
  await page.goto("/aanbod");
  const request = page.getByRole("region", { name: "Niet gevonden wat u zocht?" });
  const link = request.getByRole("link", { name: "Geef uw wensen door" });
  await expect(link).toBeVisible();
  await page.getByRole("combobox", { name: "Plaats" }).selectOption("Hedel");
  await page.getByLabel("Koop of huur").selectOption("koop");
  await expect(page.getByText("Er is geen aanbod dat past bij deze filters.")).toBeVisible();
  await link.click();
  await expect(page).toHaveURL(/onderwerp=zoekwensen#aanvraag$/);
  const form = page.getByRole("form", { name: "Aanvraagformulier" });
  await expect(form).toBeInViewport();
  await expect(form.getByRole("combobox")).toHaveValue("zoekwensen");
});

test("onbekende object-URL toont een herstelroute", async ({ page }) => {
  await page.goto("/aanbod/onbekend-object");
  await expect(page.getByRole("heading", { name: "Pand niet gevonden" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Bekijk het aanbod" })).toBeVisible();
});

test("sortering verandert het aanbod en blijft behouden bij herladen", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/aanbod");
  const sort = page.getByLabel("Sorteer op");
  const results = page.getByRole("region", { name: "Zoekresultaten" });
  await expect(sort).toHaveValue("newest");
  await sort.selectOption("price_asc");
  await expect(page).toHaveURL(/sortering=price_asc/);
  const first = results.getByRole("article").first();
  await expect(first.getByRole("heading")).toHaveText("Karakteristieke hoekwoning");
  await page.reload();
  await expect(sort).toHaveValue("price_asc");
  await expect(first.getByRole("heading")).toHaveText("Karakteristieke hoekwoning");
});

test("bij herhaald wisselen van categorie blijft er één sorteerkeuze staan", async ({ page }) => {
  await page.goto("/");
  const categories = page.getByRole("navigation", { name: "Categorieën in het aanbod" });
  for (const [label, value] of [["Wonen", "wonen"], ["Bedrijfsmatig", "bedrijfsmatig"], ["Agrarisch", "agrarisch"], ["Wonen", "wonen"]]) {
    const category = categories.getByRole("link", { name: label, exact: true });
    await category.click();
    await expect(page).toHaveURL(new RegExp(`categorie=${value}`));
    await expect(category).toHaveAttribute("aria-current", "true");
    await expect(page.getByRole("combobox", { name: "Sorteer op" })).toHaveCount(1);
    await expect(page.getByRole("button", { name: "Toon resultaten" })).toHaveCount(1);
    await expect(page.getByRole("region", { name: "Zoekresultaten" }).getByRole("article")).toHaveCount(2);
  }
});
