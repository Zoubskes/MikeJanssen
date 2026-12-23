import { Head } from '@inertiajs/react';

type ListingIndexProps = {
    title: string;
};

export default function ListingsIndex({ title }: ListingIndexProps) {
    return (
        <main>
            <Head title={title} />
            <h1>{title}</h1>
        </main>
    );
}
