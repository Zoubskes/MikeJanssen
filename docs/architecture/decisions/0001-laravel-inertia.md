# ADR 0001 · Laravel en Inertia als hoofdroute

**Status** · Geaccepteerd

## Aanleiding

De React Router-demo laat het ontwerp en bezoekersgedrag zien. De site heeft nu serverfunctionaliteit nodig om live aanbod te kunnen tonen, aanvragen te verwerken en de Kolibri-integratie binnen de servergrens te houden.

## Afweging

Een losse React-frontend met een REST-API past bij onafhankelijk uitgerolde clients of meerdere afnemers van dezelfde data. Eén Laravel/Inertia-app past bij de huidige behoefte aan één website. Zij kan de webroutes, paginadata en formulierflow samen beheren en hergebruikt de React-componenten uit de demo.

## Besluit

Gebruik Laravel-webroutes met Inertia-paginaprops als hoofdroute. Bouw de site als één applicatie met interne grenzen voor aanbod, aanvragen en integratie. De HTTP-adapter en de OpenAPI-specificatie blijven een referentie bij de migratie.

## Gevolgen

- De bezoeker behoudt publieke URL’s zoals `/aanbod` en `/aanbod/{slug}`.
- De server kiest het publieke datacontract per pagina. TypeScript en Laravel-featuretests bewaken het gebruik ervan.
- Productie-SSR wordt beoordeeld op vindbaarheid en eerste HTML. Een aparte REST-API wordt opnieuw overwogen bij een concrete zelfstandige afnemer. [Inertia SSR](https://laravel.com/inertia/docs/server-side-rendering)
