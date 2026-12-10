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
  await expect(page.getByRole("link", { name: "Bel (0418) 635862" })).toHaveAttribute("href", "tel:+31418635862");
  const mail = page.getByRole("link", { name: /Mail Mike\s*info@mikejanssen\.nl/ });
  await expect(mail).toBeVisible();
  await expect(mail).toHaveAttribute("href", "mailto:info@mikejanssen.nl");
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

test("Aanbod blijft zichtbaar en de header krijgt pas bij scrollen een achtergrond", async ({ page, isMobile }) => {
  await page.goto("/");
  const header = page.getByRole("banner");
  await expect(header).toHaveAttribute("data-surface", "hero");
  await expect(header.getByRole("navigation").getByRole("link")).toHaveCount(1);
  await expect(header.getByRole("button")).toHaveCount(0);
  if (!isMobile) await expect(header).toHaveCSS("backdrop-filter", "blur(14px)");
  await expect(header).toHaveCSS("background-color", isMobile ? "rgba(0, 0, 0, 0)" : "rgba(255, 255, 255, 0.08)");
  await expect(header.getByRole("img")).toHaveAttribute("src", "/images/mike-janssen.svg");
  await expect(header.getByRole("img")).toHaveCSS("filter", "none");
  await expect(header.getByRole("img")).toHaveJSProperty("complete", true);
  expect(await header.getByRole("img").evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  const icon = await page.locator('head link[rel="icon"]').getAttribute("href");
  expect((await page.request.get(icon!)).ok()).toBe(true);
  if (isMobile) {
    await expect(header.getByRole("link", { name: "Aanbod", exact: true })).toBeInViewport();
    await expect(header.getByRole("link", { name: "Bel ons" })).toBeHidden();
    await expect(page.getByRole("link", { name: "Bel Mike Janssen" })).toBeInViewport();
  } else {
    await expect(header.getByRole("link", { name: "Mail ons" }).locator("svg")).toBeAttached();
    await expect(header.getByRole("link", { name: "Bel ons" }).locator("svg")).toBeAttached();
  }
  await page.getByRole("heading", { name: "Hoe werkt het?" }).scrollIntoViewIfNeeded();
  await expect(header).toHaveAttribute("data-surface", "solid");
  await expect(header.getByRole("img")).toHaveAttribute("src", "/images/mike-janssen.svg");
  await expect(header).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(header.getByRole("link", { name: isMobile ? "Aanbod" : "Bekijk aanbod", exact: true })).toBeInViewport();
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(header).toHaveCSS("background-color", isMobile ? "rgba(0, 0, 0, 0)" : "rgba(255, 255, 255, 0.08)");
  await page.reload();
  await expect(header).toHaveCSS("background-color", isMobile ? "rgba(0, 0, 0, 0)" : "rgba(255, 255, 255, 0.08)");
  await expect(header.getByRole("img")).toHaveAttribute("src", "/images/mike-janssen.svg");
});

test("op een grote telefoon blijft er ruimte voor de categorieën en uitgelicht aanbod", async ({ page }) => {
  await page.setViewportSize({ width: 440, height: 956 });
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Uitgelicht aanbod" })).toBeInViewport({ ratio: 1 });
  await expect(page.getByRole("banner").getByRole("link", { name: "Aanbod", exact: true })).toBeInViewport();
});
