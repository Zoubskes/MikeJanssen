import { MantineProvider } from '@mantine/core';
import type { PropsWithChildren } from 'react';
import '@mantine/core/styles.layer.css';

export default function PublicLayout({ children }: PropsWithChildren) {
    return <MantineProvider>{children}</MantineProvider>;
}
