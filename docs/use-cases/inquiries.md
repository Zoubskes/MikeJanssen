# Een aanvraag versturen

**Status** · Hetzelfde formulier staat op de Laravel-homepage en het panddetail. Het heeft drie stappen voor onderwerp en bericht, contactgegevens en controle. Het telefoonnummer is optioneel.

Op de homepage doet een bezoeker een algemene aanvraag. **Geef uw wensen door** op de aanbodpagina opent het formulier met **Zoekwensen** geselecteerd. Een aanvraag vanaf een panddetail is gekoppeld aan dat pand.

## Verloop

1. De bezoeker vult de aanvraag in en verstuurt via Inertia.
2. Laravel valideert de velden via een Form Request. Koppel een aanvraag aan een pand uitsluitend wanneer de ingestuurde referentie naar een geldig publiek pand verwijst.
3. Bij een veldfout blijven corrigeerbare invoer en foutmelding zichtbaar. Bij een geslaagde opslag toont de site een bevestiging.
4. Herhaalde verzending moet dezelfde aanvraag kunnen herkennen. Leg de gekozen bescherming vast vóór verwerking van echte gegevens. Een uitgeschakelde knop tijdens verzending helpt de gebruiker. De server bewaakt het resultaat.

## Acceptatie

- Een ongeldig e-mailadres wordt als veldfout getoond en levert geen record op.
- Een onbekend onderwerp wordt afgewezen. Een opgegeven telefoonnummer blijft als tekst behouden.
- Een algemene aanvraag kan zonder pandreferentie worden opgeslagen.
- Een ongeldige of niet-publieke pandreferentie wordt afgewezen.
- Eenzelfde verzending tijdens een retry resulteert in één aanvraag.
- De interface toont alleen succes wanneer de aanvraag is opgeslagen. Toekomstige notificaties krijgen hun eigen foutafhandeling.

Toegang, bewaartermijn en afhandeling door de makelaar worden vóór gebruik met echte aanvragen afgesproken. [Privacy en gegevens](../operations/privacy.md)
