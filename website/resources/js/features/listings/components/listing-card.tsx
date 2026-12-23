import { Card, Stack, Text, Title } from '@mantine/core';

type ListingCardProps = {
    title: string;
    city: string;
};

export function ListingCard({ title, city }: ListingCardProps) {
    return (
        <Card component="article" withBorder>
            <Stack gap="xs">
                <Title order={2}>{title}</Title>
                <Text c="dimmed">{city}</Text>
            </Stack>
        </Card>
    );
}
