import { router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import styles from './public-route-progress.module.css';

export function PublicRouteProgress() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const pending = new Set<string>();
        let closeTimer: number | undefined;

        const stopStart = router.on('start', ({ detail: { visit } }) => {
            if (visit.method === 'get' && !visit.prefetch) {
                pending.add(visit.id);
                window.clearTimeout(closeTimer);
                setVisible(true);
            }
        });

        const stopFinish = router.on('finish', ({ detail: { visit } }) => {
            if (pending.delete(visit.id) && pending.size === 0) {
                closeTimer = window.setTimeout(() => setVisible(false), 420);
            }
        });

        return () => {
            stopStart();
            stopFinish();
            window.clearTimeout(closeTimer);
        };
    }, []);

    return visible ? (
        <div className={styles.notice} role="status">
            <span className={styles.spinner} aria-hidden="true" />
            Pagina laden…
        </div>
    ) : null;
}
