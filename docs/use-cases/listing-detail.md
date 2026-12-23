# Objectdetail bekijken

**Status** · Ontwerp voor Laravel. De React-demo heeft een detailroute die als referentie dient.

Een bezoeker opent `/aanbod/{slug}` via een kaart of een gedeelde link. Die ziet de beschikbare foto’s, prijs, kenmerken en contactacties voor het pand. Een aanvraag kan via dezelfde pagina een pandcontext meenemen.

## Gegevens en zichtbaarheid

- Zoek op de publieke, unieke slug binnen dezelfde zichtbaarheidsregel als het overzicht.
- Geef HTTP 404 terug voor een onbekend of ongepubliceerd pand. Bied in de publieke foutpagina een link terug naar het aanbod.
- Geef afzonderlijke detailprops met beschrijving en kenmerken. Houd interne opslagvelden, importmetadata en beschikbare maar niet vrijgegeven beelden buiten de props.
- Geef de pagina een titel met het pand en de plaats. Controleer de route ook bij rechtstreeks openen met de productie-assets.

## Acceptatie

| Controle | Verwacht resultaat |
| --- | --- |
| Klik op een aanbodkaart | Het juiste detail wordt geopend. De terugknop brengt de bezoeker naar de oorspronkelijke lijstselectie. |
| Open een bekende slug rechtstreeks | Publieke gegevens en titel horen bij dit pand. |
| Open een ontbrekende of ongepubliceerde slug | HTTP 404 met een herstelroute naar aanbod. |
| Start een aanvraag vanuit het detail | Het formulier toont het pand. Laravel bepaalt de databasekoppeling bij verzending opnieuw. |

[Inertia-paginacontracten](../architecture/inertia.md) · [Aanvraag versturen](./inquiries.md)
