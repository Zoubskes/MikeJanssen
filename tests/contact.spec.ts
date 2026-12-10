import { expect, test } from "@playwright/test";

test("aanvraag vanaf een objectdetail wordt gevalideerd en blijft lokaal", async ({ page }) => {
  await page.goto("/aanbod/vrijstaande-woning-well");
  await page.getByRole("main").getByRole("link", { name: "Doe een aanvraag" }).click();
  await expect(page).toHaveURL(/\/aanbod\/vrijstaande-woning-well#aanvraag$/);
  const form = page.getByRole("form", { name: "Aanvraagformulier" });
  await expect(form).toHaveAttribute("data-listing-slug", "vrijstaande-woning-well");
  await expect(form.getByText("Vrijstaande woning met tuin")).toBeVisible();
  await expect(form.getByLabel("Waar gaat uw vraag over?")).toHaveValue("bezichtiging");
  const message = form.getByLabel("Uw bericht");
  await form.getByRole("button", { name: "Volgende stap" }).click();
  expect(await message.evaluate((input: HTMLTextAreaElement) => input.validity.valueMissing)).toBe(true);
  await message.fill("Ik wil een bezichtiging plannen.");
  await form.getByRole("button", { name: "Volgende stap" }).click();
  await expect(form.getByRole("heading", { name: "Uw gegevens" })).toBeFocused();
  await form.getByLabel("Naam").fill("Demo bezoeker");
  await form.getByLabel("E-mailadres").fill("demo@example.test");
  await form.getByRole("button", { name: "Volgende stap" }).click();
  await expect(form.getByRole("heading", { name: "Controleren" })).toBeFocused();
  await expect(form.getByText("demo@example.test")).toBeVisible();
  await form.getByRole("button", { name: "Vorige stap" }).click();
  await expect(form.getByLabel("Naam")).toHaveValue("Demo bezoeker");
  await form.getByRole("button", { name: "Volgende stap" }).click();
  const initialUrl = page.url();
  const submissions: string[] = [];
  page.on("request", (request) => {
    if (request.method() === "POST") submissions.push(request.url());
  });
  await form.getByRole("button", { name: "Rond testaanvraag af" }).click();
  await expect(page.getByRole("status").filter({ hasText: "Aanvraag gecontroleerd" })).toHaveAttribute("data-listing-slug", "vrijstaande-woning-well");
  await expect(page.getByRole("heading", { name: "Aanvraag gecontroleerd" })).toBeFocused();
  await expect(page.getByText("Het formulier is correct ingevuld. Er is geen bericht verzonden.")).toBeVisible();
  expect(page.url()).toBe(initialUrl);
  expect(submissions).toEqual([]);
});

test("cijfers tellen op bij scrollen, terwijl de footer bereikbaar blijft", async ({ page }) => {
  await page.goto("/");
  const stats = page.getByRole("region", { name: "Mike Janssen in cijfers" });
  const firstCounter = stats.locator("dd [aria-hidden=true]").first();
  const expectedValue = await stats.locator("dd span:not([aria-hidden])").first().textContent();
  expect(expectedValue).toMatch(/^[1-9]\d*\+$/);

  await firstCounter.evaluate((counter) => {
    counter.setAttribute("data-observed-values", "");
    new MutationObserver(() => {
      counter.setAttribute("data-observed-values", `${counter.getAttribute("data-observed-values")}|${counter.textContent}`);
    }).observe(counter, { characterData: true, childList: true, subtree: true });
  });
  await stats.scrollIntoViewIfNeeded();
  await expect(firstCounter).toHaveAttribute("data-observed-values", /\|[0-9]\+/);
  await expect(firstCounter).toHaveText(expectedValue!);
  const footer = page.getByRole("contentinfo");
  await expect(footer.getByRole("heading", { name: "Dienstverlening" })).toBeVisible();
  await expect(footer.getByRole("link", { name: "Agrarisch" })).toHaveAttribute("href", "/aanbod?categorie=agrarisch");
});

test("de footer toont het adres, beide telefoonnummers en het lidmaatschap", async ({ page }) => {
  await page.goto("/");
  const footer = page.getByRole("contentinfo");
  await expect(footer.locator("address")).toContainText("Oude Weistraat 4");
  await expect(footer.locator("address")).toContainText("5334 LL Velddriel");
  await expect(footer.getByRole("link", { name: "(0418) 635862" })).toHaveAttribute("href", "tel:+31418635862");
  await expect(footer.getByRole("link", { name: "06 54338008" })).toHaveAttribute("href", "tel:+31654338008");
  await expect(footer.getByText("Lid van Vastgoed Nederland")).toBeVisible();
  const logo = footer.locator('img[src="/images/vastgoedned.png"]');
  await logo.scrollIntoViewIfNeeded();
  await expect(logo).toHaveJSProperty("naturalWidth", 1773);
  const categories = page.getByRole("navigation", { name: "Categorieën in het aanbod" });
  await expect(categories.getByRole("link")).toHaveText(["Bedrijfsmatig", "Wonen", "Agrarisch"]);
});

test("minder beweging toont direct de eindcijfers", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const stats = page.getByRole("region", { name: "Mike Janssen in cijfers" });
  await stats.scrollIntoViewIfNeeded();
  await expect(stats.locator("dt")).toHaveCount(4);
  const expectedValue = await stats.locator("dd span:not([aria-hidden])").first().textContent();
  expect(expectedValue).toMatch(/^[1-9]\d*\+$/);
  await expect(stats.locator("dd [aria-hidden=true]").first()).toHaveText(expectedValue!);
  await expect(page.getByRole("heading", { level: 1 })).toHaveCSS("animation-name", "none");
});

