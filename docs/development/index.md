# Lokaal ontwikkelen

De repo bevat tijdens de migratie een React-demo in de hoofdmap en een Laravel/Inertia-app in `website/`. Voer de commando’s uit in de map die bij het onderdeel hoort.

## Laravel/Inertia-app op Windows

Gebruik PHP 8.4 vanaf 8.4.1 met `pdo_sqlite`, Composer 2 en een ondersteunde Node 22-versie. De Composer-lockfile bevat Symfony-pakketten die PHP 8.4.1 of hoger vereisen. De frontend-lockfile vereist in de Node 22-reeks minimaal Node 22.18. Gebruik de vastgelegde lockfiles voor een reproduceerbare installatie.

Vanuit de hoofdmap ga je eerst naar de applicatie.

```powershell
cd website
```

Installeer de vergrendelde PHP-afhankelijkheden.

```powershell
composer install
```

Bij een nieuwe checkout maak je een lokale configuratie en SQLite-database aan als ze ontbreken. `key:generate` hoort bij het aanmaken van een nieuwe `.env`. Een bestaande sleutel kan al in gebruik zijn.

```powershell
if (-not (Test-Path .env)) {
    Copy-Item .env.example .env
    php artisan key:generate
}
if (-not (Test-Path database/database.sqlite)) {
    New-Item -ItemType File database/database.sqlite
}
```

Voer de migraties uit op de lokale database.

```powershell
php artisan migrate
```

Installeer de vastgelegde JavaScript-afhankelijkheden.

```powershell
npm ci
```

Start de ontwikkelomgeving.

```powershell
composer run dev
```

Open `http://localhost:8000/` in de browser. Composer start Laravel, de queue-worker en Vite. De browser haalt scripts en CSS tijdens ontwikkeling automatisch op bij Vite op poort 5173. Stop de ontwikkelomgeving met Ctrl+C in de draaiende terminal.

## Controle per wijziging

- Ontbreekt een Inertia-pagina? Vergelijk de paginanaam in `routes/web.php` met het pad onder `resources/js/pages/`.
- Verschijnt een dashboardlayout op een publieke pagina? Controleer de layoutkeuze in `resources/js/app.tsx`.
- Krijg je `EBADENGINE`? Bekijk `node --version` in dezelfde terminal en vergelijk die met de versie-eis in de melding.
- Controleer de route met `php artisan route:list --name=listings.index`. Bekijk de [testcommando’s](./testing.md) zodra de pagina werkt.

## React-demo

Gebruik vanuit de hoofdmap `npm ci` en daarna `npm run dev`. Laat `VITE_LISTINGS_API_BASE` leeg voor fictief aanbod. Open de URL die de React Router-terminal toont. Zie de [README](https://github.com/Zoubskes/MikeJanssen/blob/main/README.md) voor de productiebuild van de demo.
