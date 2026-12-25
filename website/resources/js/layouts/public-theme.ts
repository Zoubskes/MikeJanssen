import {
    Button,
    createTheme,
    defaultVariantColorsResolver,
} from '@mantine/core';
import styles from './public-layout.module.css';

const fontFamily = 'system-ui, -apple-system, "Segoe UI", sans-serif';

export const publicTheme = createTheme({
    fontFamily,
    headings: {
        fontFamily,
        sizes: {
            h1: {
                fontSize: 'clamp(2.15rem, 6vw, 4.55rem)',
                lineHeight: '1.12',
            },
            h2: {
                fontSize: 'clamp(1.55rem, 3.4vw, 2.45rem)',
                lineHeight: '1.12',
            },
            h3: {
                fontSize: 'clamp(1.05rem, 2vw, 1.35rem)',
                lineHeight: '1.12',
            },
        },
    },
    components: {
        Button: Button.extend({
            defaultProps: { variant: 'filled' },
            classNames: { root: styles.button },
        }),
    },
    variantColorResolver: (input) => {
        const colors = defaultVariantColorsResolver(input);

        if (
            input.color === input.theme.primaryColor &&
            input.variant === 'filled'
        ) {
            return {
                ...colors,
                background: 'var(--site-color-blue)',
                hover: 'var(--site-color-blue-dark)',
                color: 'white',
            };
        }

        if (
            input.color === input.theme.primaryColor &&
            input.variant === 'outline'
        ) {
            return {
                ...colors,
                background: 'white',
                hover: 'var(--site-color-ice)',
                border: '1px solid var(--site-color-blue)',
                color: 'var(--site-color-blue-dark)',
            };
        }

        return colors;
    },
});
