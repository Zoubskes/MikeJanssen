import { Mail, Phone } from 'lucide-react';
import { callLink, contactEmail } from './public-contact-settings';
import styles from './public-layout.module.css';

export function PublicContactActions({ subject }: { subject?: string }) {
    const emailQuery = subject ? `?subject=${encodeURIComponent(subject)}` : '';

    return (
        <div className={styles.contactActions}>
            <a href={`mailto:${contactEmail}${emailQuery}`}>
                <Mail size={17} aria-hidden="true" /> Mail ons
            </a>
            <a href={callLink}>
                <Phone size={17} aria-hidden="true" /> Bel ons
            </a>
        </div>
    );
}
