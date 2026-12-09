# Sprintplan – Sprint 1

**StartKlar – Businessplantool** · Gruppe 5 · Einführung in die Informatik I · Hochschule Mittweida · WS 2026/27
Sprint 1 · Version 1.0 · Stand: 09.12.2026 · Sprint abgeschlossen am 26.11.2026

| | |
| --- | --- |
| **Zeitraum** | Fr 13.11.2026 – Do 26.11.2026 (2 Wochen) |
| **Sprint Planning** | So 15.11.2026 |
| **Sprint Review & Retrospektive** | Do 19.11.2026 Gruppencoaching (Zwischenstand); Do 26.11.2026 nach dem Gruppencoaching |
| **Board** | GitHub Issues, Milestone „Sprint 1“ (17 Issues, alle geschlossen) |

| Version | Datum | Änderung |
| --- | --- | --- |
| 0.1 | 14.11.2026 | Entwurf für das Sprint Planning |
| 1.0 | 09.12.2026 | Abschlussstand: Status aller Aufgaben, zusätzlich erledigte Aufgaben und Dokumente des Sprints ergänzt |

---

## 1. Sprint-Ziel

> **Am 19.11. stellen wir einen vollständigen, priorisierten Anforderungskatalog mit Use-Case-Diagramm vor. Bis 26.11. ist der MVP-Umfang mit dem Stakeholder abgestimmt und wir zeigen einen ersten Prototyp (Klick-Entwurf + lauffähiges Projektgerüst).**

