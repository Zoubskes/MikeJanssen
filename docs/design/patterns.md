# Schermgedrag

De app moet deelbare URL’s bieden en de gebruiker een vervolgactie geven bij een lege of mislukte weergave.

## Aanbodschermen

| Toestand | Wat de gebruiker ziet |
| --- | --- |
| Eerste paginaweergave | Paginatitel, aanbodfilters en de eerste resultaten zodra de pagina geladen is. |
| Werken met filters | De gekozen waarden zijn herkenbaar. Bij een aanvraag voor een nieuwe selectie blijft de pagina bruikbaar en wordt voortgang merkbaar. |
| Geen resultaten | Een korte uitleg en een actie **Wis filters**. De contactroute voor zoekwensen blijft bereikbaar. |
| Tijdelijke fout | Een begrijpelijke melding en een manier om opnieuw te proberen. |
| Pand ontbreekt | Een publieke 404 met een link terug naar het aanbod. |

## Formulierschermen

Maak verplichte velden herkenbaar. Toon validatiefouten bij het juiste veld. Geef een begrijpelijke bevestiging bij succes en voorkom herhaalde klikken terwijl de verzending loopt. Test foutmeldingen en feedback met toetsenbord en schermlezersemantiek. [Aanvraag versturen](../use-cases/inquiries.md)

## Controleren in review

- Test met toetsenbord of links, knoppen en filters bereikbaar en zichtbaar gefocust zijn.
- Controleer dat de kopvolgorde logisch is en dat iconen zonder tekst een toegankelijke naam krijgen.
- Test ontwerp en bediening op mobiel, tablet en desktop. Vermijd horizontale scroll van de hele pagina.
- Controleer bij terug navigeren dat filters, scroll en focus passen bij wat de bezoeker verwacht. Verifieer eenvoudige scenario’s ook bij herladen.
