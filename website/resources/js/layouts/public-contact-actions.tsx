import { Mail, Phone } from 'lucide-react';
import styles from './public-layout.module.css';

const contactEmail = 'info@mikejanssen.nl';
const contactPhone = '+31418635862';

export function PublicContactActions({ subject }: { subject?: string }) {
    const emailQuery = subject ? `?subject=${encodeURIComponent(subject)}` : '';

    return (
        <div className={styles.contactActions}>
            <a href={`mailto:${contactEmail}${emailQuery}`}>
                <Mail size={17} aria-hidden="true" /> Mail ons
            </a>
            <a href={`tel:${contactPhone}`}>
                <Phone size={17} aria-hidden="true" /> Bel ons
            </a>
        </div>
    );
}
