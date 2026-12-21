# Testen en CI

Test het gebruikersgedrag zo dicht mogelijk bij de plek die het bepaalt. Een PHP-featuretest bewijst welke records en velden de server teruggeeft. Een browsertest bewijst dat de bezoeker de juiste route, toestand en actie ziet.

## Controles per laag

| Laag | Bewijs |
| --- | --- |
| Laravel-feature | Een gast krijgt de juiste Inertia-pagina en props. Ongepubliceerde panden ontbreken en een onbekende slug geeft 404. Geldige en ongeldige aanvragen geven de afgesproken respons. |
| PHP-unit | Pure domeinregels op zichzelf zodra er logica is die buiten een verzoek zinvol uit te oefenen is. |
| React-component | Zichtbaar gedrag zoals een leeg resultaat wissen, foutmeldingen en toetsenbordbediening. |
| Browser | Direct openen, filter in URL, herladen, terugknop, detail en aanvraag. Herhaal de belangrijkste route op mobiel. |
| Productiegegevens en deploy | Verifieer databasegevoelige tests tegen de gekozen productie-engine. Controleer na uitrol publiek gedrag en data-actualiteit. |

Gebruik fictieve fixtures met betekenisvolle verschillen. Voor aanbod zijn minimaal een gepubliceerde woning, een gepubliceerd agrarisch pand en een ongepubliceerd pand nuttig. Voeg gelijke prijzen of publicatiedata toe als een test de stabiele volgorde moet bewijzen.

## Uitvoeren

Vanuit `website/`:

```powershell
php artisan test
```

PHPUnit gebruikt volgens de meegeleverde configuratie een SQLite-testdatabase in het geheugen. Voor de bredere check inclusief PHP-stijl, PHP-analyse, TypeScript en de Vite Plus-check:

```powershell
composer ci:check
```

Vanuit de hoofdmap draait de demo onder meer `npm run typecheck`, `npm run lint`, `npm test`, `npm run build` en `npm run test:e2e`. De browsertest bedient de productiebuild van de demo.

## Stand van CI

- De hoofdmap heeft een React-demo-workflow. De ESLint-opdracht `eslint .` scant ook `website/` zolang die map buiten de demo-lintscope moet worden gebracht. Tijdens de eerdere review slaagde de demo-lint met `website/` uitgesloten.
- De gegenereerde Laravel-workflow staat onder `website/.github/workflows/`. GitHub zoekt in de hoofdmap onder `.github/workflows/`. Verplaats en configureer de Laravel-check als aparte workflow zodra de projectopzet wordt afgerond. Voer de Laravel-commando’s uit vanuit `website/`. [GitHub Actions-workflows](https://docs.github.com/en/actions/concepts/workflows-and-actions/workflows)
- De documentatiesite gebruikt een aparte build met eigen lockbestand. Een pull request kan de documenten bouwen. De publicatiestap gebruikt de hoofdbranch. [Documentatie beheren](./documentation.md)
