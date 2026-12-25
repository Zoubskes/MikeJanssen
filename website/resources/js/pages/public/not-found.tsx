import { Head, Link } from '@inertiajs/react';
import { Button, Stack, Text, Title } from '@mantine/core';
import layoutStyles from '@/layouts/public-layout.module.css';
import { index as listingsIndex } from '@/routes/listings';
import styles from './not-found.module.css';

export default function NotFound() {
    return (
        <main
            id="inhoud"
            className={`${layoutStyles.container} ${styles.page}`}
            tabIndex={-1}
        >
            <Head title="Pagina niet gevonden" />
            <Stack gap="sm" align="flex-start">
                <Title order={1}>Pagina niet gevonden</Title>
                <Text>Deze pagina bestaat niet of is verplaatst.</Text>
                <Button component={Link} href={listingsIndex.url()}>
                    Bekijk het aanbod
                </Button>
            </Stack>
        </main>
    );
}
