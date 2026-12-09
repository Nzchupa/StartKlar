# Sprintplan – Sprint 2

**StartKlar – Businessplantool** · Gruppe 5 · Einführung in die Informatik I · Hochschule Mittweida · WS 2026/27
Sprint 2 · Version 1.1 · Stand: 09.12.2026 · Sprint läuft bis 10.12.2026

| | |
| --- | --- |
| **Zeitraum** | Fr 27.11.2026 – Do 10.12.2026 (2 Wochen) |
| **Sprint Planning** | Do 26.11.2026 nach der MVP-Vorstellung |
| **Sprint Review & Retrospektive** | Do 10.12.2026 nach dem Gruppencoaching |
| **Board** | GitHub Issues, Milestone „Sprint 2“ |

| Version | Datum | Änderung |
| --- | --- | --- |
| 0.1 | 20.11.2026 | Entwurf für das Sprint Planning |
| 1.0 | 26.11.2026 | Im Sprint Planning bestätigt; neue Aufgabenverteilung (Schwerpunkt Frontend-Anbindung und Stakeholderanalyse). Beim Hochladen wurde die Datei nach S2-04 abgeschnitten. |
| 1.1 | 09.12.2026 | Vollständiger Stand von 26.11. wiederhergestellt; Status aller Aufgaben, zusätzlich erledigte Aufgaben und Dokumente des Sprints ergänzt |

---

## 1. Sprint-Ziel

> **Am 10.12. läuft der MVP vollständig im Browser: Ein Nutzer legt einen Businessplan mit Branche an, füllt die fünf Kapitel mit Hilfetexten aus, trägt Mitarbeiter und Kosten ein und sieht Gewinn bzw. Verlust. Alle Seiten sind an das Backend angebunden, die Daten bleiben nach einem Neustart erhalten. Außerdem stellen wir am 10.12. die Stakeholderanalyse vor.**

**Zwischenstand 09.12.:** Das Sprint-Ziel ist nur teilweise erreicht. Das Backend ist fertig und getestet, `api.js` enthält alle Funktionen, und zusätzlich sind Registrierung und Anmeldung im Backend umgesetzt. Die Frontend-Seiten sind aber noch nicht an das Backend angebunden: Übersicht, Kapitel-Seite und Finanzen arbeiten weiterhin mit Beispieldaten. Die Stakeholderanalyse liegt als Dokument vor, die Präsentation fehlt noch.

Die drei Fragen des Sprint Plannings:

