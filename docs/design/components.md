# Componentcatalogus

Gebruik deze catalogus om te bepalen welke bouwsteen bij een scherm hoort. De [React- en Inertia-standaard](../development/react-inertia-standards.md#gedeelde-componenten-en-imports) beschrijft de mappen, imports en eigenaarschap.

| Patroon | Bouwsteen | Toepassing |
| --- | --- | --- |
| Knop, invoerveld of kaartoppervlak | Mantine `Button`, `TextInput`, `Card` of `Paper` | Gebruik rechtstreeks met de defaults van het publieke thema. |
| Lege lijst met uitleg of actie | Kandidaat voor een gedeelde `EmptyState` | Bundel het patroon zodra meerdere features het nodig hebben. De aanroepende feature geeft de kop, korte uitleg en eventuele actie door. |
| Status bij een object | Kandidaat voor een gedeelde `StatusBadge` | Deel de weergave als meerdere features dezelfde statustonen gebruiken. De feature vertaalt haar status naar een label en een semantische toon. |
| Vastgoedkaart | `ListingCard` bij `features/listings/` | Bouw de kaart bij aanbod. Home kan dezelfde kaart via de publieke export van de feature gebruiken. |

Voeg een gedeelde bouwsteen aan de catalogus toe zodra die beschikbaar is. Vermeld het importpad, het beoogde gebruik, de ondersteunde varianten en relevante toegankelijkheidseisen. Houd de namen en voorbeelden in lijn met de code.
