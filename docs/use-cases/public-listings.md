# Publiek aanbod bekijken

**Status** · Startpagina in Laravel aanwezig als eerste uitwerking. Gegevens en filters zijn ontwerp. De React-demo is de referentie voor gedrag.

Een gast wil passend vastgoed vinden. Via `/aanbod` kan die het hele aanbod bekijken, gerichte filters toepassen of via een kaart naar een pand gaan.

## URL en resultaat

| Parameter | Verwacht gedrag |
| --- | --- |
| `categorie` | `wonen`, `bedrijfsmatig` of `agrarisch`. Ontbrekend of onbekend geeft alle categorieën. |
| `plaats` | Plaatsnaam uit het publieke aanbod. Een geldige plaats zonder resultaat levert een lege selectie op. |
| `aanbod` | `koop` of `huur`. Een onbekende waarde valt terug op beide. |
| `sortering` | `newest`, `oldest`, `price_asc` of `price_desc`. Standaard `newest`. |
| `pagina` | Een positieve, begrensde paginawaarde. Standaard pagina 1. Een nieuwe filterselectie begint op pagina 1. |

De browser kan de huidige selectie delen, herladen en terughalen via de terugknop. Laat plaatskeuzes uit het volledige publieke aanbod komen, zodat een lege selectie het wissen van filters niet blokkeert.

## Toetsbare scenario’s

| Situatie | Verwachting |
| --- | --- |
| Gast opent de route | Inertia retourneert de juiste pagina. De kop en browsertitel bevatten `Vastgoedaanbod`. |
| Databron heeft gepubliceerde en ongepubliceerde panden | De paginaprops bevatten uitsluitend de gepubliceerde panden. |
| Bezoeker opent `?categorie=agrarisch` | De URL en de geretourneerde actieve categorie komen overeen. Kaarten behoren tot de gekozen categorie. |
| Combinatie levert nul resultaten | De pagina toont de selectie en een zichtbare actie om filters te wissen. |
| Records hebben dezelfde prijs of publicatiedatum | De volgorde is stabiel tussen verzoeken en pagina’s. |
| Een serverprobleem verhindert laden | De bezoeker krijgt een begrijpelijke foutmelding en een route om opnieuw te proberen. |

## Eerste op te leveren wijziging

1. Verifieer de bestaande pagina door haar direct te openen en te herladen.
2. Voeg gepubliceerde en ongepubliceerde fictieve records toe.
3. Laad de publieke records in een Laravel-controller en geef de eerste compacte kaartprops door.
4. Migreer de React-kaart. Voeg categorie toe zodra selectie en zichtbaarheid zijn getest.

[Aanbod en datamodel](../architecture/listings-model.md) · [Testen en CI](../development/testing.md)
