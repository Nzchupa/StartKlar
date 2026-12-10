# Design-System und klickbarer Entwurf – Sprint 1

**StartKlar – Businessplantool** · Gruppe 5 · Einführung in die Informatik I · Hochschule Mittweida · WS 2026/27
Sprint 1 · Version 1.0 · Stand: 09.12.2026 · Aufgabe S1-11

| | |
| --- | --- |
| **Verantwortlich** | Youssef Al Khallaf (Design-System), Ali Khdeir (klickbarer Entwurf) |
| **Nachweis** | PR #56 Design-System-CSS (23.11.), PR #19 Klick-Entwurf (21.11.), PR #60/#61 Finanzen-Seite (25.11.), Issue #9 Design-Entwurf |

| Version | Datum | Änderung |
| --- | --- | --- |
| 0.1 | 22.11.2026 | Erste Fassung (Youssef) |
| 1.0 | 09.12.2026 | Stand nach dem Merge von PR #56 aktualisiert, Seiten des Klick-Entwurfs ergänzt, Formatierung für GitHub |

---

## 1. Aufgabe und Ziel

Im Sprint 1 wurde ein erster Designentwurf für die Webanwendung StartKlar erstellt. Ziel ist eine übersichtliche und benutzerfreundliche Oberfläche, die Gründerinnen und Gründer Schritt für Schritt bei der Erstellung ihres Businessplans unterstützt.

Statt Wireframes in Figma (ursprünglicher Plan in S1-11) wurde der Entwurf direkt als klickbare HTML-Seiten gebaut. So kann er in Sprint 2 ohne Umweg an das Backend angebunden werden.

## 2. Umsetzung des Design-Systems

Für eine einheitliche Gestaltung gibt es vier zentrale CSS-Dateien in `frontend/css/`:

| Datei | Inhalt |
| --- | --- |
| `variables.css` | zentrale Designvariablen, z. B. Farben, Schriftgrößen und Abstände |
| `base.css` | grundlegende Gestaltung von Texten und HTML-Elementen |
| `layout.css` | Aufbau und Anordnung der Seitenbereiche (Kopfzeile, Inhalt, Fußzeile) |
| `components.css` | wiederverwendbare Bausteine wie Buttons, Formulare und Karten |

Farben werden nur über die Variablen in `variables.css` gesetzt, damit das Design an einer Stelle geändert werden kann.

## 3. Benutzerfreundlichkeit (UX/Usability)

Die Oberfläche ist in einzelne Schritte gegliedert:

1. Startseite
2. Unternehmensdaten
3. Kosten und Umsatz
4. Businessplan und Ergebnis

Diese Struktur gibt den Nutzenden Orientierung und macht die Erstellung des Businessplans verständlicher.

## 4. Seiten des klickbaren Entwurfs

| Seite | Datei |
| --- | --- |
| Startseite | `frontend/index.html` |
| Unternehmensdaten | `frontend/pages/unternehmensdaten.html` |
| Kosten und Umsatz | `frontend/pages/kosten-umsatz.html` |
| Businessplan und Ergebnis | `frontend/pages/businessplan.html` |
| Finanzen | `frontend/pages/finanzen.html` |
| Anmeldung und Registrierung (nur Prototyp, nicht angebunden) | `frontend/pages/auth/login.html`, `frontend/pages/auth/registrierung.html` |

## 5. Stand am Ende von Sprint 1

- Die vier CSS-Dateien sind über PR #56 in `main` übernommen.
- Der klickbare Entwurf wurde in der MVP-Präsentation am 26.11.2026 gezeigt.
- Die Seiten arbeiten noch mit festen Beispieldaten und sind nicht an das Backend angebunden.

## 6. Nächste Schritte (Sprint 2)

- Feedback aus der MVP-Präsentation einarbeiten.
- Design aus dem Klick-Entwurf vollständig in `variables.css` und `components.css` übernehmen (S2-09).
- Seitenstruktur festlegen und die Seiten an das Backend anbinden.
- Dokumentation mit Screenshots ergänzen.

---

## Korrekturen

| Datum | Bearbeitet von | Änderung |
| --- | --- | --- |
| 09.12.2026 | Nazar Chuprii | Fassung von Youssef aktualisiert: Stand nach PR #56, Seiten des Klick-Entwurfs, Formatierung für GitHub |
