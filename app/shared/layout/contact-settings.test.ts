import { expect, it } from "vitest";
import { getWhatsAppLink } from "./contact-settings";

it("maakt alleen een WhatsApp-link met een geldig internationaal nummer", () => {
  expect(getWhatsAppLink(undefined)).toBeNull();
  expect(getWhatsAppLink("  ")).toBeNull();
  expect(getWhatsAppLink("0612345678")).toBeNull();
  expect(getWhatsAppLink("https://example.com")).toBeNull();
  expect(getWhatsAppLink(" +31612345678 ")).toBe("https://wa.me/31612345678");
});
