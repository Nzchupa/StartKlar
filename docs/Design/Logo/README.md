# StartKlar – Logo

Farben: Blau `#2563EB` · Text `#172033` · Hellblau `#BFDBFE` · Schrift: Inter ExtraBold (in den SVGs als Pfade, keine Schriftdatei nötig)

## Browser
| Datei | Wofür |
|---|---|
| `favicon.svg` | modernes Favicon (alle aktuellen Browser) |
| `favicon.ico` | 16/32/48 px, für ältere Browser |
| `favicon-16x16.png`, `favicon-32x32.png`, `favicon-48x48.png` | PNG-Favicons |
| `apple-touch-icon.png` | 180×180, iPhone-Homescreen |
| `android-chrome-192x192.png`, `android-chrome-512x512.png` + `site.webmanifest` | Android / PWA |

In den `<head>` jeder Seite (Pfade an euren Ordner anpassen):

```html
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#2563EB">
```

## Website
- `logo-color.svg` – für helle Hintergründe (Header). PNG: Höhe 40 / 80 / 160 px
- `logo-white.svg` – für blaue oder dunkle Hintergründe. PNG: Höhe 40 / 80 / 160 px
- `logo-on-blue.svg` – Logo auf blauer Fläche. PNG: 600 / 1200 px breit
- `icon-blue.svg`, `icon-white.svg` – nur das Zeichen. PNG: 64 / 128 px

## Präsentation
- `titelfolie-1920x1080.png` – fertige Titelfolie (16:9)
- `logo-color-2400w.png`, `logo-white-2400w.png` – große Logos mit transparentem Hintergrund
- `logo-stacked-color-1200w.png`, `logo-stacked-white-1200w.png` – Zeichen über dem Schriftzug
- `icon-blue-1024.png`, `icon-white-1024.png` – nur das Zeichen
