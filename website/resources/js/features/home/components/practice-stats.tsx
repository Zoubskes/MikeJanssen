import { VisuallyHidden } from '@mantine/core';
import { useEffect, useRef, useState } from 'react';
import layoutStyles from '@/layouts/public-layout.module.css';
import styles from './practice-stats.module.css';

const stats = [
    { value: 29, suffix: '+', label: 'Jaar ervaring' },
    { value: 3, suffix: '', label: 'Soorten aanbod' },
    { value: 1, suffix: '', label: 'Vast aanspreekpunt' },
    { value: 3, suffix: '', label: 'Stappen naar een aanvraag' },
];

export function PracticeStats() {
    const list = useRef<HTMLDListElement>(null);
    const [progress, setProgress] = useState(1);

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

        let frame = 0;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) {
                    return;
                }

                observer.disconnect();

                if (motion.matches) {
                    return;
                }

                const start = performance.now();
                setProgress(0);

                function count(now: number) {
                    const elapsed = Math.min(
                        1,
                        Math.max(0, (now - start) / 1350),
                    );
                    const complete = elapsed === 1 || motion.matches;
                    setProgress(complete ? 1 : 1 - (1 - elapsed) ** 2);

                    if (!complete) {
                        frame = requestAnimationFrame(count);
                    }
                }

                frame = requestAnimationFrame(count);
            },
            { threshold: 0.35 },
        );

        observer.observe(element);

        return () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <section className={styles.band} aria-label="Mike Janssen in cijfers">
            <dl
                ref={list}
                className={`${layoutStyles.container} ${styles.stats}`}
            >
                {stats.map(({ value, suffix, label }) => (
                    <div className={styles.metric} key={label}>
                        <dt>{label}</dt>
                        <dd>
                            <span aria-hidden="true">
                                {Math.floor(value * progress)}
                                {suffix}
                            </span>
                            <VisuallyHidden component="span">
                                {value}
                                {suffix}
                            </VisuallyHidden>
                        </dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
