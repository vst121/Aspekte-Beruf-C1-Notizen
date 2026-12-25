# Aspekte Beruf C1 – Lernnotizen

Strukturierte Lernnotizen zu **Aspekte Beruf C1** (Wortschatz, Grammatik, Redemittel und Training), aufgebaut als statische Dokumentationsseite mit **VitePress**.

## Online-Aufruf

Die veröffentlichte Version ist unter folgender Adresse verfügbar:

https://vst121.github.io/Aspekte-Beruf-C1-Notizen/
## Projektstruktur

```text
├── .github/workflows/deploy.yml   # Automatisches Deployment auf GitHub Pages
├── docs/
│   ├── .vitepress/config.mts      # Navigation, Sidebar und Suche
│   ├── index.md                   # Startseite
│   ├── kapitel-01/                # Lerninhalte nach Kapiteln
│   │   ├── 01-wortschatz.md
│   │   ├── 02-grammatik.md
│   │   ├── 03-redemittel-und-kommunikation.md
│   │   └── 04-telc-beruf-c1-training.md
│   └── kapitel-10/                # Weitere Kapitel folgen derselben Struktur
│       └── ...
└── package.json