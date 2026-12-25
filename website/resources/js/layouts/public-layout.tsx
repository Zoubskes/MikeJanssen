import { Link, usePage } from '@inertiajs/react';
import { MantineProvider } from '@mantine/core';
import { type PropsWithChildren, useSyncExternalStore } from 'react';
import '@mantine/core/styles.layer.css';
import { home } from '@/routes';
import { index as listingsIndex } from '@/routes/listings';
import { PublicContactActions } from './public-contact-actions';
import { PublicFloatingContact } from './public-floating-contact';
import { PublicFooter } from './public-footer';
import { PublicRouteProgress } from './public-route-progress';
import { publicTheme } from './public-theme';
import styles from './public-layout.module.css';

function subscribeToScroll(onChange: () => void) {
    window.addEventListener('scroll', onChange, { passive: true });
    return () => window.removeEventListener('scroll', onChange);
}

export default function PublicLayout({ children }: PropsWithChildren) {
    const { url } = usePage();
    const path = url.split(/[?#]/, 1)[0];
    const listingsUrl = listingsIndex.url();
    const scrolled = useSyncExternalStore(
        subscribeToScroll,
        () => window.scrollY > 0,
        () => false,
    );

    return (
        <MantineProvider theme={publicTheme} forceColorScheme="light">
            <div className={styles.site}>
                <a className={styles.skipLink} href="#inhoud">
                    Naar inhoud
                </a>
                <header
                    className={styles.header}
                    data-surface={
                        path === home.url() && !scrolled ? 'hero' : 'solid'
                    }
                >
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
                                    path === listingsUrl ? 'page' : undefined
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
                <PublicRouteProgress />
                {children}
                <PublicFooter />
                <PublicFloatingContact key={path} />
            </div>
        </MantineProvider>
    );
}
