import { Head, Link } from '@inertiajs/react';
import { Anchor, Button, Group, Stack, Text, Title } from '@mantine/core';
import { InquiryForm } from '@/features/inquiries/components/inquiry-form';
import {
    formatListingPrice,
    listingOfferLabels,
    type ListingCoverImage,
    type ListingOffer,
    type ListingPrice,
} from '@/features/listings';
import { PublicContactActions } from '@/layouts/public-contact-actions';
import layoutStyles from '@/layouts/public-layout.module.css';
import { index as listingsIndex } from '@/routes/listings';
import styles from './show.module.css';

type ListingShowProps = {
    title: string;
    listing: {
        title: string;
        slug: string;
        city: string;
        coverImage: ListingCoverImage | null;
        offerType: ListingOffer | null;
        price: ListingPrice | null;
        description: string | null;
        features: { label: string; value: string }[];
    };
};

export default function ListingsShow({ title, listing }: ListingShowProps) {
    const { coverImage, offerType, price, description, features } = listing;
    const priceText = formatListingPrice(price);

    return (
        <main
            id="inhoud"
            tabIndex={-1}
            className={`${layoutStyles.container} ${styles.page}`}
        >
            <Head title={title} />
            <Stack gap="md">
                <Anchor component={Link} href={listingsIndex.url()}>
                    ← Terug naar aanbod
                </Anchor>

                <div className={styles.detail}>
                    {coverImage && (
                        <img
                            src={coverImage.url}
                            alt={coverImage.alt}
                            fetchPriority="high"
                        />
                    )}

                    <Stack gap="xs">
                        <Text>
                            {listing.city}
                            {offerType && ` · ${listingOfferLabels[offerType]}`}
                        </Text>
                        <Title order={1}>{listing.title}</Title>
                        {priceText && (
                            <Text fw={700} size="lg">
                                {priceText}
                            </Text>
                        )}
                        {description && (
                            <Text className={styles.description}>
                                {description}
                            </Text>
                        )}
                        {features.length > 0 && (
                            <section aria-labelledby="listing-features">
                                <Title
                                    id="listing-features"
                                    order={2}
                                    size="h4"
                                >
                                    Kenmerken
                                </Title>
                                <dl className={styles.features}>
                                    {features.map(({ label, value }, index) => (
                                        <div key={`${label}-${index}`}>
                                            <dt>{label}</dt>
                                            <dd>{value}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </section>
                        )}
                        <Group gap="0.55rem">
                            <Button
                                component="a"
                                href="#aanvraag"
                                variant="outline"
                            >
                                Doe een aanvraag
                            </Button>
                            <PublicContactActions
                                subject={`Vraag over ${listing.title} in ${listing.city}`}
                            />
                        </Group>
                    </Stack>
                </div>
                <div className={styles.inquiry}>
                    <InquiryForm key={listing.slug} listing={listing} />
                </div>
            </Stack>
        </main>
    );
}
