import { Text, Title } from '@mantine/core';
import styles from './listing-card.module.css';

export type ListingCoverImage = {
    url: string;
    alt: string;
};

type ListingCardProps = {
    title: string;
    city: string;
    coverImage: ListingCoverImage | null;
};

export function ListingCard({ title, city, coverImage }: ListingCardProps) {
    return (
        <article className={styles.card}>
            <div
                className={styles.cardMedia}
                aria-hidden={coverImage ? undefined : true}
            >
                {coverImage && (
                    <img
                        src={coverImage.url}
                        alt={coverImage.alt}
                        loading="lazy"
                        decoding="async"
                    />
                )}
            </div>

            <div className={styles.cardBody}>
                <Title order={2} size="h4">
                    {title}
                </Title>
                <Text c="dimmed">{city}</Text>
            </div>
        </article>
    );
}
