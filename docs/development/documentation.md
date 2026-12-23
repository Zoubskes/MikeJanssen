# Documentatie beheren

De Markdown-bestanden in `docs/` vormen de VitePress-site. De site leest links, codeblokken en navigatie uit de bronbestanden en bouwt statische HTML met lokale zoekfunctie. Het pakket en lockbestand van de documentatie staan in `docs/`.

## Bijwerken

| Informatie | Plaats |
| --- | --- |
| Mijlpalen en prioriteit | `plan.md` in de hoofdmap |
| Ontwikkelregels en toegang tot de standaarden | `conventions.md` in de hoofdmap |
| Technische richting en grenzen | `docs/architecture/` |
| Context en gevolgen van blijvende besluiten | `docs/architecture/decisions/` |
| Bezoekersgedrag en acceptatie | `docs/use-cases/` |
| Lokaal werken en controleren | `docs/development/` |
| UI-conventies en schermgedrag | `docs/design/` |
| Verwerking van gegevens, uitrol en herstel | `docs/operations/` |

Houd instructies kort en uitvoerbaar. Gebruik relatieve Markdown-links tussen documentatiepagina’s. Voor repo-bestanden buiten de VitePress-pagina’s kun je de GitHub-bestandslink gebruiken. Voeg een nieuwe pagina toe aan de zijbalk in `docs/.vitepress/config.mts` of link erheen vanuit een overzichtspagina. Wijzig een use case als het gebruikersgedrag wijzigt en werk de projectstatus bij zodra dat gedrag is geverifieerd.

## ADR schrijven

Beschrijf de aanleiding, opties, beslissing en gevolgen. Geef aan of de keuze is geaccepteerd of een voorstel is. Noteer een voorwaarde om een dure keuze opnieuw te bekijken. Koppel een achterhaald besluit aan de opvolger zodat de motivatie terug te vinden blijft.

## Lokaal bekijken

Voer vanuit de hoofdmap `npm --prefix docs ci` uit. Start daarna `npm --prefix docs run dev` en open `http://127.0.0.1:4174/MikeJanssen/`. Met `npm --prefix docs run build` controleer je de productiebuild en interne Markdown-links. Met `npm --prefix docs run preview` bekijk je dezelfde build lokaal.

## Publiceren op GitHub Pages

1. Selecteer in de GitHub-repository **Settings → Pages → Build and deployment → Source → GitHub Actions**.
2. Laat de documentatieworkflow vanaf `main` draaien. Bij het eerste gebruik kan dat ook via **Actions → Documentatie → Run workflow** op `main`.
3. Open de URL uit de job **Publiceer op GitHub Pages**. Controleer overzicht, een diepe link, Nederlandse zoektermen en de zijbalk op mobiel.

De workflow publiceert uitsluitend het VitePress-buildresultaat. Controleer nieuwe Markdown op openbare geschiktheid. Houd omgevingsbestanden, echte aanvragen en interne werkdocumentatie buiten de gepubliceerde documentatie. [GitHub Pages-publicatiebron](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [VitePress-publicatie](https://vitepress.dev/guide/deploy)
