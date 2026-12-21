# Aanbod importeren uit Kolibri

**Status** · Ontwerp. Activeer de import pas nadat de feedsemantiek en toegang zijn bevestigd.

## Voorwaarden

Verifieer de stabiele externe objectidentificatie, het verschil tussen een volledige en gedeeltelijke publicatie, de verwerking van media en de beschikbaarheid van openbare Funda-links. Leg ook vast welke statussen namens Mike publiek mogen worden. [Kolibri SiteLink](https://development.kolibri24.com/sitelink/)

## Verloop van een run

1. Haal de feed server-side op en valideer structuur, volledigheid en externe sleutels.
2. Vertaal bekende waarden naar het eigen model. Scheid een ongeldige invoer van een ontbrekende optionele waarde.
3. Verwerk records aan de hand van de externe sleutel. Bescherm de overgang naar het nieuwe aanbod tegen een gelijktijdige import en tegen gedeeltelijke writes. Doe externe netwerkverzoeken vóór een eventuele databasetransactie.
4. Publiceer na een geslaagde verwerking. Trek afwezige records uitsluitend in wanneer de bron daarvoor voldoende bewijs levert.
5. Registreer runstatus, duur, aantallen verwerkt en afgewezen en het tijdstip van de laatste geslaagde publicatie.

## Foutgevallen

| Geval | Verwacht resultaat |
| --- | --- |
| Dezelfde feed wordt opnieuw verwerkt | Geen dubbele panden. Publieke slugs blijven bruikbaar. |
| Feed is onbereikbaar of onvolledig | De bezoeker ziet het laatst succesvol gepubliceerde aanbod. |
| Twee imports starten tegelijk | Er kan maar één resultaat tegelijk worden gepubliceerd. |
| Een object ontbreekt in een gedeeltelijke feed | Het object wordt niet op grond daarvan ingetrokken. |
| Een media-URL ontbreekt | De kaart gebruikt de afgesproken weergave voor ontbrekend beeld. |

Bewaar een veilige testfeed met fictieve objecten. Leg de gekozen publicatiestrategie en herstelprocedure vast voordat de job draait op echte data. [ADR 0003](../architecture/decisions/0003-kolibri-publication.md) · [Uitrol en herstel](../operations/releases.md)
