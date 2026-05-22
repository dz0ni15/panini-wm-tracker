# ⚽ Panini WM 2026 Sticker Tracker

Ein React-Tool zum Tracken des Panini WM 2026 Sticker-Albums. Behalte den Überblick über vorhandene, doppelte und fehlende Sticker — alle 48 qualifizierten Nationen plus International-Sektion.

## Features

- **Album-View** — alle 49 Sektionen (48 Teams + International) aufklappbar, je 20 Sticker
- **Sticker markieren** — Hover über einen Sticker → `+` zum Hinzufügen, `✓` zum Entfernen
- **Doppelte** — vorhandene Sticker per `D`-Button als Dublette markieren
- **Fehlend-Tab** — alle fehlenden Sticker pro Team, klickbar zum direkten Hinzufügen
- **Doppelt-Tab** — alle Dubletten gelistet, ideal zum Tauschen
- **Live-Statistik** — Vorhanden / Fehlend / Doppelt / Komplett-Prozent
- **Import / Export** — Bulk-Import via IDs (`GER-1 GER-5 AUT-12`), JSON-Backup-Export
- **Persistenz** — Speicherung im `localStorage`, bleibt beim Reload erhalten

## Setup

```bash
npm install
npm run dev
```

App läuft anschließend auf `http://localhost:5173`.

## Build

```bash
npm run build      # Production-Build nach ./dist
npm run preview    # Build lokal testen
```

## Teilnehmer (48 Teams)

**Gastgeber:** USA, Mexiko, Kanada
**UEFA (16):** Deutschland, England, Frankreich, Spanien, Portugal, Niederlande, Belgien, Kroatien, Norwegen, Schweiz, Schottland, Österreich, Bosnien-Herzegowina, Schweden, Türkei, Tschechien
**CONMEBOL (6):** Argentinien, Brasilien, Uruguay, Kolumbien, Ecuador, Paraguay
**CAF (10):** Algerien, Kap Verde, DR Kongo, Ägypten, Ghana, Elfenbeinküste, Marokko, Senegal, Südafrika, Tunesien
**AFC (9):** Australien, Iran, Irak, Japan, Jordanien, Katar, Saudi-Arabien, Südkorea, Usbekistan
**CONCACAF (weitere):** Curaçao, Haiti, Panama
**OFC (1):** Neuseeland

## Tech Stack

- React 18
- Vite 5
- Vanilla CSS (keine UI-Library)

## Hinweis

Die genaue Sticker-Nummerierung pro Land hängt vom finalen Panini-Heft ab. Das Gerüst nutzt 20 Sticker pro Team als Standardannahme. Die Team-Liste ist auf Basis der abgeschlossenen Qualifikation (Stand Mai 2026) korrekt.
