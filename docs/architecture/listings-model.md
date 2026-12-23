# Aanbod en datamodel

Dit is het ontwerp voor aanbod in Laravel. De eerste Inertia-pagina begint met een titelprop. Het datamodel en de query volgen in de volgende mijlpaal.

## Identiteit

| Begrip | Betekenis |
| --- | --- |
| Interne sleutel | Verwijzing binnen de eigen database, bijvoorbeeld vanuit een aanvraag. |
| Publieke slug | Unieke URL-sleutel voor het pand. Een veranderende advertentietitel hoeft de URL niet te wijzigen. |
| Externe objectidentificatie | Stabiele sleutel uit Kolibri om tijdens een herhaalde import hetzelfde pand terug te vinden. De daadwerkelijke feed moet deze eigenschap bevestigen. |

## Waarden en weergave

- Het publieke aanbod kent `wonen`, `bedrijfsmatig` en `agrarisch`. Koop of huur staat apart.
- Publicatie bepaalt zichtbaarheid. Implementeer de regel eenmaal en pas hem toe op home, de lijst en detail. Hergebruik hetzelfde gedrag wanneer de query wordt uitgebreid.
- Leg vóór de prijsmigratie de gekozen opslageenheid vast. Gebruik een exact bedrag, bijvoorbeeld eurocenten als integer. Modelleer het prijstype apart en geef prijs op aanvraag geen bedrag.
- Scheid het opslagmodel van wat React ontvangt. De publieke kaart heeft onder meer titel, plaats, slug, categorie, aanbiedingstype, prijs en optionele afbeelding nodig. De detailpagina krijgt daarnaast beschrijving en kenmerken.
- Vul afwezige kenmerken in de publieke weergave uitsluitend met een bevestigde waarde. Toon bij ontbrekend beeld de afgesproken kaartweergave en reserveer de beeldruimte.

## Querygedrag

Filter en sorteer in de database vóór paginering. Het totaal hoort bij de gefilterde selectie. Sorteer prijs binnen hetzelfde prijstype en gebruik bij gelijke waarden een vaste tie-breaker. Begin met een beperkte set fictieve panden. Voeg indexen toe op basis van de werkelijke query en de beoogde productiedatabase.

Het [bestaande OpenAPI-document](https://github.com/Zoubskes/MikeJanssen/blob/main/docs/listings-api.openapi.yml) geeft de velden en prijssemantiek van de eerdere HTTP-grens. De Inertia-paginaprops krijgen hun eigen contract volgens [ADR 0001](./decisions/0001-laravel-inertia.md).
