# Systeem en onderdelen

De doelarchitectuur is één Laravel-webapplicatie met React, TypeScript en Inertia. Aanbod, aanvragen en de Kolibri-integratie hebben elk een eigen verantwoordelijkheid. Laravel coördineert HTTP, data en gebruiksscenario’s. React geeft vorm aan de publieke pagina’s. [Architectuurbesluiten](./decisions/index.md)

## Systeemcontext

| Onderdeel | Verantwoordelijkheid |
| --- | --- |
| Bezoeker | Bekijkt en filtert publiek aanbod, opent een pand en kan contact opnemen. |
| Laravel | Levert de publieke routes, selecteert gegevens, valideert invoer en verwerkt aanvragen. |
| Inertia en React | Tonen de gekozen pagina en props. Inertia verzorgt de interne navigatie en geeft het antwoord op een formulier door aan React. |
| Database | Bewaart het eigen aanbod en later de aanvragen. We gebruiken [SQLite lokaal en PostgreSQL in productie](./decisions/0004-postgresql-production.md). |
| Kolibri SiteLink | Levert aanbod aan de import. De Laravel-app leest voor bezoekers uit de eigen database. |
| Funda | Een externe bestemming. Een pand kan ernaar linken zodra de juiste openbare URL beschikbaar is. |

## Verantwoordelijkheden in de code

| Locatie in `website/` | Verantwoordelijkheid |
| --- | --- |
| `routes/web.php` | Publieke URL, HTTP-methode, routenaam en middleware. |
| `app/Http/Controllers/` | Verbindt de webroute met een query of schrijfoperatie en geeft een Inertia-response of redirect terug. |
| `app/Models/` | Eloquent-modellen, relaties en herbruikbare modelscopes. |
| `app/Listings/` | Aanbodqueries en regels die meerdere aanbodroutes gebruiken of een controller te groot maken. |
| `app/Inquiries/` | Verwerking van aanvragen en samenhangende schrijfacties zodra die nodig zijn. |
| `app/Integrations/Kolibri/` | Feed ophalen, vertalen en importeren. |
| `resources/js/pages/` | Inertia-pagina’s, metadata en compositie van features. |
| `resources/js/features/` | Presentatie en interactie per feature. |
| `tests/Feature/` | Bewijs voor publiek gedrag en gegevensgrenzen. |

De tabel beschrijft de doelstructuur. Voeg domeinmappen toe bij de bijbehorende use case. De starterkit en huidige route staan beschreven in [projectstatus](../status.md).

## Voorbeeld van een verzoek

```text
GET /aanbod?categorie=agrarisch
  → Laravel-route listings.index
  → normaliseer de URL-selectie
  → laad publieke panden uit de database
  → geef geselecteerde velden als Inertia-paginaprops door
  → React toont filters en kaarten
```

De publieke zichtbaarheidsregel hoort bij aanbod. Het overzicht, detail en de selectie op home gebruiken die regel. Kolibri levert brongegevens aan de import. De import is verantwoordelijk voor het vertalen van die gegevens naar het eigen model. [Aanbod en datamodel](./listings-model.md) · [Kolibri-import](../use-cases/kolibri-import.md)
