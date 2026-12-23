# Projectstatus

De React-demo in de hoofdmap is de referentie voor vormgeving en bezoekersgedrag. De nieuwe applicatie staat tijdens de migratie in `website/`. Het [projectplan](https://github.com/Zoubskes/MikeJanssen/blob/main/plan.md) bepaalt scope en volgorde.

| Onderdeel | Status | Eerstvolgende controle |
| --- | --- | --- |
| React Router-demo | Home, aanbod en detail aanwezig met fictieve objecten. Het aanvraagformulier werkt lokaal. | Vergelijk overgezette bezoekersroutes met de demo. |
| Laravel en Inertia | Starterkit met React, TypeScript, Laravel-authenticatie en PHPUnit. Er is een begin van `/aanbod` met een titel uit Laravel. | Controleer de publieke layout en voeg een featuretest toe voor paginanaam en titelprop. |
| Mantine | De pakketten staan in de afhankelijkheden van de featurebranch. | Sluit stijlen en provider aan en controleer een component in de publieke layout. |
| Aanbod uit de database | Ontwerp. | Bouw een migration, model, fictieve records en een publieke aanbodquery. |
| Aanvragen en Kolibri | Ontwerp. | Begin met servervalidatie en lokale opslag. Pak de import op zodra de voorwaarden voor de feed zijn bevestigd. |
| Productie van de website | Hosting, database-engine en rendering worden nog gekozen. | Rond de [releasecontroles](./operations/releases.md) af vóór livegang. |

## Eerstvolgende mijlpaal

Een gast ziet op `/aanbod` een lijst uit SQLite. Een test toont aan dat een ongepubliceerd pand ontbreekt. Daarna volgt één URL-filter en de detailroute. Zie [publiek aanbod](./use-cases/public-listings.md).

## Afspraken vóór een merge

Controleer de uitkomst van de GitHub-workflows op de actuele PR-commit. De React-demo en Laravel-app hebben elk hun eigen kwaliteitschecks. De Laravel-workflow wordt gestart bij wijzigingen aan de applicatie of haar workflow. [Testen en CI](./development/testing.md)
