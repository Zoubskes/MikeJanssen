import { Head, Link, router } from '@inertiajs/react';
import {
    Button,
    NativeSelect,
    SimpleGrid,
    Stack,
    Text,
    Title,
} from '@mantine/core';
import {
    ListingCard,
    type ListingCategory,
    ListingCategoryLinks,
    type ListingCoverImage,
    type ListingOffer,
    type ListingPrice,
} from '@/features/listings';
import layoutStyles from '@/layouts/public-layout.module.css';
import { home } from '@/routes';
import {
    index as listingsIndex,
    show as listingsShow,
} from '@/routes/listings';
import styles from './index.module.css';

type Listing = {
    title: string;
    slug: string;
    city: string;
    category: string;
    coverImage: ListingCoverImage | null;
    offerType: ListingOffer | null;
    price: ListingPrice | null;
};

type ListingSort = 'newest' | 'oldest' | 'price_asc' | 'price_desc';

type ListingIndexProps = {
    title: string;
    listings: Listing[];
    pagination: {
        currentPage: number;
        lastPage: number;
        total: number;
    };
    activeCategory: ListingCategory | null;
    activeCity: string | null;
    activeOffer: ListingOffer | null;
    activeSort: ListingSort;
    availableCities: string[];
};

const sortOptions: { label: string; value: ListingSort }[] = [
    { label: 'Nieuwste eerst', value: 'newest' },
    { label: 'Oudste eerst', value: 'oldest' },
    { label: 'Prijs laag naar hoog', value: 'price_asc' },
    { label: 'Prijs hoog naar laag', value: 'price_desc' },
];

function filterUrl(
    category: ListingCategory | null,
    city: string | null,
    offer: string | null,
    sort: string,
    page = 1,
) {
    return listingsIndex.url({
        query: {
            categorie: category,
            plaats: city,
            aanbod: offer,
            sortering: sort === 'newest' ? null : sort,
            pagina: page === 1 ? null : page,
        },
    });
}

export default function ListingsIndex({
    title,
    listings,
    pagination: { currentPage, lastPage, total },
    activeCategory,
    activeCity,
    activeOffer,
    activeSort,
    availableCities,
}: ListingIndexProps) {
    const hasFilters =
        activeCategory !== null || activeCity !== null || activeOffer !== null;
    const emptyMessage = hasFilters
        ? 'Er zijn geen panden gevonden met deze filters.'
        : 'Er is momenteel geen vastgoedaanbod.';
    const cities =
        activeCity !== null && !availableCities.includes(activeCity)
            ? [activeCity, ...availableCities]
            : availableCities;

    return (
        <main>
            <Head title={title} />

            <header className={styles.titleBand}>
                <div className={layoutStyles.container}>
                    <Title order={1}>Actueel aanbod</Title>
                    <p>
                        Een huis kopen of huren? Bekijk ook onze bedrijfsruimtes
                        en agrarische objecten.
                    </p>
                </div>
            </header>

            <section
                className={`${layoutStyles.container} ${styles.overview}`}
                aria-labelledby="listing-results"
            >
                <ListingCategoryLinks
                    overview={{
                        activeCategory,
                        categoryUrl: (category) =>
                            filterUrl(
                                category,
                                activeCity,
                                activeOffer,
                                activeSort,
                            ),
                    }}
                />

                <div className={styles.filters}>
                    <NativeSelect
                        label="Plaats"
                        value={activeCity ?? ''}
                        data={[
                            { label: 'Alle plaatsen', value: '' },
                            ...cities,
                        ]}
                        classNames={{ input: styles.filterInput }}
                        onChange={(event) =>
                            router.get(
                                filterUrl(
                                    activeCategory,
                                    event.currentTarget.value || null,
                                    activeOffer,
                                    activeSort,
                                ),
                                {},
                                { preserveScroll: true },
                            )
                        }
                    />
                    <NativeSelect
                        label="Koop of huur"
                        value={activeOffer ?? ''}
                        data={[
                            { label: 'Koop en huur', value: '' },
                            { label: 'Te koop', value: 'koop' },
                            { label: 'Te huur', value: 'huur' },
                        ]}
                        classNames={{ input: styles.filterInput }}
                        onChange={(event) =>
                            router.get(
                                filterUrl(
                                    activeCategory,
                                    activeCity,
                                    event.currentTarget.value || null,
                                    activeSort,
                                ),
                                {},
                                { preserveScroll: true },
                            )
                        }
                    />
                    <NativeSelect
                        label="Sorteer op"
                        value={activeSort}
                        data={sortOptions}
                        classNames={{ input: styles.filterInput }}
                        onChange={(event) =>
                            router.get(
                                filterUrl(
                                    activeCategory,
                                    activeCity,
                                    activeOffer,
                                    event.currentTarget.value,
                                ),
                                {},
                                { preserveScroll: true },
                            )
                        }
                    />
                    {hasFilters && (
                        <Link
                            className={styles.clearFilters}
                            href={filterUrl(null, null, null, activeSort)}
                            preserveScroll
                        >
                            Wis filters
                        </Link>
                    )}
                </div>

                <Title
                    id="listing-results"
                    order={2}
                    className={styles.resultsHeading}
                >
                    {total} {total === 1 ? 'resultaat' : 'resultaten'}
                </Title>

                {listings.length === 0 ? (
                    <Text>{emptyMessage}</Text>
                ) : (
                    <SimpleGrid
                        cols={{ base: 1, sm: 2, lg: 3 }}
                        spacing="clamp(0.85rem, 2vw, 1.4rem)"
                    >
                        {listings.map(
                            ({
                                slug,
                                title,
                                city,
                                coverImage,
                                offerType,
                                price,
                            }) => (
                                <ListingCard
                                    key={slug}
                                    title={title}
                                    city={city}
                                    href={listingsShow.url({ slug })}
                                    coverImage={coverImage}
                                    offerType={offerType}
                                    price={price}
                                />
                            ),
                        )}
                    </SimpleGrid>
                )}

                {lastPage > 1 && (
                    <nav
                        className={styles.pagination}
                        aria-label="Resultaatpagina’s"
                    >
                        {currentPage > 1 && (
                            <Link
                                href={filterUrl(
                                    activeCategory,
                                    activeCity,
                                    activeOffer,
                                    activeSort,
                                    currentPage - 1,
                                )}
                            >
                                Vorige
                            </Link>
                        )}
                        <span>
                            Pagina {currentPage} van {lastPage}
                        </span>
                        {currentPage < lastPage && (
                            <Link
                                href={filterUrl(
                                    activeCategory,
                                    activeCity,
                                    activeOffer,
                                    activeSort,
                                    currentPage + 1,
                                )}
                            >
                                Volgende
                            </Link>
                        )}
                    </nav>
                )}

                <Stack
                    component="section"
                    align="flex-start"
                    gap="xs"
                    mt="xl"
                    aria-labelledby="listing-search-request"
                >
                    <Title id="listing-search-request" order={2} size="h3">
                        Staat uw pand er niet bij?
                    </Title>
                    <Button
                        component={Link}
                        href={`${home.url({ query: { onderwerp: 'zoekwensen' } })}#aanvraag`}
                    >
                        Geef uw wensen door
                    </Button>
                </Stack>
            </section>
        </main>
    );
}
