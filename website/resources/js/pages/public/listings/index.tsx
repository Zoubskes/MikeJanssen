import { Head, Link } from '@inertiajs/react';
import {
    Button,
    Container,
    Group,
    SimpleGrid,
    Stack,
    Text,
    Title,
} from '@mantine/core';
import { ListingCard, type ListingCoverImage } from '@/features/listings';
import { index as listingsIndex } from '@/routes/listings';

type Listing = {
    title: string;
    slug: string;
    city: string;
    category: string;
    coverImage: ListingCoverImage | null;
};

type ListingCategory = 'wonen' | 'bedrijfsmatig' | 'agrarisch';

type ListingIndexProps = {
    title: string;
    listings: Listing[];
    activeCategory: ListingCategory | null;
};

const categoryOptions: { label: string; value: ListingCategory | null }[] = [
    { label: 'Alles', value: null },
    { label: 'Wonen', value: 'wonen' },
    { label: 'Bedrijfsmatig', value: 'bedrijfsmatig' },
    { label: 'Agrarisch', value: 'agrarisch' },
];

export default function ListingsIndex({
    title,
    listings,
    activeCategory,
}: ListingIndexProps) {
    const emptyMessage =
        activeCategory === null
            ? 'Er is momenteel geen vastgoedaanbod.'
            : 'Er zijn momenteel geen panden in deze categorie.';

    return (
        <Container component="main" py="xl">
            <Head title={title} />

            <Stack gap="lg">
                <Title order={1}>{title}</Title>

                <nav aria-label="Aanbodcategorieën">
                    <Group gap="xs">
                        {categoryOptions.map(({ label, value }) => {
                            const isActive = value === activeCategory;
                            const href =
                                value === null
                                    ? listingsIndex.url()
                                    : listingsIndex.url({
                                          query: { categorie: value },
                                      });

                            return (
                                <Button
                                    key={label}
                                    component={Link}
                                    href={href}
                                    variant={isActive ? 'filled' : 'default'}
                                    aria-current={isActive ? 'page' : undefined}
                                >
                                    {label}
                                </Button>
                            );
                        })}
                    </Group>
                </nav>

                {listings.length === 0 ? (
                    <Text>{emptyMessage}</Text>
                ) : (
                    <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }}>
                        {listings.map(({ slug, title, city, coverImage }) => (
                            <ListingCard
                                key={slug}
                                title={title}
                                city={city}
                                coverImage={coverImage}
                            />
                        ))}
                    </SimpleGrid>
                )}
            </Stack>
        </Container>
    );
}