**Ergebnis:** Das Sprint-Ziel ist erreicht. Der Anforderungskatalog (Version 0.2) mit Use-Case-Diagramm wurde am 19.11. vorgestellt. Am 26.11. haben wir den MVP-Umfang, den klickbaren Entwurf und das lauffähige Projektgerüst gezeigt. Zusätzlich war zum 26.11. bereits das MVP-Backend mit REST-API, Datenbank und Gewinn-/Verlustberechnung fertig (PR #58). Offen geblieben sind die Protokolle zum Stakeholder-Gespräch und zum Sprint Review (siehe Abschnitt 3).

Die drei Fragen des Sprint Plannings (VL3):

- **Warum ist der Sprint wichtig?** Ohne abgestimmte Anforderungen bauen wir am Bedarf vorbei. Der Katalog ist Prüfungsleistung (19.11.) und Grundlage für alle weiteren Sprints.
- **Was müssen wir tun?** Anforderungen bereinigen, prüfbar machen, nach MoSCoW priorisieren, MVP abgrenzen, präsentieren, mit dem Stakeholder verhandeln, Prototyp vorbereiten.
- **Wie erledigen wir es?** Jede Aufgabe wird ein GitHub-Issue. Jede/r wählt Aufgaben selbst (unabhängig von der Rolle), arbeitet in einem eigenen Branch und öffnet einen Pull Request.

---

## 2. Wichtige Termine

| Datum | Was | Status |
| --- | --- | --- |
| So 15.11. | Sprint Planning: Plan bestätigen, Aufgaben verteilen | durchgeführt |
| Di 17.11. | **Teamfrist:** Anforderungskatalog und Use-Case-Diagramm fertig | erledigt: Anforderungen v0.2 (16.11.), Use-Case-Diagramm v0.1 (17.11.) |
| Mi 18.11. | Präsentation fertig, Probedurchlauf, Upload in Nextcloud | erledigt: Präsentation fertig |
| **Do 19.11.** | **Präsentation Anforderungsanalyse (10–15 Min.)** | durchgeführt |
| 19.–26.11. | Verhandlung mit dem Stakeholder (10–15 Min.) | teilweise erledigt: Unterlagen am 25.11. erstellt, Protokoll fehlt |
| Di 24.11. | Projektgerüst und Wireframes fertig | erledigt: Projektgerüst 20.11., Klick-Entwurf 21.11. |
| Mi 25.11. | MVP-Präsentation fertig, Upload in Nextcloud | erledigt: Präsentation fertig |
| **Do 26.11.** | **Vorstellung MVP** · danach Review, Retrospektive, Planning Sprint 2 | durchgeführt, Sprintplan Sprint 2 bestätigt |

---

## 3. Sprint Backlog mit Status

Priorität nach MoSCoW: **M** = Must, **S** = Should, **C** = Could. Aufwand = geschätzte Gesamtstunden. Die IDs S1-04 und S1-05 sind nicht vergeben.

Status: erledigt · teilweise erledigt · nicht erledigt

| ID | Aufgabe | Ergebnis / Akzeptanzkriterium | Prio | Aufwand | Vorschlag | Fällig | Status | Nachweis |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| S1-01 | Problemstellung, Zielsetzung, Zielgruppe finalisieren | Entwurf `Problemstellung_und_Zielgruppe.md` vom Team gelesen und freigegeben | M | 2 h | Nazar + Review alle | 16.11. | erledigt | `Problemstellung_und_Zielgruppe.md` v1.0, PR #13 (16.11.) |
| S1-02 | Funktionale Anforderungen bereinigen und ergänzen | Akteur bei allen eingetragen, Aufgaben-/Checklisten-Funktion ergänzt, mind. 10 FA | M | 3 h | Maximilian | 17.11. | teilweise erledigt | 21 FA mit Akteur, Kategorie und Akzeptanzkriterium (`Anforderungen.md` v0.2), Issue #2. Die Checklisten-Funktion ist noch nicht als eigene FA aufgenommen. |
| S1-03 | Nichtfunktionale Anforderungen prüfbar formulieren | Mind. 5 NFA nach ISO 25010, jede messbar; Randbedingungen separat (R-xx) | M | 2 h | Leon | 17.11. | erledigt | NFA-01 bis NFA-19 nach ISO/IEC 25010, R-01 bis R-05, Issue #3 (19.11.) |
| S1-06 | MVP abgrenzen | Liste: welche Must-Anforderungen kommen in den ersten Prototyp, was nicht | M | 2 h | alle | 17.11. | erledigt | `Anforderungen.md` Abschnitt 6 und Spalte „MVP“ |
| S1-07 | Use-Case-Diagramm erstellen | Mind. ein zentraler Use Case als Diagramm, im Repo und in der Präsentation | M | 3 h | Nazar | 17.11. | erledigt | `Use-Case-Diagramm.puml/.png` v0.1 (17.11.), Issue #6 (19.11.) |
| S1-08 | Präsentation Anforderungsanalyse (19.11.) | 10–15 Min., jede/r trägt einen Teil vor, Probedurchlauf gemacht, in Nextcloud | M | 5 h | Youssef, Koordination Nazar | 18.11. | erledigt | `docs/Presentation/StartKlar_Sprint1.pptx`, Issue #10 (19.11.) |
| S1-09 | Stakeholder-Gespräch vorbereiten, führen, protokollieren | Termin vereinbart, Fragenliste, Protokoll im Repo | M | – | – | 25.11. | teilweise erledigt | Unterlagen `Stakeholder-Unterlagen_Sprint_1.md` (25.11.) mit offenen Fragen und Vorschlägen. Das Gesprächsprotokoll liegt nicht im Repository. |
| S1-10 | Technik festlegen und Projektgerüst anlegen | Entscheidung Frontend/Backend im README; Java-Projekt im Repo, startet lokal bei allen | S | 6 h | Leon + Nazar | 24.11. | erledigt | Technik im `README.md`, Projektgerüst PR #14 (20.11.), Testlauf mit GitHub Actions PR #18 (21.11.), Issue #7 (21.11.) |
| S1-11 | Wireframes der MVP-Screens | Start, Plan anlegen, Kapitel ausfüllen, Finanzen, Übersicht, Link im Repo | S | 6 h | Youssef + Leon | 24.11. | erledigt | Statt Figma als klickbarer HTML-Entwurf in `frontend/pages/` umgesetzt: PR #19 (21.11.), PR #60/#61 (25.11.); Design-System-CSS PR #56 (23.11.); Issue #9 (26.11.) |
| S1-12 | MVP-Präsentation (26.11.) | Abgestimmter MVP-Umfang + Prototyp gezeigt, in Nextcloud | M | 4 h | alle | 25.11. | erledigt | `docs/Presentation/StartKlar_MVP_Sprint1.pptx`, Issue #17 (26.11.) |
| S1-13 | Orga: Issues und README | Alle Aufgaben als Issues mit Milestone „Sprint 1“, README aktuell | M | 1 h | Nazar | 15.11. | erledigt | Milestone „Sprint 1“, README PR #13, Issue #8 (15.11.) |
| S1-14 | Sprint Review, Retrospektive, Planning Sprint 2 | Protokoll mit konkreten Vereinbarungen für Sprint 2 | M | 1,5 h p. P. | alle | 26.11. | teilweise erledigt | Review und Planning durchgeführt, Sprintplan Sprint 2 bestätigt (PR #57, 26.11.), Issue #25. Ergebnisse in `Dokumentation_Sprint_1.md`; ein eigenes Protokoll liegt nicht im Repository. |

### Zusätzlich erledigte Aufgaben (nicht im ursprünglichen Plan)

| ID | Aufgabe | Verantwortlich | Status | Nachweis |
| --- | --- | --- | --- | --- |
| S1-Z1 | Benutzerrollen und Rechtematrix (Gast, Nutzer, Admin) | Nazar, Maximilian, Leon | erledigt | `Benutzerrollen.md` v0.1 (23.11.), Issues #4 (19.11.) und #20 (26.11.) |
| S1-Z2 | Use Cases pro Rolle beschreiben | Maximilian | erledigt | `anforderungen/Use_Cases.md` v1.0 (Grundlage `Use Case FA.docx`), Issue #5 (23.11.) |
| S1-Z3 | MVP-Backend: REST-API, H2-Datenbank, Gewinn-/Verlustberechnung | Leon, Mohamad | erledigt | PR #58 und PR #59 (26.11.), Endpunkte in `backend/MVP-API.md` |
| S1-Z4 | Sprintplanung für das Semester und Sprint 2 planen | Nazar | erledigt | Issues #11 (21.11.) und #12 (26.11.), `docs/Sprint 2/Sprintplan_Sprint_2.md` |
| S1-Z5 | Einarbeitung der neuen Teammitglieder | Mohamad, Ali | erledigt | Issue #23 (26.11.) |
| S1-Z6 | Dokumentation Sprint 1 | Youssef | erledigt | `Dokumentation_Sprint_1.md` v1.0, Issue #24 |
## 3. Sprint Backlog

Priorität nach MoSCoW: **M** = Must, **S** = Should, **C** = Could. Aufwand = geschätzte Gesamtstunden. „Vorschlag“ ist nur ein Vorschlag – jede/r darf sich Aufgaben selbst nehmen.

| ID | Aufgabe | Ergebnis / Akzeptanzkriterium | Prio | Aufwand | Vorschlag | Fällig | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | 
| S1-01 | Problemstellung, Zielsetzung, Zielgruppe finalisieren | Entwurf `Problemstellung_und_Zielgruppe.md` vom Team gelesen und freigegeben | M | 2 h | Nazar + Review alle | 16.11. |
| S1-02 | Funktionale Anforderungen bereinigen und ergänzen | Akteur bei allen eingetragen, Aufgaben-/Checklisten-Funktion ergänzt, mind. 10 FA | M | 3 h | Maximilian | 17.11. |
| S1-03 | Nichtfunktionale Anforderungen prüfbar formulieren | Mind. 5 NFA nach ISO 25010, jede messbar (z. B. „8 von 10 Testpersonen …“); Randbedingungen separat (R-xx) | M | 2 h | Leon | 17.11. |
| S1-06 | MVP abgrenzen | Liste: welche Must-Anforderungen kommen in den ersten Prototyp, was nicht | M | 2 h | alle  | 17.11. |
| S1-07 | Use-Case-Diagramm erstellen | Mind. ein zentraler Use Case („Businessplan erstellen“) als Diagramm, im Repo und in der Präsentation | M | 3 h | Nazar | 17.11. |
| S1-08 | Präsentation Anforderungsanalyse (19.11.) | 10–15 Min., jede/r trägt einen Teil vor, Probedurchlauf gemacht, in Nextcloud | M | 5 h | Youssef, Koordination Nazar | 18.11. |
| S1-09 | Stakeholder-Gespräch vorbereiten, führen, protokollieren | Termin vereinbart, Fragenliste (siehe Abschnitt 5 im Problemstellungs-Dokument), Protokoll im Repo | M | 25.11. |
| S1-10 | Technik festlegen und Projektgerüst anlegen | Entscheidung Frontend/Backend im README; Java-Projekt im Repo, startet lokal bei allen | S | 6 h | Leon + Nazar | 24.11. |
| S1-11 | Wireframes der MVP-Screens | Start, Plan anlegen, Kapitel ausfüllen, Finanzen, Übersicht (z. B. Figma), Link im Repo | S | 6 h | Youssef && Leon | 24.11. |
| S1-12 | MVP-Präsentation (26.11.) | Abgestimmter MVP-Umfang + Prototyp gezeigt, in Nextcloud | M | 4 h | alle | 25.11. |
| S1-13 | Orga: Issues und README | Alle Aufgaben als Issues mit Milestone „Sprint 1“, README aktuell | M | 1 h | Nazar | 15.11. |
| S1-14 | Sprint Review, Retrospektive, Planning Sprint 2 | Protokoll mit konkreten Vereinbarungen für Sprint 2 | M | 1,5 h p. P. | alle | 26.11. |

---

## 4. Dokumente des Sprints

| Dokument | Datei im Repository | Version | Aufgabe | Datei im Abgabeordner (MiCloud) |
| --- | --- | --- | --- | --- |
| Sprintplan Sprint 1 | `docs/Sprint 1/Sprintplan_Sprint_1.md` | 1.0 | – | `S1-00_Sprintplan_Sprint_1_v1.0.docx` |
| Problemstellung, Zielsetzung und Zielgruppe | `docs/Sprint 1/Problemstellung_und_Zielgruppe.md` | 1.0 | S1-01 | `S1-01_Problemstellung_Zielsetzung_Zielgruppe_v1.0.docx` |
| Anforderungsdokument | `docs/Sprint 1/anforderungen/Anforderungen.md` | 0.2 | S1-02, S1-03, S1-06 | `S1-02_Anforderungsdokument_v0.2.docx` |
| Use-Case-Diagramm | `docs/Sprint 1/User-Case/Use-Case-Diagramm.png` | 0.1 | S1-07 | `S1-07_Use-Case-Diagramm_v0.1.png` |
| Präsentation Anforderungsanalyse | `docs/Presentation/StartKlar_Sprint1.pptx` | 19.11. | S1-08 | `S1-08_Praesentation_Anforderungsanalyse_19.11.pptx` |
| Unterlagen für das Stakeholder-Gespräch | `docs/Sprint 1/Stakeholder-Unterlagen_Sprint_1.md` | 1.0 | S1-09 | `S1-09_Stakeholder-Unterlagen_v1.0.docx` |
| Design-System und klickbarer Entwurf | `docs/Design/Designsystem_Sprint1.md` | 1.0 | S1-11 | `S1-11_Designsystem_v1.0.docx` |
| Präsentation MVP | `docs/Presentation/StartKlar_MVP_Sprint1.pptx` | 26.11. | S1-12 | `S1-12_Praesentation_MVP_26.11.pptx` |
| Dokumentation Sprint 1 | `docs/Sprint 1/Dokumentation_Sprint_1.md` | 1.0 | S1-14, S1-Z6 | `S1-14_Dokumentation_Sprint_1_v1.0.docx` |
| Benutzerrollen und Berechtigungen | `docs/Sprint 1/Benutzerrollen.md` | 0.1 | S1-Z1 | `S1-Z1_Benutzerrollen_v0.1.docx` |
| Use-Case-Beschreibungen | `docs/Sprint 1/anforderungen/Use_Cases.md` | 1.0 | S1-Z2 | `S1-Z2_Use-Case-Beschreibungen_v1.0.docx` |

Spätere Versionen des Anforderungsdokuments (ab 0.3) und der Benutzerrollen (ab 0.2) gehören zu Sprint 2.

---

## 5. Definition of Done

Eine Aufgabe ist erst **fertig**, wenn:

- [ ] das Ergebnis im Repository liegt (über Branch + Pull Request, nicht direkt auf `main`),
- [ ] mindestens eine andere Person den Pull Request geprüft hat,
- [ ] das Akzeptanzkriterium aus der Tabelle erfüllt ist,
- [ ] abgabepflichtige Dokumente zusätzlich in der Nextcloud liegen,
- [ ] die Arbeitszeit in der eigenen Zeiterfassung eingetragen ist,
- [ ] das Issue geschlossen ist (`Closes #…` im Pull Request).

---

## 6. Meetings im Sprint

| Meeting | Wann | Inhalt |
| --- | --- | --- |
| Sprint Planning | 15.11. | Ziel bestätigen, Aufwände schätzen, Aufgaben verteilen |
| Kurz-Check-in | Mo + Mi, 15 Min. (Discord oder WhatsApp) | Was habe ich gemacht? Was mache ich als Nächstes? Was blockiert mich? |
| Sprint Review | 26.11. | Was ist fertig? Feedback des Stakeholders einarbeiten |
| Retrospektive | 26.11. | Was lief gut? Was war schwierig? Was machen wir in Sprint 2 anders? → konkrete Vereinbarungen |

---

## 7. Rollen im Sprint

| Scrum-Rolle | Wer | Aufgabe |
| --- | --- | --- |
| Product Owner | im Planning festlegen | pflegt und priorisiert den Product Backlog, Ansprechpartner für den Stakeholder |
| Scrum Master | Nazar (Teamleitung) | organisiert Meetings und Board, räumt Hindernisse aus dem Weg |
| Entwicklungsteam | alle | schätzen, planen und erledigen die Aufgaben |

---

## 8. Risiken

| Risiko | Gegenmaßnahme | Eingetreten? |
| --- | --- | --- |
| Technikentscheidung zieht sich hin → kein Prototyp am 26.11. | Entscheidung spätestens im Check-in am 18.11. treffen; Wireframes als Plan B | Nein, Stack am 21.11. festgelegt |
| Stakeholder-Termin zu spät | Termin direkt nach dem 19.11. anfragen | Teilweise, Unterlagen erst am 25.11. fertig |
| Ausfall eines Teammitglieds | Puffer einplanen, Aufgaben im Check-in neu verteilen | Nein, das Team ist auf sechs Personen gewachsen |
| Anforderungen zu umfangreich | MVP klein halten, Rest als Should/Could in spätere Sprints | Nein, MVP auf 8 Must-Anforderungen begrenzt |

---

## Korrekturen

| Datum | Bearbeitet von | Änderung |
| --- | --- | --- |
| 09.12.2026 | Nazar Chuprii | Status aller Aufgaben mit Nachweis (Issues, Pull Requests, Dateien) ergänzt; zusätzlich erledigte Aufgaben S1-Z1 bis S1-Z6 und Dokumentenliste ergänzt; Statussymbole durch Text ersetzt |
