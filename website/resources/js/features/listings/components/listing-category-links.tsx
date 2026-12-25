import { Link } from '@inertiajs/react';
import { index as listingsIndex } from '@/routes/listings';
import styles from './listing-category-links.module.css';

export type ListingCategory = 'wonen' | 'bedrijfsmatig' | 'agrarisch';

const categories: { value: ListingCategory; label: string; icon: string }[] = [
    {
        value: 'bedrijfsmatig',
        label: 'Bedrijfsmatig',
        icon: 'M3 21V7l18-4v18H3Zm5 0v-8h8v8M8 9h2m4 0h2',
    },
    {
        value: 'wonen',
        label: 'Wonen',
        icon: 'M3 11 12 3l9 8M5 10v10h5v-6h4v6h5V10',
    },
    {
        value: 'agrarisch',
        label: 'Agrarisch',
        icon: 'M5 13V6h6l2 7h6l2 4M6 17h7m-1-8h4m-7 9a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm13 1a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
    },
];

type ListingCategoryLinksProps = {
    overview?: {
        activeCategory: ListingCategory | null;
        categoryUrl: (category: ListingCategory | null) => string;
    };
};

export function ListingCategoryLinks({ overview }: ListingCategoryLinksProps) {
    return (
        <nav className={styles.links} aria-label="Aanbodcategorieën">
            {overview && (
                <Link
                    href={overview.categoryUrl(null)}
                    preserveScroll
                    aria-current={
                        overview.activeCategory === null ? 'page' : undefined
                    }
                >
                    Alles
                </Link>
            )}
            {categories.map(({ value, label, icon }) => (
                <Link
                    key={value}
                    href={
                        overview?.categoryUrl(value) ??
                        listingsIndex.url({ query: { categorie: value } })
                    }
                    preserveScroll={overview !== undefined}
                    aria-current={
                        overview?.activeCategory === value ? 'page' : undefined
                    }
                >
                    <svg
                        aria-hidden="true"
                        width="27"
                        height="27"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.55"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d={icon} />
                    </svg>
                    {label}
                </Link>
            ))}
        </nav>
    );
}
