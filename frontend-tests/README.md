# Frontend-Tests

Automatische Prüfungen für das StartKlar-Frontend. Sie laufen bei jedem Pull Request in GitHub Actions
(Workflow **Frontend-Tests**) und können auch lokal gestartet werden.

| Prüfung | Was sie findet | Befehl |
|---|---|---|
| HTML-Validierung (html-validate) | nicht geschlossene oder falsch verschachtelte Tags, doppelte `id`s, ungültige Attribute | `npm run lint:html` |
| Linkprüfung | `href`/`src` auf Dateien, die es nicht gibt | `npm run lint:links` |
| ESLint | ungenutzte Variablen, nicht definierte Namen, `==` statt `===` | `npm run lint:js` |
| Browser-Tests (Playwright) | Seiten im echten Browser: lädt jede Seite ohne Fehler, Login, Zugriff, Kapitel speichern | `npm run test:e2e` |

## Lokal ausführen

Voraussetzungen: Node.js 20+ und Java 21 (wie fürs Backend).

```bash
cd frontend-tests
npm install
npx playwright install chromium   # nur beim ersten Mal

npm run lint        # HTML + Links + ESLint (dauert ein paar Sekunden)
npm run test:e2e    # Browser-Tests
npm run report      # Bericht mit Screenshots im Browser öffnen
```

`npm run test:e2e` startet das Backend selbst (`mvnw spring-boot:run`) mit einer eigenen Test-Datenbank
in `frontend-tests/.test-db/`. Läuft das Backend schon (z. B. aus IntelliJ), wird das laufende benutzt.

Tipp: `npm run test:e2e:ui` öffnet die Playwright-Oberfläche – dort sieht man Schritt für Schritt,
was der Test im Browser macht.

## Die Tests

| Datei | Inhalt |
|---|---|
| `tests/seiten.spec.js` | Jede HTML-Seite lädt ohne JavaScript-Fehler und ohne fehlende Dateien. Hängt einen Screenshot jeder Seite an den Bericht an. Neue Seiten werden automatisch mitgeprüft. |
| `tests/anmeldung.spec.js` | Registrierung über das Formular, Login, Fehlermeldung bei falschem Passwort. |
| `tests/zugriff.spec.js` | Angemeldete Benutzer sehen den Inhalt der geschützten Seiten. Gäste sehen einen Anmelde-Hinweis (noch als `fixme` markiert, bis die Gäste-Ansicht fertig ist). |
| `tests/kapitel.spec.js` | Kapitel-Seite: Eingaben bleiben nach dem Neuladen erhalten, Fortschritt zählt, kein Speichern bei jedem Tastendruck, ohne gültigen Plan ist nichts eingebbar. Wird übersprungen, solange es `pages/kapitel.html` nicht gibt. |
| `tests/helpers.js` | Hilfsfunktionen: Konto und Plan über die API anlegen. |

## Wenn ein Test im Pull Request fehlschlägt

1. In GitHub im PR auf **Details** beim Check „Frontend-Tests“ klicken – die Meldung zeigt, welcher Test warum fehlschlägt.
2. Unten im Workflow-Lauf unter **Artifacts** den `playwright-report` herunterladen, entpacken und `index.html` öffnen:
   dort gibt es Screenshots, und bei Fehlern einen Trace (jeder Klick zum Nachschauen).

## Neue Tests schreiben

- Eine neue Datei `tests/<thema>.spec.js` anlegen, Aufbau wie in den vorhandenen Tests.
- Konten und Pläne über `registerUser(page)` und `createPlan(page)` aus `helpers.js` anlegen – jeder Test bekommt ein eigenes Konto.
- Elemente möglichst über sichtbare Texte und Rollen finden (`getByRole("button", { name: "Weiter" })`, `getByLabel("E-Mail-Adresse")`).
- Für Funktionen, die es noch nicht gibt: `test.fixme()` – so ist der Test schon da und wird aktiviert, sobald die Funktion fertig ist.
- Neue globale JavaScript-Objekte (wie `Api`) in `eslint.config.mjs` unter `globals` eintragen.
