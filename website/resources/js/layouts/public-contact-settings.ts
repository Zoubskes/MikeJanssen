export const contactEmail = 'info@mikejanssen.nl';
export const callLink = 'tel:+31418635862';
export const phoneLabel = '(0418) 635862';
export const mobileLink = 'tel:+31654338008';
export const mobileLabel = '06 54338008';
export const contactAddress = {
    street: 'Oude Weistraat 4',
    locality: '5334 LL Velddriel',
};

export function getWhatsAppLink(number: string | undefined) {
    const internationalNumber = number?.trim().replace(/^\+/, '');

    return internationalNumber && /^[1-9]\d{6,14}$/.test(internationalNumber)
        ? `https://wa.me/${internationalNumber}`
        : null;
}
