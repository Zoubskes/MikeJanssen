import { defineConfig } from 'vitepress';

export default defineConfig({
  lang: 'nl-NL',
  title: 'Mike Janssen',
  description: 'Technische documentatie voor de publieke website van Mike Janssen Makelaardij.',
  base: '/MikeJanssen/',
  themeConfig: {
    siteTitle: 'Mike Janssen · Documentatie',
    nav: [
      { text: 'Start', link: '/' },
      { text: 'Architectuur', link: '/architecture/' },
      { text: 'Ontwikkelen', link: '/development/' },
      { text: 'Publicatie', link: '/operations/releases' },
    ],
    sidebar: [
      {
        text: 'Start',
        items: [
          { text: 'Overzicht', link: '/' },
          { text: 'Projectstatus', link: '/status' },
        ],
      },
      {
        text: 'Architectuur',
        items: [
          { text: 'Systeem en onderdelen', link: '/architecture/' },
          { text: 'Inertia en paginacontracten', link: '/architecture/inertia' },
          { text: 'Aanbod en datamodel', link: '/architecture/listings-model' },
          { text: 'Migratie van de React-demo', link: '/architecture/migration' },
          { text: 'Besluiten (ADR)', link: '/architecture/decisions/' },
        ],
      },
      {
        text: 'Gebruiksscenario’s',
        items: [
          { text: 'Publiek aanbod', link: '/use-cases/public-listings' },
          { text: 'Objectdetail', link: '/use-cases/listing-detail' },
          { text: 'Aanvraag versturen', link: '/use-cases/inquiries' },
          { text: 'Kolibri-import', link: '/use-cases/kolibri-import' },
        ],
      },
      {
        text: 'Ontwikkelen',
        items: [
          { text: 'Lokaal starten', link: '/development/' },
          { text: 'Werkwijze en code-review', link: '/development/workflow' },
          { text: 'Laravel en gegevensverwerking', link: '/development/laravel-inertia-standards' },
          { text: 'React en Inertia', link: '/development/react-inertia-standards' },
          { text: 'Tests, review en CI', link: '/development/testing' },
          { text: 'Documentatie beheren', link: '/development/documentation' },
        ],
      },
      {
        text: 'UI en productie',
        items: [
          { text: 'Mantine en ontwerp', link: '/design/' },
          { text: 'Componentcatalogus', link: '/design/components' },
          { text: 'Schermgedrag', link: '/design/patterns' },
          { text: 'Privacy en gegevens', link: '/operations/privacy' },
          { text: 'Uitrol en herstel', link: '/operations/releases' },
        ],
      },
    ],
    outline: { level: [2, 3], label: 'Op deze pagina' },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: 'Zoeken', buttonAriaLabel: 'Zoek in de documentatie' },
          modal: {
            noResultsText: 'Geen resultaten voor',
            resetButtonTitle: 'Zoekopdracht wissen',
            footer: { selectText: 'selecteren', navigateText: 'navigeren', closeText: 'sluiten' },
          },
        },
      },
    },
    docFooter: { prev: 'Vorige pagina', next: 'Volgende pagina' },
    sidebarMenuLabel: 'Documentatiemenu',
    returnToTopLabel: 'Naar boven',
    darkModeSwitchLabel: 'Kleurthema',
    socialLinks: [{ icon: 'github', link: 'https://github.com/Zoubskes/MikeJanssen' }],
  },
});
