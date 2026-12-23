# Laravel en gegevensverwerking

Deze standaard geldt voor de serverkant van `website/`. Kies de kleinste opzet waarin zichtbaar blijft wie invoer accepteert, wie de regel bepaalt en wanneer een wijziging definitief is. Namen in voorbeelden beschrijven een plaatsingskeuze en kunnen vooruitlopen op de implementatie.

## Plaats van code

| Onderdeel | Verantwoordelijkheid | Voorbeeld |
| --- | --- | --- |
| `routes/web.php` | HTTP-methode, publieke URL, interne routenaam en middleware. Een statische pagina kan direct via `Route::inertia`. | `GET /aanbod` met routenaam `listings.index`. |
| `app/Http/Controllers/` | Handelt het HTTP-verzoek af en geeft een Inertia-response of redirect terug. | De indexactie accepteert de filterselectie, vraagt resultaat op en levert paginaprops. |
| `app/Http/Requests/` | Invoer normaliseren en valideren voor een HTTP-use-case. Autorisatie mag hier aan een policy worden gedelegeerd. | `StoreInquiryRequest` valideert contactvelden en de vorm van een optionele pandreferentie. |
| `app/Models/` | Eloquent-velden, casts, relaties en herbruikbare scopes op hetzelfde model. | `Listing` heeft een scope voor publieke zichtbaarheid. |
| `app/Listings/` | Aanbodregels en benoemde queries die een zelfstandig leespad vormen. | Een query die filters, volgorde en paginering voor het publieke overzicht samenbrengt. |
| `app/Inquiries/` | Schrijfoperaties voor aanvragen zodra die meer dan één stap of aanroeper hebben. | Een actie die de koppeling controleert en de aanvraag bewaart. |
| `app/Integrations/Kolibri/` | Externe berichten ophalen, controleren en vertalen naar ons datamodel. | Een feedvertaler die publicatiestatussen mapt. |

Een controller mag een eenvoudige Eloquent-query rechtstreeks uitvoeren. Zet een regel in een scope als meerdere routes hetzelfde gedeelte van het model selecteren. Haal een query of actie uit de controller wanneer die een zelfstandige taak krijgt of hergebruik nodig heeft. Houd HTTP- en Inertia-responses aan de rand. Een herbruikbare query of actie werkt met gewone invoer en resultaten.

## Validatie, autorisatie en fouten

1. **Vorm.** Valideer vóór verwerking welke velden aanwezig mogen zijn en welke typen, limieten en keuzelijsten van toepassing zijn. Geef alleen de gevalideerde waarden aan de volgende stap.
2. **Toegang.** Gebruik middleware voor toegang tot een groep routes en een policy voor rechten op een specifiek object. Controleer toegang server-side, ook als het scherm de actie voor die bezoeker verbergt.
3. **Geldige toestand.** Controleer domeinvoorwaarden bij de operatie die de toestand leest of wijzigt. Bij een aanvraag voor een pand blijft een syntactisch geldige slug een verwijzing die Laravel opnieuw moet controleren op publieke zichtbaarheid.

Hanteer het foutgedrag per gebruiksscenario.

| Geval | Afspraak |
| --- | --- |
| Publieke URL bevat een onbekende filterwaarde | Normaliseer volgens de use case. Bij een onbekende aanbodcategorie toont de pagina bijvoorbeeld de standaardselectie. Geef de actieve selectie terug als prop. |
| Gebruiker kan een ongeldige formulierwaarde corrigeren | Stuur de veldfout terug via de Inertia-formulierflow. Bewaar corrigeerbare invoer en maak de fout vindbaar bij het veld. |
| Gebruiker mist rechten op een beveiligde actie | Laat middleware of policy afwijzen. Toon een passende herstelroute in de UI. |
| Een publiek pand ontbreekt of is ongepubliceerd | Geef 404 via de publieke detailroute. De bezoeker kan terug naar het aanbod. |
| Database of integratie faalt onverwacht | Laat fouten op de passende Laravel-grens afhandelen. Toon een algemene bezoekersmelding met herstelactie waar mogelijk. Houd technische details in de logs. |

Log alleen wat nodig is om een fout te onderzoeken. Voor een import zijn run-ID, duur, aantallen en uitkomst bruikbaar. Log geen inhoud van aanvragen, externe credentials of volledige feedpayloads.

## Lezen met Eloquent

