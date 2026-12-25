import { Link } from '@inertiajs/react';
import { Button, Text, Title, UnstyledButton } from '@mantine/core';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useId, useState } from 'react';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import layoutStyles from '@/layouts/public-layout.module.css';
import { home } from '@/routes';
import styles from './home-services.module.css';

const services = [
    {
        title: 'Beheer',
        description:
            'Van contact met huurders tot inspecties en onderhoud. Mike helpt u overzicht te houden over uw panden.',
        image: '/images/dienst-beheer.webp',
        topic: 'beheer',
        action: 'Vraag over beheer',
    },
    {
        title: 'Taxatie',
        description:
            'Een onderbouwde waardebepaling voor uw pand of grond, afgestemd op het doel waarvoor u de taxatie nodig heeft.',
        image: '/images/dienst-taxatie.webp',
        topic: 'advies',
        action: 'Vraag een taxatie aan',
    },
    {
        title: 'Beleggingspanden',
        description:
            'Persoonlijke begeleiding als u een beleggingspand wilt kopen, verhuren of verkopen.',
        image: '/images/dienst-belegging.webp',
        topic: 'belegging',
        action: 'Vraag beleggingsadvies',
    },
];

export function HomeServices() {
    const [service, setService] = useState(services[0]);
    const panelId = useId();
    const inquiryUrl = home.url({ query: { onderwerp: service.topic } });

    return (
        <section
            id="diensten"
            className={styles.section}
            aria-labelledby="services-title"
        >
            <ScrollReveal
                className={`${layoutStyles.container} ${styles.layout}`}
            >
                <div>
                    <Title id="services-title" order={2}>
                        Onze dienstverlening
                    </Title>
                    <Text className={styles.intro}>
                        Van weten wat uw pand waard is tot hulp bij beheer of
                        verhuur.
                    </Text>
                    <div
                        className={styles.choices}
                        role="group"
                        aria-label="Kies een dienst"
                    >
                        {services.map((option) => (
                            <UnstyledButton
                                key={option.topic}
                                type="button"
                                className={styles.choice}
                                aria-pressed={option.topic === service.topic}
                                aria-controls={panelId}
                                onClick={() => setService(option)}
                            >
                                {option.title}
                                <ArrowUpRight size={17} aria-hidden="true" />
                            </UnstyledButton>
                        ))}
                    </div>
                </div>
                <div id={panelId} className={styles.panel} aria-live="polite">
                    <div className={styles.scene} key={service.topic}>
                        <img
                            src={service.image}
                            width={760}
                            height={502}
                            alt=""
                            loading="lazy"
                            decoding="async"
                        />
                        <div className={styles.sceneText}>
                            <Title order={3}>{service.title}</Title>
                            <Text>{service.description}</Text>
                            <Button
                                component={Link}
                                href={`${inquiryUrl}#aanvraag`}
                                preserveState
                                variant="outline"
                                rightSection={
                                    <ArrowRight size={17} aria-hidden="true" />
                                }
                            >
                                {service.action}
                            </Button>
                        </div>
                    </div>
                </div>
            </ScrollReveal>
        </section>
    );
}
