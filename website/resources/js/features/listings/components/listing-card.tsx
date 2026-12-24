import { Link } from '@inertiajs/react';
import { Text, Title } from '@mantine/core';
import {
    formatListingPrice,
    listingOfferLabels,
    type ListingCoverImage,
    type ListingOffer,
    type ListingPrice,
} from '../listing-presentation';
import styles from './listing-card.module.css';

type ListingCardProps = {
    title: string;
    city: string;
    href: string;
    coverImage: ListingCoverImage | null;
    offerType: ListingOffer | null;
    price: ListingPrice | null;
};

export function ListingCard({
    title,
    city,
    href,
    coverImage,
    offerType,
    price,
}: ListingCardProps) {
    const priceText = formatListingPrice(price);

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
                        {listingOfferLabels[offerType]}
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
