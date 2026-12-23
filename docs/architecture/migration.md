# Migratie van de React-demo

We zetten bezoekersroutes één voor één over. De huidige React-demo blijft tijdens de migratie bereikbaar voor vergelijkingen. De route en data komen per overgezette pagina uit Laravel en Inertia. Veel componenten en stijlen kunnen meeverhuizen.

| Bestaande code | Aanpak in de nieuwe app |
| --- | --- |
| `app/routes/listings.tsx` | Bouw de Inertia-pagina in `website/resources/js/pages/public/listings/`. Gebruik de oude route als referentie voor gedrag en metadata. |
| `app/features/listings/components/` | Neem kaartweergave en CSS Modules over. Pas routegebonden links en filters aan de nieuwe paginacontext aan. |
| `app/features/listings/model.ts` | Gebruik categorieën, prijsweergave en sorteerregels als referentie. Verplaats selectie en paginering naar Laravel zodra de data uit de database komt. |
| `app/shared/` | Breng de publieke shell, navigatie, footer en contactacties over wanneer de bijbehorende routes beschikbaar zijn. |
| `tests/` in de hoofdmap | Gebruik de bezoekersscenario’s om de Inertia-variant te controleren. Dek de serverregels ook af met Laravel-featuretests. |

## Volgorde en controle

1. Laat een gast een getypeerde Inertia-pagina openen.
2. Toon de eerste fictieve panden uit de database via de bestaande kaart.
3. Vergelijk URL-filters, paginering, detail en 404 met de demo.
4. Zet home en het aanvraagformulier over en controleer mobiel, toetsenbord en metadata.
5. Breng na akkoord de deployment terug tot één publieke applicatie. Controleer oude links, redirects en monitoring vóór de omschakeling.

Houd verschillen zichtbaar in de beschrijving bij de wijziging. Een kleine toevoeging kan zelfstandig worden beoordeeld wanneer voor de gebruiker duidelijk is welk gedrag al werkt. [Werkwijze en code-review](../development/workflow.md)
