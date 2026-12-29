import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'de-DE',
  title: 'Aspekte Beruf C1 – Lernnotizen',
  description: 'Wortschatz, Grammatik, Redemittel und Prüfungstraining (Kapitel 1–10)',
  base: '/Aspekte-Beruf-C1-Notizen/',

  themeConfig: {
    search: {
      provider: 'local'
    },

    nav: [
      { text: 'Start', link: '/' },
      { text: 'Kapitel 1–5', link: '/kapitel-01/01-wortschatz' },
      { text: 'Kapitel 6–10', link: '/kapitel-06/01-wortschatz' }
    ],

    sidebar: [
      {
        text: 'Kapitel 1: Alles neu',
        collapsed: true,
        items: [
          { text: '1. Wortschatz & Kollokationen', link: '/kapitel-01/01-wortschatz' },
          { text: '2. Grammatik', link: '/kapitel-01/02-grammatik' },
          { text: '3. Redemittel & Kommunikation', link: '/kapitel-01/03-redemittel-und-kommunikation' },
          { text: '4. Prüfungstraining', link: '/kapitel-01/04-telc-beruf-c1-training' }
        ]
      },
      {
        text: 'Kapitel 2: Wir bleiben im Gespräch',
        collapsed: true,
        items: [
          { text: '1. Wortschatz & Kollokationen', link: '/kapitel-02/01-wortschatz' },
          { text: '2. Grammatik', link: '/kapitel-02/02-grammatik' },
          { text: '3. Redemittel & Kommunikation', link: '/kapitel-02/03-redemittel-und-kommunikation' },
          { text: '4. Prüfungstraining', link: '/kapitel-02/04-telc-beruf-c1-training' }
        ]
      },
      {
        text: 'Kapitel 3: Fair im Handel',
        collapsed: true,
        items: [
          { text: '1. Wortschatz & Kollokationen', link: '/kapitel-03/01-wortschatz' },
          { text: '2. Grammatik', link: '/kapitel-03/02-grammatik' },
          { text: '3. Redemittel & Kommunikation', link: '/kapitel-03/03-redemittel-und-kommunikation' },
          { text: '4. Prüfungstraining', link: '/kapitel-03/04-telc-beruf-c1-training' }
        ]
      },
      {
        text: 'Kapitel 4: Geht das noch besser?',
        collapsed: true,
        items: [
          { text: '1. Wortschatz & Kollokationen', link: '/kapitel-04/01-wortschatz' },
          { text: '2. Grammatik', link: '/kapitel-04/02-grammatik' },
          { text: '3. Redemittel & Kommunikation', link: '/kapitel-04/03-redemittel-und-kommunikation' },
          { text: '4. Prüfungstraining', link: '/kapitel-04/04-telc-beruf-c1-training' }
        ]
      },
      {
        text: 'Kapitel 5: Weil Sie es wert sind',
        collapsed: true,
        items: [
          { text: '1. Wortschatz & Kollokationen', link: '/kapitel-05/01-wortschatz' },
          { text: '2. Grammatik', link: '/kapitel-05/02-grammatik' },
          { text: '3. Redemittel & Kommunikation', link: '/kapitel-05/03-redemittel-und-kommunikation' },
          { text: '4. Prüfungstraining', link: '/kapitel-05/04-telc-beruf-c1-training' }
        ]
      },
      {
        text: 'Kapitel 6: Alles nach Paragraf',
        collapsed: true,
        items: [
          { text: '1. Wortschatz & Kollokationen', link: '/kapitel-06/01-wortschatz' },
          { text: '2. Grammatik', link: '/kapitel-06/02-grammatik' },
          { text: '3. Redemittel & Kommunikation', link: '/kapitel-06/03-redemittel-und-kommunikation' },
          { text: '4. Prüfungstraining', link: '/kapitel-06/04-telc-beruf-c1-training' }
        ]
      },
      {
        text: 'Kapitel 7: Für die Firma',
        collapsed: true,
        items: [
          { text: '1. Wortschatz & Kollokationen', link: '/kapitel-07/01-wortschatz' },
          { text: '2. Grammatik', link: '/kapitel-07/02-grammatik' },
          { text: '3. Redemittel & Kommunikation', link: '/kapitel-07/03-redemittel-und-kommunikation' },
          { text: '4. Prüfungstraining', link: '/kapitel-07/04-telc-beruf-c1-training' }
        ]
      },
      {
        text: 'Kapitel 8: Das hat Konsequenzen',
        collapsed: true,
        items: [
          { text: '1. Wortschatz & Kollokationen', link: '/kapitel-08/01-wortschatz' },
          { text: '2. Grammatik', link: '/kapitel-08/02-grammatik' },
          { text: '3. Redemittel & Kommunikation', link: '/kapitel-08/03-redemittel-und-kommunikation' },
          { text: '4. Prüfungstraining', link: '/kapitel-08/04-telc-beruf-c1-training' }
        ]
      },
      {
        text: 'Kapitel 9: Was kommt jetzt?',
        collapsed: true,
        items: [
          { text: '1. Wortschatz & Kollokationen', link: '/kapitel-09/01-wortschatz' },
          { text: '2. Grammatik', link: '/kapitel-09/02-grammatik' },
          { text: '3. Redemittel & Kommunikation', link: '/kapitel-09/03-redemittel-und-kommunikation' },
          { text: '4. Prüfungstraining', link: '/kapitel-09/04-telc-beruf-c1-training' }
        ]
      },
      {
        text: 'Kapitel 10: Den Job will ich',
        collapsed: true,
        items: [
          { text: '1. Wortschatz & Kollokationen', link: '/kapitel-10/01-wortschatz' },
          { text: '2. Grammatik', link: '/kapitel-10/02-grammatik' },
          { text: '3. Redemittel & Kommunikation', link: '/kapitel-10/03-redemittel-und-kommunikation' },
          { text: '4. Prüfungstraining', link: '/kapitel-10/04-telc-beruf-c1-training' }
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