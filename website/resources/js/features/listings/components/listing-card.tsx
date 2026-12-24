import { Link } from '@inertiajs/react';
import { Text, Title } from '@mantine/core';
import styles from './listing-card.module.css';

export type ListingCoverImage = {
    url: string;
    alt: string;
};

export type ListingOffer = 'koop' | 'huur';

export type ListingPrice = {
    kind: 'asking' | 'monthly' | 'square_meter_year' | 'on_request';
    amountCents: number | null;
};

type ListingCardProps = {
    title: string;
    city: string;
    href: string;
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

function formatPrice(price: ListingPrice | null): string | null {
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

const offerLabels = { koop: 'Te koop', huur: 'Te huur' };

export function ListingCard({
    title,
    city,
    href,
    coverImage,
    offerType,
    price,
}: ListingCardProps) {
    const priceText = formatPrice(price);

    return (
        <article className={styles.card}>
            <div
                className={styles.cardMedia}
                aria-hidden={coverImage || offerType ? undefined : true}
            >
                {coverImage && (
                    <img
                        src={coverImage.url}
                        alt={coverImage.alt}
                        loading="lazy"
                        decoding="async"
                    />
                )}
                {offerType && (
                    <span className={styles.offer} data-offer={offerType}>
                        {offerLabels[offerType]}
                    </span>
                )}
            </div>

            <div className={styles.cardBody}>
                <Title order={3} size="h4">
                    <Link className={styles.detailLink} href={href}>
                        {title}
                    </Link>
                </Title>
                <Text>{city}</Text>
                {priceText && (
                    <strong className={styles.price}>{priceText}</strong>
                )}
            </div>
        </article>
    );
}
