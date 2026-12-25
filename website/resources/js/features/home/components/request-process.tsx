import { Text, Title } from '@mantine/core';
import { useEffect, useRef, useState } from 'react';
import layoutStyles from '@/layouts/public-layout.module.css';
import styles from './request-process.module.css';

const steps = [
    {
        title: 'Vertel wat u zoekt',
        description:
            'Gaat het om een woning, bedrijfsruimte of agrarisch object? Vertel kort waarmee Mike u kan helpen.',
    },
    {
        title: 'We nemen contact op',
        description:
            'Mike bespreekt uw wensen en vertelt wat hij voor u kan betekenen.',
    },
    {
        title: 'Samen bepalen we het vervolg',
        description:
            'Afhankelijk van uw vraag maken we bijvoorbeeld een afspraak, plannen we een bezichtiging of spreken we advies af.',
    },
];

export function RequestProcess() {
    const list = useRef<HTMLOListElement>(null);
    const [reached, setReached] = useState(0);

    useEffect(() => {
        const element = list.current;
        const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

        if (
            !element ||
            motion.matches ||
            typeof IntersectionObserver === 'undefined'
        ) {
            return;
        }

        const items = Array.from(element.children);
        let visibleSteps = 0;
        let activeStep = 0;
        let timer: number | undefined;

        function advance() {
            if (timer !== undefined || activeStep >= visibleSteps) {
                return;
            }

            activeStep += 1;
            setReached(activeStep);
            timer = window.setTimeout(() => {
                timer = undefined;
                advance();
            }, 650);
        }

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        observer.unobserve(entry.target);
                        visibleSteps = Math.max(
                            visibleSteps,
                            items.indexOf(entry.target) + 1,
                        );
                    }
                }
                advance();
            },
            { threshold: 0.4 },
        );

        items.forEach((item) => observer.observe(item));

        return () => {
            observer.disconnect();
            window.clearTimeout(timer);
        };
    }, []);

    return (
        <section
            id="aanvraag-uitleg"
            className={styles.guide}
            aria-labelledby="request-process-title"
        >
            <div className={layoutStyles.container}>
                <Title
                    order={2}
                    id="request-process-title"
                    className={styles.title}
                >
                    Hoe werkt het?
                </Title>
                <ol
                    ref={list}
                    className={styles.steps}
                    role="list"
                    data-reached={reached}
                >
                    {steps.map(({ title, description }, index) => (
                        <li
                            key={title}
                            className={styles.step}
                            data-reached={index < reached || undefined}
                        >
                            <span className={styles.number} aria-hidden="true">
                                {index + 1}
                            </span>
                            <div className={styles.card}>
                                <Title order={3} size="h4">
                                    {title}
                                </Title>
                                <Text>{description}</Text>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
