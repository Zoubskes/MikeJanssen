# ADR 0004 · PostgreSQL voor productie

**Status** · Geaccepteerd

## Aanleiding

Ontwikkelaars moeten de app lokaal kunnen starten zonder databaseserver. In productie lezen bezoekers het aanbod terwijl de Kolibri-import panden bijwerkt en bezoekers aanvragen kunnen indienen.

## Besluit

Gebruik SQLite voor de lokale ontwikkelomgeving en PostgreSQL als productiedatabase. PostgreSQL ondersteunt gelijktijdige schrijfacties voor de import en de verwerking van aanvragen. De Laravel-migrations definiëren het schema voor beide omgevingen.

## Gevolgen

- Gebruik bij voorkeur Laravel Schema Builder en Eloquent voor queries en schemawijzigingen die beide omgevingen gebruiken.
- Controleer vóór uitrol op PostgreSQL dat de migrations slagen en dat databasegevoelig gedrag klopt, waaronder unieke slugs, aanbodfilters, sortering en transacties voor de import zodra die bestaat.
- Leg bij de hostingkeuze de PostgreSQL-versie en het beheer van back-ups en herstel vast. [Uitrol en herstel](../../operations/releases.md)
