import { Head, Link, usePage } from '@inertiajs/react';
import { Button, Group, Text, Title } from '@mantine/core';
import { ArrowRight } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { FeaturedListings } from '@/features/home/components/featured-listings';
import { HomeServices } from '@/features/home/components/home-services';
import { PracticeStats } from '@/features/home/components/practice-stats';
import { RequestProcess } from '@/features/home/components/request-process';
import { InquiryForm } from '@/features/inquiries/components/inquiry-form';
import {
    type ListingCardData,
    ListingCategoryLinks,
} from '@/features/listings';
import layoutStyles from '@/layouts/public-layout.module.css';
import { index as listingsIndex } from '@/routes/listings';
import styles from './welcome.module.css';

export default function Welcome({
    featuredListings,
}: {
    featuredListings: ListingCardData[];
}) {
    const { url } = usePage();
    const initialTopic =
        new URL(url, 'http://localhost').searchParams.get('onderwerp') ?? '';

    return (
        <main id="inhoud" tabIndex={-1}>
            <Head title="Uw makelaar voor huis en bedrijf" />

            <section className={styles.hero} aria-labelledby="home-title">
                <picture className={styles.photo}>
                    <source
                        media="(max-width: 40rem)"
                        srcSet="/images/aan-het-water-mobiel.webp"
                    />
                    <img
                        src="/images/aan-het-water.webp"
                        width={1938}
                        height={812}
                        alt=""
                        fetchPriority="high"
                    />
                </picture>
                <div
                    className={`${layoutStyles.container} ${styles.heroContent}`}
                >
                    <Title id="home-title" order={1} className={styles.title}>
                        Uw makelaar voor huis en bedrijf
                    </Title>
                    <Text className={styles.intro}>
                        Kopen, huren, verkopen of verhuren? Mike begeleidt u
                        persoonlijk bij woningen, bedrijfsruimten en agrarische
                        objecten.
                    </Text>
                    <Group gap="0.6rem">
                        <Button
                            component={Link}
                            href={listingsIndex.url()}
                            rightSection={
                                <ArrowRight size={16} aria-hidden="true" />
                            }
                        >
                            Bekijk het aanbod
                        </Button>
                        <Button
                            component="a"
                            href="#aanvraag"
                            variant="outline"
                            className={styles.secondaryAction}
                        >
                            Doe een aanvraag
                        </Button>
                    </Group>
                </div>
            </section>

            <div className={styles.categories}>
                <div className={layoutStyles.container}>
                    <ListingCategoryLinks />
                </div>
            </div>

            <FeaturedListings listings={featuredListings} />
            <PracticeStats />
            <HomeServices />
            <RequestProcess />

            <ScrollReveal
                className={`${layoutStyles.container} ${styles.inquiry}`}
            >
                <InquiryForm key={initialTopic} initialTopic={initialTopic} />
            </ScrollReveal>
        </main>
    );
}
