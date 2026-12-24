import { Head, Link } from '@inertiajs/react';
import { Anchor, Stack, Text, Title } from '@mantine/core';
import styles from '@/layouts/public-layout.module.css';
import { index as listingsIndex } from '@/routes/listings';

type ListingShowProps = {
    title: string;
    listing: {
        title: string;
        city: string;
    };
};

export default function ListingsShow({ title, listing }: ListingShowProps) {
    return (
        <main className={styles.container}>
            <Head title={`${title} in ${listing.city}`} />
            <Stack gap="md" py="xl" align="start">
                <Anchor component={Link} href={listingsIndex.url()}>
                    ← Terug naar aanbod
                </Anchor>
                <div>
                    <Text>{listing.city}</Text>
                    <Title order={1}>{listing.title}</Title>
                </div>
            </Stack>
        </main>
    );
}
