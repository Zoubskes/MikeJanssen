# Tests, review en CI

Test gedrag op de laag die het bepaalt. Een Laravel-featuretest bewijst welke records en velden de server teruggeeft. Een browsertest bewijst wat er met de gebruiker in de browser gebeurt. Kies de kleinste controle die een relevante regressie kan aantonen.

## Welk bewijs hoort bij de wijziging?

| Wijziging | Vereist bewijs voor het gewijzigde gedrag |
| --- | --- |
| Publieke route of Inertia-props | Laravel-featuretest via de normale route. Controleer toegang, paginanaam, relevante publieke waarden en afwezigheid van gevoelige of interne velden. |
| Query, scope of sortering | Feature- of integratietest met representatieve variatie tussen records. Test bij sortering gelijke waarden wanneer de tie-breaker verschil maakt. |
| Pure regel | Unit-test voor invoer, uitkomst en een daadwerkelijk relevante randwaarde. Gebruik een featuretest als de belangrijkste regel afhangt van databasegedrag of toegang. |
| Formulier, opslag of rechten | Featuretest met geldige en ongeldige invoer, resultaat in de database en teruggegeven fout of bevestiging. Test herhaling als die een dubbele verwerking kan veroorzaken. |
| Import of achtergrondtaak | Integratietest met fictieve brondata. Controleer geslaagde verwerking, herhaling en wat er blijft staan na een fout of gedeeltelijke feed. |
| React-bediening | Controleer gedrag zoals filter wissen, veldfouten zien en toetsenbordbediening. Gebruik een browser voor de keten met navigatie, URL, terugknop, herladen of directe toegang. |
| Migratie, build of uitrol | Test de migratie op lege en representatieve oude data waar dat relevant is. Controleer de build en het doelplatform. Gebruik de beoogde database-engine voor gedrag dat per engine verschilt. |

Herhaal de belangrijkste gewijzigde bezoekersroute op mobiel wanneer layout of bediening daar kan afwijken. [Schermgedrag](../design/patterns.md)

## Laravel-tests schrijven

- Groepeer featuretests per gebruiksscenario in `website/tests/Feature/`. Gebruik `tests/Unit/` voor regels zonder database, HTTP- of frameworkafhankelijkheden. Gebruik testnamen die gedrag beschrijven, zoals `test_guest_can_open_the_listings_page`.
- Gebruik `RefreshDatabase` voor tests die op databasetoestand steunen. Maak benodigde records via factories of gerichte fixtures. Definieer alleen waarden die het scenario betekenis geven. Gebruik fictieve gegevens en maak tests onafhankelijk van volgorde, actuele tijd en live diensten.
- Controleer het resultaat via de publieke grens. Voor een leesroute gebruik je waar passend `assertInertia`. Voor een schrijfactie controleer je de redirect of fout en de resulterende databasetoestand. Een `200` op zichzelf bewijst geen selectie, toegang of succesvolle opslag.
- Houd fakes aan de externe grens. Gebruik bijvoorbeeld een fictieve HTTP-response voor een feed of een fake voor e-mail. Laat de eigen validatie en selectie in de featuretest echt uitvoeren. Gebruik aparte testgevallen voor foutgedrag en herhaling zodra de operatie die moet kunnen opvangen.
- Reproduceer regressies met een testcase die voor de fix om de juiste reden faalt. Voor een wijziging in een gedeelde zichtbaarheidsregel test je de relevante toegangspunten van dezelfde regel afzonderlijk.

De huidige publieke route gebruikt al `listings.index` en een titelprop. Dit laat het patroon zien voor een featuretest met een benoemde route.

```php
<?php

namespace Tests\Feature\Listings;

use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ListingsIndexTest extends TestCase
{
    public function test_guest_can_open_the_listings_page(): void
    {
        $this->get(route('listings.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('public/listings/index')
                ->where('title', 'Vastgoedaanbod')
            );
    }
}
```