- **Warum ist der Sprint wichtig?** Das MVP-Backend (REST-API, Datenbank, Berechnungen) ist seit Ende Sprint 1 fertig (PR #58). Das Frontend ist aber noch ein statischer Klick-Entwurf. Erst wenn beide verbunden sind, haben wir eine echte Anwendung, auf der alle weiteren Sprints aufbauen.
- **Was müssen wir tun?** Seitenstruktur festlegen, `api.js` ausbauen, Frontend-Seiten an das Backend anbinden, Design vereinheitlichen, testen und die Stakeholderanalyse erarbeiten.
- **Wie erledigen wir es?** Der Schwerpunkt liegt auf dem Frontend. Das Backend-Team unterstützt bei der Anbindung und sichert das Backend mit Tests ab. Jede Aufgabe ist ein Issue, pro Aufgabe ein eigener Branch, jeder Pull Request wird von einer anderen Person geprüft.

---

## 2. Ausgangslage (Ende Sprint 1)

Bereits auf `main` vorhanden (PR #58, #59):

| Bereich | Stand |
| --- | --- |
| Model-Klassen | `BusinessPlan`, `Chapter`, `Industry` (5 Branchen), `Employee`, `CostItem` mit JavaDoc, Geldbeträge als `BigDecimal` |
| Datenspeicherung | H2-Datenbank (Datei unter `~/.startklar/`), Spring Data JPA |
| Endpunkte | Pläne, Kapitel, zuletzt bearbeitetes Kapitel, Mitarbeiter, Kosten, Umsatz, Finanzübersicht – dokumentiert in `backend/MVP-API.md` |
| Berechnung | `FinanceService` (Gewinn/Verlust, zwei Nachkommastellen) |
| Fehlerbehandlung | `GlobalExceptionHandler`, 400/404 mit deutscher Meldung |
| Frontend | Klick-Prototyp (statische Seiten), Design-System-CSS, `api.js` mit Grundfunktion `request()`, Login/Registrierung als Prototyp |

---

## 3. MVP-Anforderungen in diesem Sprint

| ID | Anforderung | Backend | Frontend | Stand 09.12. |
| --- | --- | --- | --- | --- |
| FA-02 | Businessplan anlegen | erledigt | S2-04 | nicht erledigt: Frontend nicht angebunden |
| FA-03 | Schrittweise durch die fünf Kapitel führen | erledigt | S2-05 | nicht erledigt: Kapitel-Seite fehlt |
| FA-04 | Daten speichern und später fortsetzen | erledigt | S2-05 | nicht erledigt: Kapitel-Seite fehlt |
| FA-05 | Hilfetexte und Beispiele pro Kapitel | erledigt | S2-05 | nicht erledigt: Kapitel-Seite fehlt |
| FA-10 | Branche auswählen | erledigt | S2-04 | nicht erledigt: Frontend nicht angebunden |
| FA-11 | Vorlage mit allen Gliederungspunkten | erledigt | S2-05 | nicht erledigt: Kapitel-Seite fehlt |
| FA-14 | Gewinn und Verlust berechnen | erledigt | S2-06 | nicht erledigt: Finanzen-Seite mit Beispieldaten |
| FA-16 | Mitarbeiter und Kosten eintragen | erledigt | S2-06 | nicht erledigt: Finanzen-Seite mit Beispieldaten |
| NFA-09 | Verständliche Fehlermeldungen | erledigt | S2-03 (Anzeige im Frontend) | teilweise erledigt: in `api.js` vorbereitet |
| NFA-15 | Daten bleiben nach Neustart erhalten | umgesetzt, Test fehlt → S2-08 | – | teilweise erledigt: Test fehlt |
| NFA-16 | Geldbeträge auf zwei Nachkommastellen genau | erledigt | S2-06 (Anzeige) | teilweise erledigt: nur im Backend |

Nicht in Sprint 2: Login (FA-01), PDF-Export (FA-08, FA-19), Fortschrittsanzeige (FA-06). Der vorhandene Login-Prototyp bleibt unverändert und wird nicht angebunden. Diese Punkte werden im Planning von Sprint 3 neu bewertet. (Registrierung und Anmeldung wurden im Backend trotzdem schon umgesetzt, siehe S2-Z1.)

---

## 4. Wichtige Termine

| Datum | Was | Status |
| --- | --- | --- |
| Do 26.11. | Sprint Planning: Plan bestätigen, Aufgaben verteilen | durchgeführt |
| Di 01.12. | **Teamfrist:** Seitenstruktur festgelegt, `api.js` mit allen Funktionen fertig | teilweise erledigt: `api.js` am 04.12. fertig, Seitenstruktur offen |
| Fr 04.12. | Übersicht und „Plan anlegen“ angebunden, Kapitel-Seite im Grundgerüst | nicht erledigt |
| Di 08.12. | Alle Seiten an das Backend angebunden, Testphase beginnt | nicht erledigt |
| Mi 09.12. | Fehler aus den Tests behoben, Stand auf `main`; Präsentation Stakeholderanalyse in Nextcloud | nicht erledigt: Präsentation fehlt |
| **Do 10.12.** | **Stakeholderanalyse · Sprint Review** · danach Retrospektive, Planning Sprint 3 | steht noch an |
| Do 17.12. | Ausblick: Zwischenpräsentation (Sprint 3) | steht noch an |

---

## 5. Sprint Backlog mit Status

Priorität nach MoSCoW: **M** = Must, **S** = Should, **C** = Could. Aufwand = geschätzte Gesamtstunden.

Status: erledigt · teilweise erledigt · nicht erledigt · steht noch an

### Gemeinsam

| ID | Aufgabe | Ergebnis / Akzeptanzkriterium | Prio | Aufwand | Vorschlag | Fällig | Status | Nachweis |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| S2-01 | Seitenstruktur und API abstimmen | Festgelegt, welche Seiten bleiben: Übersicht, Kapitel-Seite, Finanzen. `unternehmensdaten.html`, `kosten-umsatz.html` und `businessplan.html` werden ersetzt oder entfernt. `backend/MVP-API.md` von beiden Teams gelesen und bestätigt; Link im `backend/README.md` | M | 2 h | Leon + Ali | 01.12. | teilweise erledigt | API in `backend/MVP-API.md` festgelegt und automatisch mit `api.js` abgeglichen (PR #69). Die Seitenstruktur ist nicht entschieden: die drei alten Seiten bestehen weiter, `unternehmen.html` und `profil.html` kamen dazu. Issue #21 offen. |

### Frontend

| ID | Aufgabe | Ergebnis / Akzeptanzkriterium | Prio | Aufwand | Vorschlag | Fällig | Status | Nachweis |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| S2-02 | `api.js` erweitern | Eine Funktion pro Endpunkt aus `MVP-API.md`; kein `fetch()` außerhalb von `api.js` | M | 3 h | Mohamad | 01.12. | erledigt | Funktionen für alle Endpunkte einschließlich Anmeldung, PR #69 (04.12.), Test `ApiJsContractTest`, Issue #51 |
| S2-03 | Fehleranzeige im Frontend | Meldungen aus `{"message": ...}` werden verständlich angezeigt; `response.ok` wird überall geprüft | S | 2 h | Mohamad | 08.12. | teilweise erledigt | `Api.request()` prüft `response.ok` und liefert die deutsche Meldung (PR #69). Angezeigt wird sie noch auf keiner Seite. |
| S2-04 | Übersicht und „Plan anlegen“ | Neuer Plan mit Name und Branche (Auswahl aus `/api/industries`) erscheint in der Übersicht; Klick öffnet den Plan beim zuletzt bearbeiteten Kapitel | M | 4 h | Ali | 04.12. | nicht erledigt | Issue #52 ist geschlossen, aber keine Seite lädt Pläne aus dem Backend; `unternehmen.html` zeigt fest „0 Businesspläne“. |
| S2-05 | Kapitel-Seite mit Navigation und Hilfetexten | 5 Kapitel mit „Weiter“/„Zurück“; Inhalt wird beim Wechsel gespeichert, danach `last-chapter` gesetzt; Eingaben bleiben nach Neuladen erhalten; pro Kapitel Hilfetext und Beispiel aus dem Backend | M | 6 h | Youssef + Leon | 08.12. | nicht erledigt | Seite existiert noch nicht, Issue #39 offen |
| S2-06 | Finanzen-Seite anbinden | `finanzen.html` (ersetzt `kosten-umsatz.html`): Umsatz, Mitarbeiter und Kosten eintragen, ändern, löschen; Summen und Gewinn/Verlust kommen aus `finances` und aktualisieren sich sofort; Beträge mit zwei Nachkommastellen, Zeitraum „pro Monat“ sichtbar | M | 5 h | Ali + Mohamad | 08.12. | nicht erledigt | Issue #53 ist geschlossen, `finanzen.html` bindet `api.js` aber nicht ein und arbeitet mit Beispieldaten. |
| S2-07 | Design vereinheitlichen | Farben und Bausteine nur in `variables.css` und `components.css`; keine festen Farbwerte in HTML-Dateien; Kontrast mind. 4,5:1 | S | 3 h | Youssef | 08.12. | teilweise erledigt | Farbvariablen und Kontraste (PR #67, 03.12.), Inline-Styles aus `businessplan.html` entfernt (PR #81, 09.12.), Issue #38. Feste Farben noch in `unternehmensdaten.html`, `kosten-umsatz.html` und zweimal in `layout.css`. |

### Backend

| ID | Aufgabe | Ergebnis / Akzeptanzkriterium | Prio | Aufwand | Vorschlag | Fällig | Status | Nachweis |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| S2-08 | Test: Daten nach Neustart erhalten | Automatischer Test mit Datei-Datenbank: Plan speichern, Kontext neu starten, Plan wieder laden (NFA-15) | M | 3 h | Nazar | 04.12. | nicht erledigt | Kein solcher Test in `backend/src/test` |
| S2-09 | Testabdeckung Backend erhöhen | Tests für Mitarbeiter, Kosten, Umsatz, Kapitel und Fehlerfälle; `mvnw test` grün | S | 4 h | Leon | 08.12. | erledigt | PR #65 und #66 (02.12.), Issues #33, #34; 31 Tests auf `main`, GitHub Actions grün (07.12.) |
| S2-10 | Backend-Doku aktualisieren | `backend/README.md`: Endpunkt-Tabelle verweist auf `MVP-API.md`, Datenbank (H2, Speicherort, `STARTKLAR_DB_PATH`) erklärt | S | 1 h | Mohamad | 04.12. | teilweise erledigt | Anmeldung im `backend/README.md` dokumentiert (PR #79); Datenbank in `MVP-API.md` beschrieben. Der Verweis vom README auf `MVP-API.md` fehlt. |

### Stakeholderanalyse

| ID | Aufgabe | Ergebnis / Akzeptanzkriterium | Prio | Aufwand | Vorschlag | Fällig | Status | Nachweis |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| S2-11 | Stakeholderanalyse erarbeiten | Stakeholder identifiziert, Interessen und Einfluss bewertet (z. B. Einfluss-Interesse-Matrix), Maßnahmen je Stakeholder; Dokument in `docs/Sprint 2/` | M | 4 h | Nazar + Maximilian | 08.12. | erledigt | Erste Fassung `docs/Stakeholder Analyse.docx` (Maximilian, 02.12.), überarbeitet als `docs/Sprint 2/Stakeholderanalyse.md` v1.0 (09.12.) |
| S2-12 | Präsentation Stakeholderanalyse (10.12.) | Präsentation fertig, jede/r kennt seinen Teil, Probedurchlauf gemacht, in Nextcloud | M | 4 h | Maximilian + Nazar | 09.12. | nicht erledigt | Noch keine Präsentation im Repository |

### Qualität und Organisation

| ID | Aufgabe | Ergebnis / Akzeptanzkriterium | Prio | Aufwand | Vorschlag | Fällig | Status | Nachweis |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| S2-13 | MVP testen | Testfälle aus den Akzeptanzkriterien und dem Testablauf in `MVP-API.md`; Durchlauf in Chrome, Firefox und Edge (NFA-06); Testprotokoll in `docs/Sprint 2/`; Fehler als Issues | M | 5 h | Maximilian | 09.12. | nicht erledigt | Kein Testprotokoll; Issues #43 bis #46 offen. Die automatischen Backend-Tests laufen (siehe S2-09). |
| S2-14 | Offene Punkte aus Sprint 1 | Falls noch nicht erledigt: Protokoll Stakeholder-Gespräch, Retrospektive Sprint 1 und Wireframes im Repo bzw. in der Nextcloud | M | 1 h | Nazar | 01.12. | teilweise erledigt | Dokumentation Sprint 1 fertig (PR #81, überarbeitet 09.12.); Protokolle Stakeholder-Gespräch und Retrospektive fehlen weiterhin |
| S2-15 | Dokumentation Sprint 2 | Ergebnisse, Entscheidungen und offene Punkte in `docs/Sprint 2/Dokumentation_Sprint_2.md`; in Nextcloud | M | 2 h | Nazar + Youssef | 10.12. | teilweise erledigt | Stand 09.12. (Version 1.0), Issue #41; Ergebnisse von Review und Retrospektive folgen am 10.12. |
| S2-16 | Sprint Review, Retrospektive, Planning Sprint 3 | Protokoll mit konkreten Vereinbarungen für Sprint 3 | M | 1,5 h p. P. | alle | 10.12. | steht noch an | Issue #49 |

**Zusammenfassung:** 3 von 16 Aufgaben erledigt, 6 teilweise, 6 nicht erledigt, 1 steht noch an (Stand 09.12.).

### Zusätzlich erledigte Aufgaben (nicht im ursprünglichen Plan)

| ID | Aufgabe | Verantwortlich | Status | Nachweis |
| --- | --- | --- | --- | --- |
| S2-Z1 | Registrierung und Anmeldung im Backend (Session, BCrypt, Demo-Nutzer) | Mohamad | erledigt | PR #79 (07.12.), 8 Tests in `AuthControllerTest`; Issue #71 noch offen, Frontend-Anbindung in Issue #72 |
| S2-Z2 | UML-Klassendiagramm der Model-Klassen | Mohamad | erledigt | PR #78 (07.12.), am 09.12. an den Code angepasst (Version 1.1); Issue #26 noch offen |
| S2-Z3 | Startseite, Footer und rechtliche Platzhalterseiten | Youssef | erledigt | PR #67 (03.12.), Issue #62 |
| S2-Z4 | Seiten „Mein Unternehmen“ und „Mein Profil“ (Oberfläche ohne Backend) | Youssef | erledigt | PR #81 (09.12.) |
| S2-Z5 | Automatischer Abgleich von `api.js` und Backend in GitHub Actions | Nazar | erledigt | PR #68 (03.12.) und #69 (04.12.) |
| S2-Z6 | Datenschutz-Recherche und Datenschutzerklärung | Maximilian | teilweise erledigt | `docs/DSGVO.docx` (08.12.), überarbeitet als `docs/Sprint 2/Datenschutzkonzept.md` v1.0; Issues #47, #48. Die Seite `datenschutz.html` ist noch ein Platzhalter. |
| S2-Z7 | Admin-Bereich: Anforderungen FA-22 bis FA-33, Benutzerrollen v0.2, Prototyp, Backend | Nazar | teilweise erledigt | PR #80 offen (in Review) |
| S2-Z8 | Stakeholderanalyse für die andere Gruppe | Maximilian | erledigt | Issue #15 (08.12.); Dokument nicht im Repository |

---

## 6. Dokumente des Sprints

| Dokument | Datei im Repository | Version | Aufgabe | Datei im Abgabeordner (MiCloud) |
| --- | --- | --- | --- | --- |
| Sprintplan Sprint 2 | `docs/Sprint 2/Sprintplan_Sprint_2.md` | 1.1 | – | `S2-00_Sprintplan_Sprint_2_v1.1.docx` |
| API-Dokumentation | `backend/MVP-API.md` | Stand 07.12. | S2-01, S2-10 | `S2-01_API-Dokumentation_07.12.docx` |
| Stakeholderanalyse | `docs/Sprint 2/Stakeholderanalyse.md` | 1.0 | S2-11 | `S2-11_Stakeholderanalyse_v1.0.docx` |
| Dokumentation Sprint 2 | `docs/Sprint 2/Dokumentation_Sprint_2.md` | 1.0 | S2-15 | `S2-15_Dokumentation_Sprint_2_v1.0.docx` |
| UML-Klassendiagramm | `docs/Sprint 2/UML-Klassendiagramm.puml/.png` | 1.1 | S2-Z2 | `S2-Z2_UML-Klassendiagramm_v1.1.png` |
| Datenschutzkonzept und Datenschutzerklärung | `docs/Sprint 2/Datenschutzkonzept.md` | 1.0 | S2-Z6 | `S2-Z6_Datenschutzkonzept_v1.0.docx` |
| Anforderungsdokument | `docs/Sprint 1/anforderungen/Anforderungen.md` (PR #80) | 0.3 | S2-Z7 | `S2-Z7_Anforderungsdokument_v0.3.docx` |
| Benutzerrollen und Berechtigungen | `docs/Sprint 1/Benutzerrollen.md` (PR #80) | 0.2 | S2-Z7 | `S2-Z7_Benutzerrollen_v0.2.docx` |
| Prototyp Admin-Bereich | `docs/Design/Admin-Prototyp.html` (PR #80) | 04.12. | S2-Z7 | `S2-Z7_Admin-Prototyp.html` |
| Use-Case-Diagramm mit Gast, Nutzer und Admin | `docs/Sprint 2/Use-Case-Diagramm.puml/.png` | 0.2 | S2-Z7 | `S2-Z7_Use-Case-Diagramm_v0.2.png` |

Noch nicht vorhanden: Präsentation Stakeholderanalyse (S2-12), Testprotokoll (S2-13), Protokoll Review und Retrospektive (S2-16).

---

## 7. Definition of Done

Eine Aufgabe ist erst **fertig**, wenn:

- [ ] das Ergebnis über einen eigenen Branch und Pull Request in `main` gelangt ist,
- [ ] mindestens eine andere Person den Pull Request geprüft hat,
- [ ] das Akzeptanzkriterium aus der Tabelle erfüllt ist,
- [ ] `mvnw test` ohne Fehler durchläuft (GitHub Actions grün),
- [ ] öffentliche Klassen und Methoden JavaDoc haben (NFA-07),
- [ ] neue oder geänderte Endpunkte in `backend/MVP-API.md` eingetragen sind,
- [ ] Frontend-Seiten nur über `api.js` mit dem Backend sprechen,
- [ ] mit KI erstellter Code von der Person selbst erklärt werden kann,
- [ ] die Arbeitszeit in der eigenen Zeiterfassung eingetragen ist,
- [ ] das Issue geschlossen ist (`Closes #…` im Pull Request).

---

## 8. Meetings im Sprint

| Meeting | Wann | Inhalt |
| --- | --- | --- |
| Sprint Planning | 26.11. | Ziel bestätigen, Aufwände schätzen, Aufgaben verteilen |
| Abstimmung Seitenstruktur/API | bis 01.12. | Backend- und Frontend-Team bestätigen Seiten und Endpunkte gemeinsam |
| Kurz-Check-in | Mo + Mi, 15 Min. (Discord oder WhatsApp) | Was habe ich gemacht? Was mache ich als Nächstes? Was blockiert mich? |
| Probedurchlauf Stakeholderanalyse | 09.12. | Präsentation einmal komplett durchsprechen |
| Sprint Review | 10.12. | Lauffähige Anwendung vorführen, Feedback sammeln |
| Retrospektive | 10.12. | Was lief gut? Was war schwierig? Was machen wir in Sprint 3 anders? |

---

## 9. Teams im Sprint

| Team | Mitglieder | Schwerpunkt |
| --- | --- | --- |
| Frontend | Ali, Youssef | Seiten, Anbindung, Design |
| Backend & Anbindung | Leon, Mohamad | `api.js`, Unterstützung bei der Anbindung, Backend-Tests, Backend-Doku |
| Qualität, Organisation & Stakeholder | Maximilian, Nazar | Tests, Stakeholderanalyse, Dokumentation, Reviews, Persistenz-Test |

Das Backend ist weitgehend fertig. Deshalb arbeiten Leon und Mohamad in Sprint 2 hauptsächlich an der Anbindung im Frontend mit. Wer mit seinen Aufgaben fertig ist, übernimmt offene Issues aus dem anderen Team.

---

## 10. Risiken

| Risiko | Gegenmaßnahme | Eingetreten? |
| --- | --- | --- |
| Frontend wird nicht rechtzeitig fertig | Backend-Team arbeitet an der Anbindung mit (Pair-Programming); bei Zeitmangel S2-03 und S2-07 nach Sprint 3 verschieben | Ja: Übersicht, Kapitel-Seite und Finanzen sind nicht angebunden |
| Uneinigkeit über die Seitenstruktur | Entscheidung spätestens bis 01.12. (S2-01), danach keine neuen Seiten ohne Absprache | Ja: keine Entscheidung, zwei neue Seiten ohne Anbindung |
| Stakeholderanalyse kommt neben der Entwicklung zu kurz | Eigene Verantwortliche (S2-11, S2-12), Probedurchlauf am 09.12. | Teilweise: Dokument fertig, Präsentation fehlt |
| Neue Teammitglieder brauchen Einarbeitung | READMEs, `MVP-API.md` und `package-info.java` lesen; bei Fragen im Check-in melden; Pair-Programming | Nein: Mohamad hat die Anmeldung im Backend umgesetzt |
| Merge-Konflikte | Kleine Branches pro Aufgabe, häufig `main` in den eigenen Branch holen | – |
| Git-Probleme durch OneDrive-Sync | Repository außerhalb von OneDrive klonen (z. B. `C:\dev\StartKlar`) | – |

---

## Korrekturen

| Datum | Bearbeitet von | Änderung |
| --- | --- | --- |
| 09.12.2026 | Nazar Chuprii | Vollständigen Stand vom 26.11.2026 wiederhergestellt (Datei war nach S2-04 abgeschnitten); Status aller Aufgaben mit Nachweis, zusätzliche Aufgaben S2-Z1 bis S2-Z8 und Dokumentenliste ergänzt; Statussymbole durch Text ersetzt |
