import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'de-DE',
  title: 'Aspekte Beruf C1 – Lernnotizen',
  description: 'Wortschatz, Grammatik und Redemittel nach Kapiteln',
  // base: '/REPO_NAME/',

  themeConfig: {
    search: {
      provider: 'local'
    },

    nav: [
      { text: 'Start', link: '/' },
      { text: 'Kapitel 1', link: '/kapitel-01/01-wortschatz' }
    ],

    sidebar: [
      {
        text: 'Kapitel 1: Kommunikation im Beruf',
        collapsed: false,
        items: [
          { text: '1. Wortschatz & Kollokationen', link: '/kapitel-01/01-wortschatz' },
          { text: '2. Grammatik', link: '/kapitel-01/02-grammatik' },
          { text: '3. Redemittel & Kommunikation', link: '/kapitel-01/03-redemittel-und-kommunikation' },
          { text: '04-telc-beruf-c1-training', link: '/kapitel-01/04-telc-beruf-c1-training' }
        ]
      }
    ],

    outline: {
      label: 'Auf dieser Seite'
    },

    docFooter: {
      prev: 'Vorherige Seite',
      next: 'Nächste Seite'
    }
  }
})