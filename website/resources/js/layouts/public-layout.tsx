import { Link, usePage } from '@inertiajs/react';
import { MantineProvider } from '@mantine/core';
import type { PropsWithChildren } from 'react';
import '@mantine/core/styles.layer.css';
import { home } from '@/routes';
import { index as listingsIndex } from '@/routes/listings';
import { PublicContactActions } from './public-contact-actions';
import { PublicFloatingContact } from './public-floating-contact';
import { PublicFooter } from './public-footer';
import styles from './public-layout.module.css';

export default function PublicLayout({ children }: PropsWithChildren) {
    const { url } = usePage();
    const listingsUrl = listingsIndex.url();
    const isListingsPage = url.split('?')[0] === listingsUrl;

    return (
        <MantineProvider>
            <div className={styles.site}>
                <header className={styles.header}>
                    <div className={`${styles.container} ${styles.bar}`}>
                        <Link href={home.url()} className={styles.logo}>
                            <img
                                src="/images/mike-janssen.svg"
                                alt="Mike Janssen – Beheer, Taxatie en Beleggingspanden"
                                width={284}
                                height={74}
                            />
                        </Link>

                        <nav aria-label="Hoofdnavigatie">
                            <Link
                                href={listingsUrl}
                                className={styles.listingsLink}
                                aria-current={
                                    isListingsPage ? 'page' : undefined
                                }
                            >
                                <span className={styles.desktopLabel}>
                                    Bekijk aanbod{' '}
                                    <span aria-hidden="true">↗</span>
                                </span>
                                <span className={styles.mobileLabel}>
                                    Aanbod
                                </span>
                            </Link>
                        </nav>

                        <PublicContactActions />
                    </div>
                </header>
                {children}
                <PublicFooter />
                <PublicFloatingContact key={url.split('?')[0]} />
            </div>
        </MantineProvider>
    );
}
