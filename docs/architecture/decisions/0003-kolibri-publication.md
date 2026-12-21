# ADR 0003 · Kolibri importeren naar eigen opslag

**Status** · Ontwerprichting

## Aanleiding

Een bezoek aan de website moet kunnen slagen wanneer de externe feed tijdelijk geen antwoord geeft. De app moet ook kunnen bepalen of een ontbrekend extern object werkelijk is ingetrokken.

## Voorgestelde keuze

Haal Kolibri periodiek server-side op. Valideer de gegevens en verwerk ze in eigen opslag. Bedien de website met het laatst succesvol gepubliceerde aanbod. Vergelijk dit met rechtstreeks ophalen per verzoek zodra beperkingen van actualiteit of opslag daartoe aanleiding geven.

## Gevolgen

- Herhaalde verwerking gebruikt dezelfde externe sleutel en maakt geen dubbele panden.
- Een mislukte of onvolledige run mag het laatste goede aanbod niet vervangen. Trek afwezige records pas in wanneer de volledigheid van de feed aantoonbaar is.
- Leg actualiteit, foutafhandeling en herstel vast voordat de import voor bezoekers wordt gebruikt. De identiteit, verwijdersemantiek en media-afhandeling van de feed zijn open verificatiepunten. [Kolibri-import](../../use-cases/kolibri-import.md)
