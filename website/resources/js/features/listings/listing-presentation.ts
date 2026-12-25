export type ListingCoverImage = {
    url: string;
    alt: string;
};

export type ListingOffer = 'koop' | 'huur';
export type ListingCategory = 'wonen' | 'bedrijfsmatig' | 'agrarisch';

export const listingCategories: { value: ListingCategory; label: string }[] = [
    { value: 'bedrijfsmatig', label: 'Bedrijfsmatig' },
    { value: 'wonen', label: 'Wonen' },
    { value: 'agrarisch', label: 'Agrarisch' },
];

export type ListingPrice = {
    kind: 'asking' | 'monthly' | 'square_meter_year' | 'on_request';
    amountCents: number | null;
};

export type ListingCardData = {
    title: string;
    slug: string;
    city: string;
    category: string;
    coverImage: ListingCoverImage | null;
    offerType: ListingOffer | null;
    price: ListingPrice | null;
};

const euro = new Intl.NumberFormat('nl-NL', {
    style: 'currency',
    currency: 'EUR',
    trailingZeroDisplay: 'stripIfInteger',
});

const priceSuffix = {
    asking: '',
    monthly: ' per maand',
    square_meter_year: ' per m² per jaar',
};

export function formatListingPrice(price: ListingPrice | null): string | null {
    if (price === null) {
        return null;
    }

    if (price.kind === 'on_request') {
        return 'Prijs op aanvraag';
    }

    if (price.amountCents === null) {
        return null;
    }

    return euro.format(price.amountCents / 100) + priceSuffix[price.kind];
}

export const listingOfferLabels = { koop: 'Te koop', huur: 'Te huur' };
