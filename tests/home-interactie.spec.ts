import { expect, test } from "@playwright/test";

test("uitgelicht aanbod schuift vooruit en terug", async ({ page }) => {
  await page.goto("/");
  const featured = page.getByRole("region", { name: "Uitgelicht aanbod" });
  const previous = featured.getByRole("button", { name: "Vorige advertentie" });
  await expect(previous).toBeDisabled();
  const rail = featured.getByRole("list");
  await expect(rail).toHaveCSS("scrollbar-width", "none");
  expect(await rail.evaluate((list) => list.clientWidth)).toBe(await page.evaluate(() => document.documentElement.clientWidth));
  await featured.getByRole("button", { name: "Volgende advertentie" }).click();
  await expect(previous).toBeEnabled();
  await expect.poll(() => featured.getByRole("list").evaluate((list) => list.scrollLeft)).toBeGreaterThan(0);
  await previous.click();
  await expect(previous).toBeDisabled();
  await expect(featured.getByRole("link", { name: "Bekijk volledig aanbod" })).toHaveAttribute("href", "/aanbod");
});

test("dienstkeuze werkt door in de aanvraag en contact staat direct naast het formulier", async ({ page }) => {
  await page.goto("/");
  const services = page.getByRole("region", { name: "Onze dienstverlening" });
  const taxatie = services.getByRole("button", { name: "Taxatie" });
  await taxatie.click();
  await expect(taxatie).toHaveAttribute("aria-pressed", "true");
  await expect(services.locator("img")).toHaveJSProperty("complete", true);
  expect(await services.locator("img").evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  await services.getByRole("link", { name: "Vraag een taxatie aan" }).click();
  await expect(page.getByRole("form").getByLabel("Waar gaat uw vraag over?")).toHaveValue("advies");
  await expect(page.getByRole("link", { name: "Bel 0418 635 862" })).toHaveAttribute("href", "tel:+31418635862");
  const footer = page.getByRole("contentinfo");
  await expect(footer.getByText("Ontwikkeld door ZDMarketing")).toBeVisible();
  await expect(footer.getByRole("link", { name: "Doe een aanvraag" })).toHaveCount(0);
});

test("de tijdlijn markeert stap 1, 2 en 3 in volgorde", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const guide = page.getByRole("region", { name: "Hoe werkt het?" });
  const timeline = guide.getByRole("list");
  await expect(timeline).toHaveAttribute("data-stage", "0");
  await timeline.evaluate((list) => {
    list.setAttribute("data-seen", "");
    new MutationObserver(() => list.setAttribute("data-seen", `${list.getAttribute("data-seen")}${list.getAttribute("data-stage")}`))
      .observe(list, { attributes: true, attributeFilter: ["data-stage"] });
  });
  await guide.getByRole("heading", { name: "Vertel wat u zoekt" }).scrollIntoViewIfNeeded();
  await expect(timeline).toHaveAttribute("data-seen", /^1/);
  await guide.getByRole("heading", { name: "Samen bepalen we het vervolg" }).scrollIntoViewIfNeeded();
  await expect(timeline).toHaveAttribute("data-seen", "123");
});

test("de header blijft zichtbaar en verandert van oppervlak na scrollen", async ({ page }) => {
  await page.goto("/");
  const header = page.getByRole("banner");
  await expect(header).toHaveAttribute("data-surface", "hero");
  await expect(header).toHaveCSS("background-color", "rgb(234, 243, 251)");
  await expect(header.locator("img")).toHaveAttribute("src", "/images/mike-janssen-transparant.png");
  await expect(header.locator("img")).toHaveCSS("filter", "none");
  await expect(header.locator("img")).toHaveJSProperty("complete", true);
  expect(await header.locator("img").evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  const icon = await page.locator('head link[rel="icon"]').getAttribute("href");
  expect((await page.request.get(icon!)).ok()).toBe(true);
  await expect(header.getByRole("link", { name: "Mail ons" }).locator("svg")).toBeAttached();
  await expect(header.getByRole("link", { name: "Bel ons" }).locator("svg")).toBeAttached();
  await page.getByRole("heading", { name: "Hoe werkt het?" }).scrollIntoViewIfNeeded();
  await expect(header).toHaveAttribute("data-surface", "solid");
  await expect(header.locator("img")).toHaveAttribute("src", "/images/mike-janssen-transparant.png");
  await expect(header.getByRole("link", { name: "Bekijk aanbod" })).toBeInViewport();
  await page.reload();
  await expect(header.locator("img")).toHaveAttribute("src", "/images/mike-janssen-transparant.png");
});
