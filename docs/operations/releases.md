# Uitrol en herstel

**Status** · Productierunbook in voorbereiding. PostgreSQL is gekozen voor productie. De hosting, monitoring en uitvoerende rollen worden voor de eerste website-release vastgesteld. [Databasebesluit](../architecture/decisions/0004-postgresql-production.md)

## Vóór de uitrol

| Controle | Bewijs |
| --- | --- |
| Build en configuratie | PHP- en frontendafhankelijkheden komen uit de lockfiles. De productie-assets zijn gebouwd en de beoogde omgevingsvariabelen zijn vastgesteld. |
| Database | Controleer migrations tegen een lege en een representatieve PostgreSQL-database en draai de databasegevoelige tests. De vorige applicatieversie kan tijdens uitrol het gewijzigde schema gebruiken, of de uitrol heeft een expliciet onderhoudsvenster en herstelplan. |
| Publieke routes | Bekende URL’s en WordPress-redirects werken. Fictief aanbod komt niet in de publieke index. |
| Metadata en rendering | Controleer echte objectlinks met een direct HTTP-verzoek. Leg vast of titel, metadata en inhoud van aanbod in de eerste HTML staan en hoe Inertia SSR wordt beheerd als het aanstaat. |
| Herstel | De vorige release is identificeerbaar. Er is een geteste back-up en een herstelroute voor databasewijzigingen die niet veilig terug te draaien zijn. |

## Na de uitrol

1. Open home, aanbod en een bekend gepubliceerd pand via het publieke domein.
2. Herlaad een gefilterde aanbodlink en controleer de resultaten en metadata.
3. Controleer een onbekende slug en de terugweg naar het overzicht.
4. Controleer de status van aanvraagverwerking en, zodra actief, de laatst geslaagde Kolibri-import. Gebruik een gecontroleerde testaanvraag waar het beheerproces dit toestaat.

## Bij een fout

Vergelijk het gedrag met de vorige werkende versie. Stel vast of de oorzaak in code, configuratie of een externe afhankelijkheid zit. Rol de applicatie terug wanneer de vorige release met het huidige databaseschema kan werken. Gebruik bij onomkeerbare datawijzigingen de geteste herstelroute en controleer opnieuw met dezelfde smoke tests.

Voor een mislukte import blijft het laatste succesvolle aanbod beschikbaar. Herstel de bron of verwerking en controleer het resultaat van een herhaalde run voordat intrekkingen worden toegepast. [Kolibri-import](../use-cases/kolibri-import.md) · [Inertia SSR](https://laravel.com/inertia/docs/server-side-rendering)
