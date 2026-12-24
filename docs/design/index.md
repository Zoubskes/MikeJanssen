# Mantine en ontwerp

De bestaande demo is de visuele referentie voor de publieke website. Mantine levert de nieuwe interactieve bouwstenen. De publieke layout krijgt het thema wanneer de provider is aangesloten. [ADR 0002](../architecture/decisions/0002-mantine.md)

## Gedeelde waarden

| Onderdeel | Afspraak |
| --- | --- |
| Merk | Hergebruik het bestaande logo, de blauwe accentkleur en het beeldconcept. Controleer visueel tegen de demo. |
| Typografie | Kies paginakop, sectiekop en lopende tekst via het gedeelde thema. Houd de inhoudsstructuur semantisch. |
| Afstanden | Gebruik gedeelde tokens voor marges, containers en componentafstanden. Bewaar specifieke layoutregels bij het component. |
| Feedback | Gebruik kleur én tekst om fout, selectie of succes herkenbaar te maken. |
| Focus | Behoud zichtbare toetsenbordfocus. Controleer behoud of verplaatsing van focus na navigatie en bij foutmeldingen. |
| Beweging | Respecteer de voorkeur voor minder beweging en houd informatie beschikbaar zonder animatie. |

## Wanneer een component gedeeld is

De componentcatalogus helpt je kiezen tussen Mantine, gedeelde UI en een component die bij een feature hoort. Een publieke layout deelt merk, navigatie en footer. [Componentcatalogus](./components.md)

Controleer tekstcontrast, leesbare fotobijsnedes en aansluiting op de huisstijl bij het migreren van componenten. Test van 320 px tot desktop en behoud de Nederlandse aanspreekvorm ‘u’. [Schermgedrag](./patterns.md) · [Mantine-thema’s](https://mantine.dev/theming/mantine-provider/)
