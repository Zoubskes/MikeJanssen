export const contactEmail = "info@mikejanssen.nl";
export const callLink = "tel:+31418635862";

export function getWhatsAppLink(number: string | undefined) {
  const internationalNumber = number?.trim().replace(/^\+/, "");
  if (!internationalNumber || !/^[1-9]\d{6,14}$/.test(internationalNumber)) return null;
  return `https://wa.me/${internationalNumber}`;
}
