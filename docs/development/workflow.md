# Werkwijze en code-review

Wijzig één bezoekersscenario per keer. Leg vast wat de gebruiker moet kunnen doen, wat als bewijs telt en welk gedrag van de demo behouden moet blijven.

## Van vraag naar wijziging

| Moment | Vastleggen |
| --- | --- |
| Voor implementatie | Doel, gast of andere gebruiker, route, succesvol resultaat en relevante foutgevallen. |
| Bij een blijvende architectuurkeuze | Context, opties, besluit, gevolgen en aanleiding om de keuze te herzien. Zie de [ADR’s](../architecture/decisions/index.md). |
| Tijdens implementatie | Gericht verschil in code, fixtures en tests. Houd tijdelijke ontwerpen als ontwerp herkenbaar. |
| In de review | Gedrag, correcte gegevensgrenzen, gebruik op mobiel en toetsenbord en uitgevoerde controles. |
| Bij afronding | Werk de bijbehorende use case en projectstatus bij voor wijzigingen die werkelijk zijn ingevoerd. |

## Naamgeving

- Gebruik dezelfde Engelse domeintermen in modellen, queries, componenten en tests. Een publieke URL mag Nederlands zijn. Gebruik bijvoorbeeld `Listing`, `listings.index` en `/aanbod`.
- Benoem wat een klasse of methode doet. Een query voor gepubliceerde panden verdient een naam die die selectie laat zien. Gebruik een generieke map als `utils` alleen voor daadwerkelijk algemene routines.
- Houd routebeschrijvingen en props leesbaar voor ontwikkelaars die de feature voor het eerst openen. Gebruik een specifieke naam voor de externe Kolibri-identificatie en de publieke slug.

## Kleine commits

Houd het architectuurbesluit, de projectopzet en de eerste bezoekersroute als herkenbare stappen in Git. Een commit over documentatie kan een `docs:`-prefix dragen, een nieuwe bezoekersfunctie `feat:` en een wijziging in testautomatisering `ci:`. Controleer vóór commiten de diff en de staged bestanden.

## Voorbeeldreview van aanbod

Een reviewer moet kunnen vaststellen welke query beslist of een pand gepubliceerd is, welke velden naar React gaan en welke test bij een ongepubliceerd pand faalt. Voor een filterwijziging controleert de reviewer de URL na herladen, terug navigeren en het wissen van de selectie. [Publiek aanbod](../use-cases/public-listings.md)
