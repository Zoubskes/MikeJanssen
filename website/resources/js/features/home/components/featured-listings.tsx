import { Link } from '@inertiajs/react';
import { ActionIcon, Anchor, Group, Title } from '@mantine/core';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { ListingCard, type ListingCardData } from '@/features/listings';
import layoutStyles from '@/layouts/public-layout.module.css';
import {
    index as listingsIndex,
    show as listingsShow,
} from '@/routes/listings';
import styles from './featured-listings.module.css';

function measureRail(rail: HTMLUListElement) {
    const max = rail.scrollWidth - rail.clientWidth;

    return {
        overflow: max > 2,
        ratio: max > 2 ? Math.min(1, Math.max(0, rail.scrollLeft / max)) : 0,
    };
}

export function FeaturedListings({
    listings,
}: {
    listings: ListingCardData[];
}) {
    const rail = useRef<HTMLUListElement>(null);
    const railId = useId();
    const [position, setPosition] = useState({ overflow: false, ratio: 0 });

    useEffect(() => {
        const element = rail.current;

        if (!element) {
            return;
        }

        const observer = new ResizeObserver(() =>
            setPosition(measureRail(element)),
        );
        observer.observe(element);

        return () => observer.disconnect();
    }, [listings.length]);

    function move(direction: -1 | 1) {
        const element = rail.current;
        const first = element?.children.item(0);
        const second = element?.children.item(1);

        if (
            element &&
            first instanceof HTMLElement &&
            second instanceof HTMLElement
        ) {
            element.scrollBy({
                left: direction * (second.offsetLeft - first.offsetLeft),
            });
        }
    }

    if (listings.length === 0) {
        return null;
    }

    return (
        <section
            className={styles.section}
            aria-labelledby="featured-listings-title"
        >
            <Group className={layoutStyles.container} justify="space-between">
                <Title order={2} id="featured-listings-title">
                    Uitgelicht aanbod
                </Title>
                <Anchor
                    component={Link}
                    href={listingsIndex.url()}
                    className={styles.all}
                >
                    Bekijk volledig aanbod{' '}
                    <ArrowUpRight size={17} aria-hidden="true" />
                </Anchor>
            </Group>

            <ul
                id={railId}
                ref={rail}
                className={styles.rail}
                role="list"
                onScroll={(event) =>
                    setPosition(measureRail(event.currentTarget))
                }
            >
                {listings.map(({ slug, ...listing }) => (
                    <li key={slug}>
                        <ListingCard
                            {...listing}
                            href={listingsShow.url({ slug })}
                        />
                    </li>
                ))}
            </ul>

            {position.overflow && (
                <Group className={layoutStyles.container} gap="sm">
                    <ActionIcon
                        type="button"
                        aria-label="Vorige advertentie"
                        aria-controls={railId}
                        variant="default"
                        size={44}
                        radius="xl"
                        disabled={position.ratio < 0.005}
                        onClick={() => move(-1)}
                    >
                        <ArrowLeft size={20} aria-hidden="true" />
                    </ActionIcon>
                    <ActionIcon
                        type="button"
                        aria-label="Volgende advertentie"
                        aria-controls={railId}
                        variant="default"
                        size={44}
                        radius="xl"
                        disabled={position.ratio > 0.995}
                        onClick={() => move(1)}
                    >
                        <ArrowRight size={20} aria-hidden="true" />
                    </ActionIcon>
                    <div className={styles.track} aria-hidden="true">
                        <span
                            style={{ width: `${18 + 82 * position.ratio}%` }}
                        />
                    </div>
                </Group>
            )}
        </section>
    );
}
