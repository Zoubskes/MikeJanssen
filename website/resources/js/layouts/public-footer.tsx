import { Link } from '@inertiajs/react';
import { Title } from '@mantine/core';
import { listingCategories } from '@/features/listings';
import { home } from '@/routes';
import { index as listingsIndex } from '@/routes/listings';
import {
    callLink,
    contactAddress,
    contactEmail,
    mobileLabel,
    mobileLink,
    phoneLabel,
} from './public-contact-settings';
import styles from './public-footer.module.css';
import layoutStyles from './public-layout.module.css';

export function PublicFooter() {
    const homeUrl = home.url();

    return (
        <footer className={styles.footer}>
            <div className={`${layoutStyles.container} ${styles.grid}`}>
                <div className={styles.brand}>
                    <Link href={homeUrl} className={styles.logo}>
                        <img
                            src="/images/mike-janssen.svg"
                            alt="Mike Janssen"
                            width={284}
                            height={74}
                        />
                    </Link>
                    <p>
                        Uw makelaar voor woningen, bedrijfsruimten en agrarische
                        objecten.
                    </p>
                </div>
                <nav aria-label="Aanbod in de voettekst">
                    <Title order={2} size="h5">
                        Aanbod
                    </Title>
                    <ul>
                        <li>
                            <Link href={listingsIndex.url()}>
                                Bekijk volledig aanbod
                            </Link>
                        </li>
                        {listingCategories.map(({ value, label }) => (
                            <li key={value}>
                                <Link
                                    href={listingsIndex.url({
                                        query: { categorie: value },
                                    })}
                                >
                                    {label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
                <nav aria-label="Dienstverlening in de voettekst">
                    <Title order={2} size="h5">
                        Dienstverlening
                    </Title>
                    <ul>
                        <li>
                            <Link href={`${homeUrl}#diensten`}>
                                Onze dienstverlening
                            </Link>
                        </li>
                        <li>
                            <Link href={`${homeUrl}#aanvraag-uitleg`}>
                                Hoe werkt het?
                            </Link>
                        </li>
                    </ul>
                </nav>
                <div>
                    <Title order={2} size="h5">
                        Contact
                    </Title>
                    <address className={styles.address}>
                        {contactAddress.street}
                        <br />
                        {contactAddress.locality}
                    </address>
                    <ul>
                        <li>
                            <a href={`mailto:${contactEmail}`}>
                                {contactEmail}
                            </a>
                        </li>
                        <li>
                            Telefoon <a href={callLink}>{phoneLabel}</a>
                        </li>
                        <li>
                            Mobiel <a href={mobileLink}>{mobileLabel}</a>
                        </li>
                    </ul>
                    <div className={styles.membership}>
                        <img
                            src="/images/vastgoedned.png"
                            alt=""
                            width={76}
                            height={76}
                            loading="lazy"
                        />
                        <span>Lid van Vastgoed Nederland</span>
                    </div>
                </div>
            </div>
            <div className={`${layoutStyles.container} ${styles.bottom}`}>
                <span>© Mike Janssen</span>
                <span>
                    Ontwikkeld door <strong>ZDMarketing</strong>
                </span>
            </div>
        </footer>
    );
}
