# ADR 0002 · Mantine voor publieke UI

**Status** · Geaccepteerd

## Aanleiding

De site heeft filters, velden en feedback nodig die consistent reageren en via toetsenbord te bedienen zijn. De bestaande React-demo levert de gewenste vormgeving. Nieuwe interactieve bouwstenen kunnen die stijl gebruiken via een gedeeld thema.

## Besluit

Gebruik `@mantine/core` en `@mantine/hooks` voor de publieke React-UI. Configureer een thema en provider aan de publieke layoutgrens. Houd bestaande presentatiewaarden en CSS Modules bruikbaar bij het overzetten van kaarten en paginaonderdelen.

## Gevolgen

- Filters, invoervelden en knoppen krijgen een gedeelde visuele basis. Lokale componentstijlen zijn voor hun eigen layout en presentatie.
- Laravel valideert aanvragen en Inertia `useForm` verstuurt ze. Mantine toont de invoervelden, foutmeldingen en laadfeedback.
- Controleer tijdens integratie CSS-volgorde, kleurthema en toetsenbordgedrag. De gegenereerde beheerschermen kunnen tijdens de migratie hun bestaande componenten gebruiken. [Mantine met Vite](https://mantine.dev/guides/vite/)
