# Dokumentation – Sprint 2

**StartKlar – Businessplantool** · Gruppe 5 · Einführung in die Informatik I · Hochschule Mittweida · WS 2026/27
Sprint 2 · Version 1.0 · Stand: 09.12.2026 · Ergebnisse von Review und Retrospektive folgen am 10.12.2026

| | |
| --- | --- |
| **Zeitraum** | 27.11.2026 – 10.12.2026 |
| **Verantwortlich** | Youssef Al Khallaf und Nazar Chuprii (S2-15, Issue #41) |
| **Grundlage** | [Sprintplan Sprint 2](Sprintplan_Sprint_2.md) (Version 1.1) |

| Version | Datum | Änderung |
| --- | --- | --- |
| 0.1 | 24.11.2026 | Entwurf mit Sprint-Ziel, Umfang und geplanten UX-Aufgaben (Youssef) |
| 0.2 | 05.12.2026 | Umgesetzte Designarbeiten und Screenshots ergänzt (Youssef, PR #81) |
| 1.0 | 09.12.2026 | Ergebnisse aller Teams mit Status und Nachweis, Entscheidungen, Tests, Admin-Konzept und offene Punkte ergänzt; Bildpfade korrigiert |

---

## 1. Sprint-Ziel und Ergebnis

**Ziel:** Am 10.12. läuft der MVP vollständig im Browser: Ein Nutzer legt einen Businessplan mit Branche an, füllt die fünf Kapitel mit Hilfetexten aus, trägt Mitarbeiter und Kosten ein und sieht Gewinn bzw. Verlust. Alle Seiten sind an das Backend angebunden, die Daten bleiben nach einem Neustart erhalten. Außerdem stellen wir die Stakeholderanalyse vor.

**Ergebnis (Stand 09.12.):** Das Ziel ist nur teilweise erreicht.

- **Erreicht:** Das Backend ist vollständig und mit 31 automatischen Tests abgesichert. `api.js` enthält Funktionen für alle Endpunkte und wird bei jedem Pull Request automatisch mit dem Backend abgeglichen. Zusätzlich sind Registrierung und Anmeldung im Backend fertig. Das Design ist weitgehend vereinheitlicht, die Stakeholderanalyse und ein Datenschutzkonzept liegen vor.
- **Nicht erreicht:** Die Seiten Übersicht, Kapitel und Finanzen sind noch nicht an das Backend angebunden und zeigen Beispieldaten. Es fehlen der Persistenz-Test, das Testprotokoll und die Präsentation der Stakeholderanalyse.

Von 16 geplanten Aufgaben sind 3 erledigt, 6 teilweise erledigt und 6 nicht erledigt; das Review am 10.12. steht noch an. Dazu kommen 8 zusätzliche Aufgaben, die nicht im Plan standen.

---

## 2. Durchgeführte Arbeiten

### 2.1 Backend und Schnittstelle

- **API-Schnittstelle** in `backend/MVP-API.md` festgelegt (Businessplan-, Kapitel-, Finanz- und Anmelde-Endpunkte, Fehlerformat, Testablauf).
- **`api.js`** um Funktionen für alle Endpunkte erweitert; `Api.request()` prüft `response.ok` und gibt die deutsche Fehlermeldung des Backends weiter (PR #69).
- **Automatischer Abgleich:** `ApiJsContractTest` prüft, ob jede Funktion in `api.js` einen passenden Endpunkt im Backend hat; GitHub Actions führt alle Tests bei jedem Pull Request aus (PR #68, #69).
- **Tests** für Kapitel, Mitarbeiter, Kosten, Finanzberechnung und Fehlerfälle ergänzt (PR #65, #66).
- **Registrierung und Anmeldung** mit HTTP-Session, BCrypt-Passwort-Hashing, Rollen (Nutzer, Admin), Kontostatus und Demo-Nutzer (PR #79). Die Anbindung im Frontend folgt (Issue #72).
- **UML-Klassendiagramm** der Model-Klassen (PR #78), am 09.12. an den Code angepasst.

### 2.2 Frontend und Design (UX/Usability)

- CSS-Designsystem mit zentralen Farbvariablen und besseren Kontrasten; Startseite neu gestaltet (PR #67).
- Footer mit Links zu Impressum, Datenschutz, Nutzungsbedingungen und Kontakt; Platzhalterseiten für die rechtlichen Texte (PR #67).
- Seiten „Mein Unternehmen“ und „Mein Profil“ (persönliche Daten, Passwort ändern, Abmelden) gestaltet, mobile Darstellung angepasst (PR #81).
- Inline-Styles aus `businessplan.html` entfernt, Schriftgewichte und Größen als Variablen (PR #81).

**Hinweis:** Alle Seiten arbeiten noch mit festen Beispieldaten. Speichern, Passwortänderung und Abmelden auf der Profilseite haben noch keine Funktion.

### 2.3 Stakeholderanalyse und Datenschutz

- Stakeholderanalyse mit Einfluss-Interesse-Matrix, Haltung und Maßnahmen je Stakeholder (erste Fassung Maximilian, überarbeitet als [Stakeholderanalyse](Stakeholderanalyse.md) v1.0).
- Datenschutz-Recherche und Entwurf der Datenschutzerklärung (Maximilian), überarbeitet als [Datenschutzkonzept](Datenschutzkonzept.md) v1.0.
- Stakeholderanalyse für die Partnergruppe erstellt (Maximilian, Issue #15).

### 2.4 Konzept Admin-Bereich (PR #80, in Review)

- Neue Anforderungen FA-22 bis FA-33 und NFA-20 bis NFA-23 (Anforderungsdokument Version 0.3), Rechtematrix in den Benutzerrollen (Version 0.2).
- Klickbarer Prototyp mit sechs Bereichen: Statistiken, Benutzer, Support, Feedback, Branchen & Hilfetexte, Audit-Protokoll.
- Wichtige Entscheidungen: Admins sehen keine Inhalte von Businessplänen; weitere Admins ernennt nur ein bestehender Admin, der letzte Admin bleibt immer erhalten; kritische Aktionen nur nach Bestätigung.
- Use-Case-Diagramm Version 0.2 mit den Akteuren Gast, Nutzer und Admin und den Use Cases FA-22 bis FA-33 (`Use-Case-Diagramm.puml/.png`).
- Backend und Frontend des Admin-Bereichs sind im selben Pull Request vorbereitet.

---

## 3. Aufgaben im Überblick

| ID | Aufgabe | Status |
| --- | --- | --- |
| S2-01 | Seitenstruktur und API abstimmen | teilweise erledigt: API festgelegt, Seitenstruktur offen |
| S2-02 | `api.js` erweitern | erledigt |
| S2-03 | Fehleranzeige im Frontend | teilweise erledigt: in `api.js` vorbereitet, auf keiner Seite angezeigt |
| S2-04 | Übersicht und „Plan anlegen“ | nicht erledigt |
| S2-05 | Kapitel-Seite | nicht erledigt |
| S2-06 | Finanzen-Seite anbinden | nicht erledigt |
| S2-07 | Design vereinheitlichen | teilweise erledigt: zwei alte Seiten mit festen Farben |
| S2-08 | Test: Daten nach Neustart | nicht erledigt |
| S2-09 | Testabdeckung Backend | erledigt |
| S2-10 | Backend-Doku | teilweise erledigt: Verweis auf `MVP-API.md` fehlt |
| S2-11 | Stakeholderanalyse | erledigt |
| S2-12 | Präsentation Stakeholderanalyse | nicht erledigt |
| S2-13 | MVP testen (Testprotokoll) | nicht erledigt |
| S2-14 | Offene Punkte aus Sprint 1 | teilweise erledigt: Protokolle fehlen |
| S2-15 | Dokumentation Sprint 2 | teilweise erledigt: Review-Ergebnisse folgen |
| S2-16 | Review, Retrospektive, Planning Sprint 3 | steht noch an: 10.12. |
| S2-Z1 bis S2-Z8 | Zusätzliche Aufgaben | 6 erledigt, 2 teilweise erledigt |

Nachweise (Issues, Pull Requests, Dateien) stehen im [Sprintplan Sprint 2](Sprintplan_Sprint_2.md#5-sprint-backlog-mit-status).

**Auffällig:** Die Issues #52 (Übersicht anbinden) und #53 (Finanzen anbinden) sind geschlossen, die Anbindung ist im Code aber nicht vorhanden. Beide Issues sollten für Sprint 3 wieder geöffnet werden.

---

## 4. Tests

| Testklasse | Tests | Inhalt |
| --- | --- | --- |
| `BusinessPlanControllerTest` | 10 | Plan anlegen, Pläne und Branchen abrufen, Kapitel speichern und laden, Fehlerfälle (unbekannter Plan, ungültige Eingaben) |
| `AuthControllerTest` | 8 | Registrierung, doppelte E-Mail, Anmeldung mit richtigem und falschem Passwort, gesperrtes Konto, Session und Abmeldung |
| `FinanceServiceTest` | 5 | Gewinn, Verlust, Ergebnis null, Cent-Genauigkeit, Rundung |
| `BusinessPlanServiceTest` | 3 | Anlegen und Fortsetzen, Mitarbeiter und Kosten ändern und löschen, ungültige Eingaben |
| `ApiJsContractTest` | 3 | jede Funktion in `api.js` hat einen Endpunkt und umgekehrt; Feldnamen stimmen überein |
| `StatusControllerTest`, `StartKlarApplicationTests` | 2 | Statusendpunkt, Start der Anwendung |
| **Gesamt** | **31** | alle grün (GitHub Actions, 07.12.2026) |

Noch nicht vorhanden: Test zur Datenhaltung nach Neustart (NFA-15), manuelle Tests in Chrome, Firefox und Edge (NFA-06) mit Testprotokoll.

---

## 5. Entscheidungen

| Thema | Entscheidung |
| --- | --- |
| Schnittstelle | `backend/MVP-API.md` ist die verbindliche Beschreibung der API; `api.js` wird automatisch dagegen geprüft. |
| Anmeldung | Über eine HTTP-Session (die Anwendung ist für den lokalen Betrieb vorgesehen und wird vom Backend ausgeliefert); Passwörter mit BCrypt. |
| Rollen | Gespeichert werden nur „Nutzer“ und „Admin“; „Gast“ bedeutet „nicht angemeldet“. Ein Konto kann gesperrt werden (Status `LOCKED`). |
| Datenschutz | Für das Konto nur Name, E-Mail und Passwort; nur ein technisch notwendiges Session-Cookie, daher kein Cookie-Banner. |
| Admin-Bereich | Wird erst nach Anmeldung und Zuordnung der Pläne zu Nutzern umgesetzt; Admins sehen keine Planinhalte. |

---

## 6. Offene Punkte für Sprint 3

| Punkt | Bezug |
| --- | --- |
| Seitenstruktur endgültig festlegen; alte Seiten `unternehmensdaten.html`, `kosten-umsatz.html`, `businessplan.html` ersetzen oder entfernen | S2-01 |
| Übersicht, Kapitel-Seite und Finanzen an das Backend anbinden; Fehlermeldungen anzeigen | S2-03 bis S2-06, Issues #52, #53, #39 |
| Ablauf eines Businessplans klären: FA-03 verlangt fünf Kapitel; Vorschlag „Unternehmensdaten → Kapitel → Finanzen → Ergebnis“ | Planning Sprint 3 |
| Registrierung und Anmeldung im Frontend anbinden; Profilseite mit „Konto löschen“ (FA-26) | Issues #72, #73 |
| Jeder Businessplan gehört genau einem Nutzer (NFA-14) | Admin-Konzept, Schritt 1 |
| Persistenz-Test (NFA-15), Testprotokoll mit Browser-Tests | S2-08, S2-13 |
| Datenschutzerklärung als Seite `datenschutz.html` einbauen | Issue #48 |
| PR #80 (Admin-Bereich) prüfen und zusammenführen | S2-Z7 |
| Protokolle: Stakeholder-Gespräch (Sprint 1), Review und Retrospektive | S2-14, S2-16 |

---

## 7. Sprint Review und Retrospektive (10.12.2026)

Die Ergebnisse von Review und Retrospektive sowie die Vereinbarungen für Sprint 3 werden nach dem Termin am 10.12.2026 hier ergänzt.

---

## 8. Screenshots der Anwendung

### Startseite
![Startseite](Screenshots/Startseite.png)

### Profilseite
![Profilseite](Screenshots/Profilseite.png)

### Businessplan – Unternehmensprofil
![Businessplan Unternehmensprofil](Screenshots/04_Businessplan_Unternehmensprofil.png)

### Businessplan – Finanzergebnisse
![Businessplan Finanzergebnisse](Screenshots/05_Businessplan_Finanzergebnisse.png)

---

## Korrekturen

| Datum | Bearbeitet von | Änderung |
| --- | --- | --- |
| 09.12.2026 | Nazar Chuprii | Fassung von Youssef ergänzt: Ergebnisse aller Teams, Tests, Entscheidungen, Admin-Konzept und offene Punkte; Bildpfade korrigiert; Statussymbole durch Text ersetzt |