Breid die test uit wanneer de server ook aanbodprops levert. De assertions hierboven zijn gericht op het HTTP- en Inertia-contract. Voor React-weergave en layout hoort een browsercontrole erbij. [Inertia-testdocumentatie](https://laravel.com/inertia/docs/testing)

## Browsercontroles en fixtures

- Volg een gebruikershandeling met toegankelijke namen, zoals een link of knop met een zichtbaar label. Gebruik een test-ID voor een onderdeel zonder betrouwbaar gebruikerssignaal. Toets de zichtbare uitkomst in plaats van alleen een CSS-klasse.
- Leg de URL vóór en na navigatie vast als de wijziging filterstate of herstel na herladen betreft. Controleer het onderscheid tussen een lege selectie, een fout en de nog wachtende response.
- Zet de voorbeelddataset per test klaar. Voor aanbod zijn een gepubliceerd pand in de juiste categorie, een gepubliceerd pand in een andere categorie en een ongepubliceerd pand goede onderscheidende fixtures. Voor een retrytest gebruik je dezelfde logische invoer twee keer.
- De Playwright-suite in de hoofdmap draait tegen de React-demo. Een test die daar groen is, is een referentie voor de migratie. Controleer de overeenkomstige Laravel-route gericht totdat die een eigen browsertestsuite heeft.

## Lokaal uitvoeren

Voer de Laravel-commando’s uit vanuit `website/`. Bij een schone checkout installeer je eerst de lockfiles en maak je lokale configuratie aan volgens [Lokaal ontwikkelen](./index.md).

| Commando | Wat het bewijst |
| --- | --- |
| `npm run build` | De frontend-assets bouwen en Wayfinder-types genereren. Draai dit na routewijzigingen vóór de TypeScript-check en bij een schone checkout vóór tests die de assetmanifest nodig hebben. |
| `php artisan test --filter=DashboardTest` | Een gericht deel van de Laravel-suite. Vervang de filternaam door de relevante test. |
| `php artisan test` | Laravel-feature- en unit-tests. De meegeleverde PHPUnit-configuratie gebruikt SQLite in het geheugen. |
| `composer run ci:check` | Vite Plus, TypeScript, Pint, PHPStan/Larastan en PHPUnit. |
| `npm --prefix docs run build` vanuit de hoofdmap | De documentatiebuild, navigatie en interne links. |

Voer voor een wijziging in de React-demo de relevante commando’s uit vanuit de hoofdmap. Typecheck, lint, Vitest, productiebuild en Playwright horen bij die app. [React-demo lokaal starten](https://github.com/Zoubskes/MikeJanssen/blob/main/README.md#react-demo-lokaal-starten)

## Wat GitHub automatisch controleert

| Workflow | Controle | Grens van de controle |
| --- | --- | --- |
| **Frontend** | TypeScript, ESLint, Vitest, productiebuild en Playwright van de React-demo. | De hoofdmap-ESLint-check sluit `website/` en gegenereerde VitePress-bestanden uit. |
| **Laravel** | Installatie uit lockfiles, migraties op verse SQLite, frontendbuild en `composer run ci:check` vanuit `website/`. Start bij wijzigingen in `website/` of het workflowbestand. | De check draait de bestaande Laravel-suite. Browser- en productiedatabasegedrag vragen eigen bewijs. |
| **Documentatie** | Bouwt de VitePress-site bij relevante wijzigingen. De publicatiestap draait vanaf `main`. | Een groene PR-build bewijst dat de site bouwt. Een geslaagde Pages-deployment en een bereikbare URL verifiëren publicatie. |

Formattering, statische analyse en de geconfigureerde tests werken als automatische regels. Grenzen zoals wie een publieke selectie bepaalt of welke bedrijfsregel in een transactie hoort, worden daarnaast in de review gecontroleerd en krijgen gedragstests waar dat bewijs levert.

## Code-review en merge

1. **Bepaal de vergelijking.** Gebruik bij een PR de werkelijke basisbranch en controleer de actuele head-commit. Neem bij een lokale review gewijzigde en relevante nieuwe bestanden mee.
2. **Volg minstens één gewijzigd scenario.** Begin bij de route of taak en volg validatie, rechten, database, props en de uitkomst voor de gebruiker. Gebruik bij een fout de stap waar het gedrag daadwerkelijk verandert.
3. **Onderbouw de bevinding.** Noem bestand en regel, de voorwaarde waaronder het probleem optreedt en het gevolg. Maak duidelijk welk punt een merge blokkeert. Meld een bestaande afwijking als deze wijziging die verergert.
4. **Controleer het bewijs.** Koppel de acceptatiecriteria aan passende tests. Lees een falende GitHub-stap op de actuele commit en geef aan welke controles nog lopen, overgeslagen zijn of handmatig moeten worden gedaan.
5. **Werk de afspraak bij.** Pas bij gewijzigd gedrag de use case aan. Leg een blijvende architectuurafwijking met reden en gevolgen vast in een ADR. Werk de documentatie over checks bij wanneer de workflows veranderen.

Vermeld in de PR kort wat gewijzigd is, welk gedrag is gecontroleerd en welke relevante haalbaarheids- of releasevraag nog openstaat. Bij een review met Codex volgt `$architecture-review` hetzelfde proces met een concrete bevinding per betreffende regel. [Werkwijze](./workflow.md)
