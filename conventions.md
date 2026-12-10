# Ontwikkelconventies

Deze afspraken gelden voor ontwikkelaars en AI-assistenten in deze repository.

## Architectuur en componenten

- Houd routebestanden in `app/routes` dun. Gebruik ze voor metadata, loaders, routeparameters en de compositie van paginaonderdelen. Plaats de markup, lokale stijlen en interactie van die onderdelen bij de feature.
- Plaats React-componenten in `app/features/<feature>/components/`. Zet bijbehorende CSS Modules en componenttests in diezelfde map. Importeer componenten via hun eigen bestand.
- Houd domeinlogica en types op featureniveau en plaats data-adapters met hun tests in `data/`. Gebruik `app/shared` voor layout, generieke UI en globale stijlen. Gedeelde onderdelen kennen geen specifieke features of routes. Een feature gebruikt de publieke componenten en types van een andere feature.
- Geef componenten een duidelijke verantwoordelijkheid en getypeerde props. Houd state dicht bij de UI die deze beheert en leid waarden af uit bestaande state. Extraheer gedeelde code wanneer meerdere onderdelen hetzelfde gedrag nodig hebben.
- Gebruik strikte TypeScript-types en behandel optionele waarden expliciet. Valideer API-responsen aan de datagrens en geef het abort-signaal van de loader door.

## Stijlen en interactie

- Gebruik CSS Modules voor lokale stijlen. Gebruik `app/shared/styles/global.css` voor globale tokens en gedeelde basisstijlen.
- Gebruik twee spaties per inspringniveau, één declaratie per regel, een afsluitende puntkomma en een lege regel tussen regels. Zet gegroepeerde selectors op aparte regels. Behoud de cascade en volgorde bij een opmaakwijziging.
- Hergebruik bestaande kleuren, knoppen, containers en focusstijlen. Controleer interactieve wijzigingen op smalle schermen en met toetsenbordbediening. Respecteer `prefers-reduced-motion`.
- Gebruik duidelijke Nederlandse bezoekerstekst met de aanspreekvorm ‘u’. Gebruik woorden als ‘pand’ en ‘aanbod’. Neem feitelijke claims over werkgebied en ervaring pas op nadat ze zijn bevestigd.

## Aanbod en backend

- Gebruik de URL als bron voor categorie, plaats, koop of huur, sortering en pagina. Behoud deelbare links, herladen, teruggaan en lege resultaten bij wijzigingen.
- Gebruik `ListingsSource` voor demo- en HTTP-data. Wijzig bij een contractwijziging ook de adaptertests en [het OpenAPI-contract](docs/listings-api.openapi.yml).
- Houd Kolibri-toegang, geheimen en toekomstige verwerking van aanvragen in ASP.NET Core. Behandel `VITE_*` als publieke configuratie.
- Gebruik tijdens de demo fictief aanbod. Houd de demo-aanvragen lokaal. Haal de referentie van een pand uit de geladen advertentie.

## Wijzigingen controleren

- Beperk wijzigingen tot de opdracht en behoud werk dat al in de werkmap staat. Maak architectuurkeuzes en aannames zichtbaar in de oplevering.
- Gebruik Vitest voor domeinlogica en adapters, React Testing Library voor componentgedrag en Playwright voor bezoekersroutes op desktop en mobiel.
- Reproduceer regressies via de normale bezoekersroute en voeg waar nodig een gerichte test toe. Controleer typecheck, lint, tests en productiebuild zoals beschreven in [README.md](README.md).
- Werk documentatie bij als routes, configuratie, API-contract of ontwikkelworkflow wijzigen. Vermeld welke controles zijn uitgevoerd.
