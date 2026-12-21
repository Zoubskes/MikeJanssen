# Inertia en paginacontracten

Laravel koppelt een publieke URL aan een React-pagina. Inertia brengt de naam van die pagina en de props naar de browser. React gebruikt de props om de pagina samen te stellen. [Inertia-routing](https://inertiajs.com/docs/v3/the-basics/routing)

## De eerste route

| Begrip | Waarde in de eerste uitwerking |
| --- | --- |
| Verzoek | `GET /aanbod` |
| Laravel-routenaam | `listings.index` |
| Inertia-pagina | `public/listings/index` |
| Bestandslocatie | `website/resources/js/pages/public/listings/index.tsx` |
| Paginaprop | `title` met waarde `Vastgoedaanbod` |
| Toegang | Gast. De route staat buiten de authenticatiegroep. |

De paginanaam loopt vanaf `resources/js/pages/` tot aan het bestand zonder extensie. De layoutkeuze gebeurt in `website/resources/js/app.tsx`. De publiek bedoelde pagina’s gebruiken het voorvoegsel `public/` zodat ze hun eigen layout kunnen krijgen.

## Props per pagina

- Selecteer in PHP alleen de velden die de bezoeker nodig heeft. Neem voor de kaart een compacte projectie en voeg detailinformatie toe op de detailpagina.
- Typeer de verwachte props in TypeScript. Een contracttest bewijst dat Laravel die velden daadwerkelijk levert en interne identifiers weglaat.
- Laat de server de actieve filters en het resultaat bepalen. De URL is deelbaar. Een lokaal geopend filterpaneel blijft UI-state.
- Gebruik voor interne navigatie Inertia-links. Gebruik een gewone link naar een externe bestemming of telefoonnummer.

## Schrijfverzoeken

Een POST-route valideert in Laravel. Inertia brengt validatiefouten terug naar het formulier en kan na succes een redirect volgen. Geef feedback bij het veld en behoud invoer die de bezoeker kan corrigeren. [Aanvraag versturen](../use-cases/inquiries.md) · [Inertia-formulieren](https://laravel.com/inertia/docs/forms)

## Direct openen en renderen

Test direct openen, herladen, interne navigatie en de terugknop. Voor een publieke detailpagina telt ook de eerste HTML-response. Leg vóór productie vast hoe je echte pandgegevens en metadata in die response verifieert en of de hosting Inertia SSR ondersteunt. [Uitrol en herstel](../operations/releases.md)