- Pas publieke zichtbaarheid toe in de bestaande query vóór filters, sortering en paginering. Home, overzicht en objectdetail gebruiken dezelfde zichtbaarheidsregel. Een beheerquery mag ruimer zijn wanneer zijn toegang is afgedekt.
- Map URL-waarden voor sortering naar bekende kolommen of queryvarianten. Beperk paginagrootte, bepaal de volgorde voor gelijke waarden en laat de database filteren vóór het pagineren. Test ook de grens tussen twee pagina’s wanneer die van de volgorde afhangt.
- Selecteer de velden en relaties die nodig zijn. Controleer bij een gewijzigde lijst dat het aantal queries niet ongemerkt met het aantal getoonde records groeit.
- Geef expliciet samengestelde props door. Een wijziging aan een model of relation mag niet automatisch een nieuw intern veld op de website tonen. Voor een dun leespad volstaat een expliciete mapping. Geef een projectie een eigen naam zodra meerdere aanroepen dezelfde mapping nodig hebben.
- Meet voordat je een query optimaliseert. Beoordeel een index met de verwachte productiedatabase, de beoogde filters en representatief volume. Een snelle SQLite-test bewijst gedrag onder de testcondities.

**Voorbeeld.** De aanbodkaart toont titel, prijs en optioneel een afbeelding. De detailpagina krijgt daarnaast beschrijving en kenmerken. Beide gebruiken dezelfde publieke selectie. De Kolibri-identificatie blijft buiten deze props. [Aanbod en datamodel](../architecture/listings-model.md)

## Schrijven, transacties en retries

| Situatie | Afspraak |
| --- | --- |
| Eén zelfstandige insert of update | Laat de database het atomaire statement uitvoeren. Controleer de toegangs- en domeinregels van de operatie. |
| Meerdere writes moeten gezamenlijk slagen | Gebruik één korte `DB::transaction()` rond de gezamenlijke wijziging. Laat een mislukte noodzakelijke stap de operatie afbreken. |
| Geldigheid kan door een gelijktijdige wijziging veranderen | Controleer de invariant aan de schrijfgrens. Gebruik een passende unieke constraint, conditionele update of lock als die nodig is om races op te vangen. |
| E-mail, queuejob of externe call volgt op opslag | Start het werk dat de opgeslagen gegevens nodig heeft pas na commit. Houd netwerkwerk buiten de transactie en behandel leveringsfouten volgens de use case. |
| Een aanroep kan opnieuw binnenkomen | Leg vast hoe dezelfde logische operatie herkenbaar is, wat opnieuw kan draaien en welk resultaat een herhaling krijgt. |

**Voorbeeld.** De bevestiging van een aanvraag betekent dat de aanvraag is opgeslagen. Een latere e-mailfout heeft een eigen herstelpad. Als dezelfde verzending herhaald wordt, moet de server het afgesproken resultaat kunnen geven zonder een tweede aanvraag aan te maken. [Aanvraag versturen](../use-cases/inquiries.md) · [Laravel-transacties](https://laravel.com/docs/13.x/database#database-transactions)

## Integraties, configuratie en migraties

- Vertaal externe gegevens bij de integratiegrens. Geef eigen typen en statuswaarden door aan de rest van de app. Controleer de feed vóór publicatie en onderscheid een ontbrekende optionele waarde van een onvolledige feed.
- Houd bij import de externe sleutel, publieke slug en interne databasesleutel apart. Test herhaling en onderbroken verwerking. Leg vast wanneer afwezigheid uit een bronpublicatie grond geeft voor intrekking. [Kolibri-import](../use-cases/kolibri-import.md)
- Lees omgevingsvariabelen via Laravel-configuratie. Documenteer nieuwe verplichte variabelen met veilige voorbeeldwaarden. Houd productiewaarden buiten Git en browserprops.
- Behandel uitgevoerde migrations als geschiedenis. Gebruik een volgende migration om een gedeelde database verder te wijzigen. Test een lege database en een upgrade met representatieve bestaande records.
- Leg bij relationele tabellen de relevante foreign keys en unieke voorwaarden vast in het schema. Benoem nulwaarden bewust. Controleer grootte, lockduur, compatibiliteit met de vorige release en herstelpad voordat je een destructieve of zware schemawijziging uitrolt. [Uitrol en herstel](../operations/releases.md)

Zie [React en Inertia](./react-inertia-standards.md) voor het clientcontract en [Tests, review en CI](./testing.md) voor bewijs per type wijziging.
