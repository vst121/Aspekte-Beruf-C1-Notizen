import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'de-DE',
  title: 'Aspekte Beruf C1 – Lernnotizen',
  description: 'Wortschatz, Grammatik und Redemittel nach Kapiteln',
  base: '/Aspekte-Beruf-C1-Notizen/',

  themeConfig: {
    search: {
      provider: 'local'
    },

nav: [
      { text: 'Start', link: '/' },
      { text: 'Kapitel 1', link: '/kapitel-01/01-wortschatz' },
      { text: 'Kapitel 2', link: '/kapitel-02/01-wortschatz' },
      { text: 'Kapitel 3', link: '/kapitel-03/01-wortschatz' },
      { text: 'Kapitel 4', link: '/kapitel-04/01-wortschatz' }
    ],

    sidebar: [
      {
        text: 'Kapitel 1: Alles neu',
        collapsed: false,
        items: [
          { text: '1. Wortschatz & Kollokationen', link: '/kapitel-01/01-wortschatz' },
          { text: '2. Grammatik', link: '/kapitel-01/02-grammatik' },
          { text: '3. Redemittel & Kommunikation', link: '/kapitel-01/03-redemittel-und-kommunikation' },
          { text: '4. Prüfungstraining', link: '/kapitel-01/04-telc-beruf-c1-training' }
        ]
      },
      {
        text: 'Kapitel 2: Wir bleiben im Gespräch',
        collapsed: false,
        items: [
          { text: '1. Wortschatz & Kollokationen', link: '/kapitel-02/01-wortschatz' },
          { text: '2. Grammatik', link: '/kapitel-02/02-grammatik' },
          { text: '3. Redemittel & Kommunikation', link: '/kapitel-02/03-redemittel-und-kommunikation' },
          { text: '4. Prüfungstraining', link: '/kapitel-02/04-telc-beruf-c1-training' }
        ]
      },
      {
        text: 'Kapitel 3: Fair im Handel',
        collapsed: false,
        items: [
          { text: '1. Wortschatz & Kollokationen', link: '/kapitel-03/01-wortschatz' },
          { text: '2. Grammatik', link: '/kapitel-03/02-grammatik' },
          { text: '3. Redemittel & Kommunikation', link: '/kapitel-03/03-redemittel-und-kommunikation' },
          { text: '4. Prüfungstraining', link: '/kapitel-03/04-telc-beruf-c1-training' }
        ]
      },
      {
        text: 'Kapitel 4: Geht das noch besser?',
        collapsed: false,
        items: [
          { text: '1. Wortschatz & Kollokationen', link: '/kapitel-04/01-wortschatz' },
          { text: '2. Grammatik', link: '/kapitel-04/02-grammatik' },
          { text: '3. Redemittel & Kommunikation', link: '/kapitel-04/03-redemittel-und-kommunikation' },
          { text: '4. Prüfungstraining', link: '/kapitel-04/04-telc-beruf-c1-training' }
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