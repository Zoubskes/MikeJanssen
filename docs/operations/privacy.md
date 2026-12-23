# Privacy en publieke gegevens

De site is publiek. De datagrens bepaalt welke informatie naar de browser of de documentatiesite gaat. Aanvraaggegevens en Kolibri-configuratie horen binnen de servergrens.

| Gegevens | Afspraak |
| --- | --- |
| Publieke advertentie | Geef via Inertia uitsluitend velden door die nodig zijn voor de pagina en door Mike gepubliceerd mogen worden. |
| Interne sleutels en importgegevens | Gebruik een publieke slug in URL’s. Houd opslagidentificatie en integratiegegevens server-side voor zover de pagina ze niet nodig heeft. |
| Aanvragen | Verzamel alleen velden die nodig zijn voor contact. Bepaal verantwoordelijke gebruikers, toegangsrechten, afhandeling en bewaartermijn vóór livegang. |
| Geheimen | Houd app-sleutels, feedtoegang en echte omgevingsbestanden uit Git en clientconfiguratie. Waarden onder `VITE_*` zijn publieke frontendconfiguratie. |
| Logs en testdata | Gebruik fictieve records in tests. Log bij incidenten een interne referentie en technische context zonder formulierinhoud. |
| Documentatiesite | Publiceer eigen technische afspraken en fictieve voorbeelden. Deel bedrijfsinterne documenten en persoonsgegevens uitsluitend via hun daarvoor bestemde omgeving. |

## Controle vóór livegang

Controleer publieke toegang tot gast-, registratie- en beheerroutes. Bescherm de formulierroute met Laravel’s webroutes en servervalidatie, en leg bescherming tegen dubbele inzendingen en misbruik vast. Verifieer verzendfeedback, logvelden en configuratie met representatieve fictieve invoer. [Aanvraag versturen](../use-cases/inquiries.md)
