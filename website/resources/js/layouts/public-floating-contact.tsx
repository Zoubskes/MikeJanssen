import { UnstyledButton } from '@mantine/core';
import { Phone } from 'lucide-react';
import { useId, useRef, useState } from 'react';
import { callLink, getWhatsAppLink } from './public-contact-settings';
import styles from './public-floating-contact.module.css';

const whatsAppLink = getWhatsAppLink(
    import.meta.env.VITE_WHATSAPP_BUSINESS_NUMBER,
);

function WhatsAppIcon() {
    return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.04 2a9.85 9.85 0 0 0-8.55 14.75L2 22l5.41-1.42A9.87 9.87 0 1 0 12.04 2Zm0 18.06c-1.47 0-2.9-.39-4.16-1.13l-.3-.18-3.21.84.86-3.13-.19-.31a8.21 8.21 0 1 1 7 3.91Zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8-.22-.09-.38-.13-.55.12-.16.25-.64.8-.78.97-.14.16-.29.18-.53.06-.25-.13-1.04-.38-1.99-1.23a7.46 7.46 0 0 1-1.38-1.72c-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41s.04-.31-.02-.43c-.06-.12-.55-1.34-.76-1.84-.2-.48-.4-.41-.55-.42l-.47-.01c-.16 0-.43.06-.66.31-.23.24-.87.84-.87 2.06s.89 2.4 1.01 2.56c.13.16 1.74 2.65 4.21 3.72.59.25 1.05.4 1.41.51.59.19 1.13.16 1.55.1.47-.07 1.46-.6 1.66-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.47-.28Z" />
        </svg>
    );
}

export function PublicFloatingContact() {
    const [noticeOpen, setNoticeOpen] = useState(false);
    const trigger = useRef<HTMLButtonElement>(null);
    const noticeId = useId();
    const whatsAppClass = `${styles.icon} ${styles.whatsapp}`;

    function closeNotice() {
        setNoticeOpen(false);
        trigger.current?.focus();
    }

    return (
        <aside
            className={styles.dock}
            aria-label="Direct contact"
            onKeyDown={(event) => {
                if (event.key === 'Escape' && noticeOpen) {
                    closeNotice();
                }
            }}
        >
            {whatsAppLink ? (
                <a
                    className={whatsAppClass}
                    href={whatsAppLink}
                    aria-label="Open WhatsApp"
                >
                    <WhatsAppIcon />
                </a>
            ) : (
                <>
                    <UnstyledButton
                        ref={trigger}
                        className={whatsAppClass}
                        type="button"
                        aria-label="WhatsApp"
                        aria-expanded={noticeOpen}
                        aria-controls={noticeId}
                        onClick={() => setNoticeOpen(!noticeOpen)}
                    >
                        <WhatsAppIcon />
                    </UnstyledButton>
                    <div
                        className={styles.notice}
                        id={noticeId}
                        hidden={!noticeOpen}
                    >
                        <strong>WhatsApp volgt</strong>
                        <p>U kunt ons intussen telefonisch bereiken.</p>
                        <div className={styles.noticeActions}>
                            <a href={callLink}>Bel ons</a>
                            <UnstyledButton type="button" onClick={closeNotice}>
                                Sluiten
                            </UnstyledButton>
                        </div>
                    </div>
                </>
            )}
            <a
                className={`${styles.icon} ${styles.phone}`}
                href={callLink}
                aria-label="Bel Mike Janssen"
            >
                <Phone aria-hidden="true" />
            </a>
        </aside>
    );
}