test("een andere advertentie geeft het formulier zijn eigen referentie", async ({ page }) => {
  await page.goto("/aanbod");
  await page.getByRole("link", { name: "Bedrijfsruimte met kantoor", exact: true }).click();
  const form = page.getByRole("form", { name: "Aanvraagformulier" });
  await expect(form).toHaveAttribute("data-listing-slug", "bedrijfsruimte-hedel");
  await expect(form).toContainText("Bedrijfsruimte met kantoor");
});

test("Bekijk aanbod en contactacties zijn beschikbaar", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Hoe werkt het?" })).toBeVisible();
  const dock = page.getByRole("complementary", { name: "Direct contact" });
  await page.getByRole("heading", { name: "Hoe werkt het?" }).scrollIntoViewIfNeeded();
  await expect(dock.getByRole("link", { name: "Bel Mike Janssen" })).toHaveAttribute("href", "tel:+31418635862");
  const whatsapp = dock.getByRole("button", { name: "WhatsApp" });
  await whatsapp.click();
  await expect(dock.getByText("WhatsApp volgt")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(whatsapp).toBeFocused();
  await expect(dock.getByText("WhatsApp volgt")).toBeHidden();
  const nav = page.getByRole("navigation", { name: "Hoofdnavigatie" });
  await nav.getByRole("link", { name: /^(Bekijk aanbod|Aanbod)$/ }).click();
  await expect(page).toHaveURL(/\/aanbod$/);
});

test("de laadindicator blijft zichtbaar tijdens een wachtende navigatie", async ({ page }) => {
  let releaseRoute!: () => void;
  const pendingRoute = new Promise<void>((resolve) => { releaseRoute = resolve; });
  await page.route(/\/assets\/listings-[^/]+\.js$/, async (route) => {
    await pendingRoute;
    await route.continue();
  });
  await page.goto("/");
  const whatsapp = page.getByRole("button", { name: "WhatsApp" });
  await whatsapp.click();
  await expect(page.getByText("WhatsApp volgt")).toBeVisible();
  await whatsapp.click();
  const indicator = page.getByText("Pagina laden…");
  await expect(indicator).toBeHidden();

  try {
    await page.getByRole("link", { name: "Bekijk het aanbod", exact: true }).click();
    await expect(indicator).toBeVisible();
  } finally {
    releaseRoute();
  }
  await expect(page.getByRole("heading", { name: "Actueel aanbod" })).toBeVisible();
  await expect(indicator).toBeHidden();
});

test("de spinner verschijnt ook na verversen en verdwijnt daarna", async ({ page }) => {
  await page.goto("/");
  const indicator = page.getByText("Pagina laden…");
  await expect(indicator).toBeHidden();
  await page.reload({ waitUntil: "commit" });
  await expect(indicator).toBeVisible();
  await expect(indicator).toBeHidden();
});
