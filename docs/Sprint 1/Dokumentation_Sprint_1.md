# Dokumentation – Sprint 1

**StartKlar – Businessplantool** · Gruppe 5 · Einführung in die Informatik I · Hochschule Mittweida · WS 2026/27
Sprint 1 · Version 1.0 · Stand: 09.12.2026 · Sprint abgeschlossen am 26.11.2026

| | |
| --- | --- |
| **Zeitraum** | 13.11.2026 – 26.11.2026 |
| **Verantwortlich** | Youssef Al Khallaf (Issue #24), überarbeitet von Nazar Chuprii |
| **Grundlage** | [Sprintplan Sprint 1](Sprintplan_Sprint_1.md) (Version 1.0) |

| Version | Datum | Änderung |
| --- | --- | --- |
| 0.1 | 08.12.2026 | Erste Fassung (Youssef, Branch `feature/youssef-design`) |
| 1.0 | 09.12.2026 | Aufgaben mit Status und Nachweis, Entscheidungen und offene Punkte ergänzt |

---

## 1. Sprint-Ziel und Ergebnis

**Ziel:** Am 19.11. einen vollständigen, priorisierten Anforderungskatalog mit Use-Case-Diagramm vorstellen. Bis 26.11. den MVP-Umfang mit dem Stakeholder abstimmen und einen ersten Prototyp zeigen (Klick-Entwurf und lauffähiges Projektgerüst).

**Ergebnis:** Das Ziel ist erreicht. Von 12 geplanten Aufgaben sind 9 vollständig und 3 teilweise erledigt. Dazu kommen 6 Aufgaben, die nicht im Plan standen, darunter das MVP-Backend. Alle 17 Issues im Milestone „Sprint 1“ sind geschlossen.

---

## 2. Durchgeführte Arbeiten

### 2.1 Anforderungsanalyse

- Problemstellung, Zielsetzung und Zielgruppe mit Personas und Stakeholder-Überblick ausgearbeitet (S1-01).
- 21 funktionale Anforderungen (FA-01 bis FA-21) mit Akteur, Kategorie, Akzeptanzkriterium und MoSCoW-Priorität (S1-02).
- 19 nichtfunktionale Anforderungen (NFA-01 bis NFA-19) nach ISO/IEC 25010, jede mit prüfbarem Akzeptanzkriterium, sowie Rahmenbedingungen R-01 bis R-05 (S1-03).
- MVP-Umfang festgelegt (S1-06).
- Präsentation der Anforderungsanalyse am 19.11. (S1-08).

### 2.2 Benutzerrollen und Use Cases

- Rollenkonzept mit drei Rollen: **Gast** (ohne Konto, sieht nur Beispiele), **Nutzer** (Gründer/in, erstellt eigene Businesspläne) und **Admin** (verwaltet Konten und Inhalte, sieht keine Businesspläne). Dazu eine Rechtematrix und neue Anforderungen FA-22 bis FA-26 als Vorschlag (S1-Z1).
- 19 Use Cases mit Ablauf, Alternativen und Nachbedingung beschrieben (S1-Z2).
- Use-Case-Diagramm für den Akteur Gründer/in, MVP-Use-Cases farbig markiert (S1-07).

### 2.3 Technik und Projektgerüst

- Technologie-Stack festgelegt und im README dokumentiert (S1-10).
- Projektgerüst mit Spring Boot angelegt; das Frontend wird vom Backend ausgeliefert (PR #14).
- Automatischer Testlauf bei jedem Pull Request mit GitHub Actions (PR #18).
- Zusätzlich: MVP-Backend mit REST-API, H2-Datenbank und Gewinn-/Verlustberechnung fertiggestellt (PR #58, #59, S1-Z3).

### 2.4 Design und Prototyp

- Klickbarer Entwurf als HTML-Seiten statt Figma-Wireframes: Startseite, Unternehmensdaten, Kosten und Umsatz, Businessplan, Finanzen (PR #19, #60, #61; S1-11).
- Design-System mit vier CSS-Dateien (`variables.css`, `base.css`, `layout.css`, `components.css`, PR #56).
- Login und Registrierung als reiner Prototyp ohne Anbindung.

### 2.5 Stakeholder, Präsentationen und Organisation

- Unterlagen für das Stakeholder-Gespräch mit Stakeholderanalyse, Anforderungen, Use Cases und offenen Fragen erstellt (25.11., S1-09).
- MVP-Präsentation am 26.11. (S1-12).
- Alle Aufgaben als GitHub-Issues mit Milestone „Sprint 1“, Arbeit über eigene Branches und Pull Requests, README mit Anleitung (S1-13).
- Zwei neue Teammitglieder eingearbeitet (S1-Z5); Sprint 2 und die Sprints bis zum Semesterende geplant (S1-Z4).

---

## 3. Aufgaben im Überblick

| ID | Aufgabe | Status |
| --- | --- | --- |
| S1-01 | Problemstellung, Zielsetzung, Zielgruppe | erledigt |
| S1-02 | Funktionale Anforderungen | teilweise erledigt: Checklisten-Funktion fehlt als eigene FA |
| S1-03 | Nichtfunktionale Anforderungen | erledigt |
| S1-06 | MVP abgrenzen | erledigt |
| S1-07 | Use-Case-Diagramm | erledigt |
| S1-08 | Präsentation Anforderungsanalyse | erledigt |
| S1-09 | Stakeholder-Gespräch | teilweise erledigt: Unterlagen erstellt, Protokoll fehlt |
| S1-10 | Technik und Projektgerüst | erledigt |
| S1-11 | Wireframes / Klick-Entwurf | erledigt |
| S1-12 | MVP-Präsentation | erledigt |
| S1-13 | Issues und README | erledigt |
| S1-14 | Review, Retrospektive, Planning Sprint 2 | durchgeführt, kein eigenes Protokoll |
| S1-Z1 bis S1-Z6 | Zusätzliche Aufgaben | erledigt |

Nachweise (Issues, Pull Requests, Dateien) stehen im [Sprintplan Sprint 1](Sprintplan_Sprint_1.md#3-sprint-backlog-mit-status).

---

## 4. Entscheidungen

### 4.1 Technik

| Bereich | Entscheidung | Begründung |
| --- | --- | --- |
| Backend | Java 21, Spring Boot 4.1 | Java kennen alle aus dem Studium; Spring Boot liefert Webserver, REST und Datenbankzugriff ohne viel Konfiguration |
| Build | Maven über den Maven Wrapper (`mvnw`) | Niemand muss Maven installieren, alle bauen mit derselben Version |
| Datenbank | H2 als Datei (Spring Data JPA) | Läuft ohne eigenen Datenbankserver; Daten bleiben nach einem Neustart erhalten (NFA-15) |
| Frontend | HTML, CSS, JavaScript ohne Framework, vom Backend ausgeliefert | Geringe Einstiegshürde für Erstsemester, kein zusätzlicher Build-Schritt |
| Zusammenarbeit | Git, GitHub Issues, Pull Requests, GitHub Actions | Aufgaben, Code und Reviews an einem Ort; Tests laufen automatisch |

### 4.2 MVP-Umfang

Der MVP umfasst FA-02, FA-03, FA-04, FA-05, FA-10, FA-11, FA-14 und FA-16:
Plan anlegen → Branche wählen → Kapitel mit Hilfetexten ausfüllen → Kosten, Mitarbeiter und Umsätze eintragen → Gewinn/Verlust sehen → speichern und später weitermachen.

Nicht im MVP: Registrierung und Anmeldung (FA-01), Fortschrittsanzeige (FA-06), PDF-Export (FA-08, FA-19).

### 4.3 Rollen

- Jedes Konto hat genau eine Rolle (Nutzer oder Admin); „Gast“ bedeutet „nicht angemeldet“.
- Der Admin sieht keine Businesspläne, nur zusammengefasste Kennzahlen (Datensparsamkeit, DSGVO).
- Ein Gast kann keinen eigenen Plan anlegen, er sieht nur Beispiele.
- Der erste Admin wird beim ersten Start angelegt; über die Registrierung kann niemand Admin werden.

### 4.4 Branchen

Fünf Branchen für FA-10: Gastronomie, Handwerk, Dienstleistung, Freiberuf, Online-Handel.

---

## 5. Ergebnisse (Dokumente)

| Dokument | Version |
| --- | --- |
| [Sprintplan Sprint 1](Sprintplan_Sprint_1.md) | 1.0 |
| [Problemstellung, Zielsetzung und Zielgruppe](Problemstellung_und_Zielgruppe.md) | 1.0 |
| [Anforderungsdokument](anforderungen/Anforderungen.md) | 0.2 |
| [Use-Case-Beschreibungen](anforderungen/Use_Cases.md) | 1.0 |
| [Use-Case-Diagramm](User-Case/Use-Case-Diagramm.png) | 0.1 |
| [Benutzerrollen und Berechtigungen](Benutzerrollen.md) | 0.1 |
| [Unterlagen für das Stakeholder-Gespräch](Stakeholder-Unterlagen_Sprint_1.md) | 1.0 |
| [Design-System](../Design/Designsystem_Sprint1.md) | 1.0 |
| Präsentation Anforderungsanalyse (`docs/Presentation/StartKlar_Sprint1.pptx`) | 19.11.2026 |
| Präsentation MVP (`docs/Presentation/StartKlar_MVP_Sprint1.pptx`) | 26.11.2026 |

---

## 6. Offene Punkte

| Punkt | Weiter in |
| --- | --- |
| Gesprächsprotokoll mit dem Stakeholder nachreichen (S1-09) | Sprint 2 |
| Checklisten-Funktion als eigene funktionale Anforderung aufnehmen (S1-02) | Sprint 2 |
| FA-07/FA-14 und FA-08/FA-19 überschneiden sich; Vorschlag: FA-14 = Gewinn/Verlust, FA-07 = weitere Kennzahlen; FA-08 und FA-19 zusammenführen | Anforderungsdokument 0.3 |
| Rollen Gast und Admin in das Anforderungsdokument und das Use-Case-Diagramm übernehmen (FA-22 bis FA-26) | Anforderungsdokument 0.3 |
| Frontend an das MVP-Backend anbinden | Sprint 2 |
| Registrierung/Anmeldung, Fortschrittsanzeige, PDF-Export | Planning Sprint 3 |

---

## 7. Sprint Review und Retrospektive (26.11.2026)

**Review:** Vorgestellt wurden der abgestimmte MVP-Umfang, der klickbare Entwurf und das MVP-Backend. Der Klick-Entwurf ist noch nicht an das Backend angebunden; das ist der Schwerpunkt von Sprint 2.

**Retrospektive – Änderungen für Sprint 2 (festgehalten im Sprintplan Sprint 2):**

1. Die Definition of Done wird erweitert: `mvnw test` läuft ohne Fehler, öffentliche Klassen haben JavaDoc, neue Endpunkte stehen im `backend/README.md`, und mit KI erstellter Code muss von der Person selbst erklärt werden können.
2. Die API-Schnittstelle wird zuerst gemeinsam festgelegt, damit das Frontend nicht auf das Backend warten muss.
3. Kurze Check-ins am Montag und Mittwoch (15 Minuten) bleiben, kleine Branches pro Aufgabe gegen Merge-Konflikte.
4. Repository außerhalb von OneDrive klonen, weil die Synchronisierung Git-Probleme verursacht hat.

**Planning Sprint 2:** Sprint-Ziel und Aufgaben S2-01 bis S2-16 bestätigt (`docs/Sprint 2/Sprintplan_Sprint_2.md`).

---

## 8. Fazit

In Sprint 1 sind die fachlichen, organisatorischen und technischen Grundlagen für StartKlar entstanden: ein priorisierter Anforderungskatalog, Rollen und Use Cases, ein abgestimmter MVP-Umfang, ein klickbarer Entwurf und ein lauffähiges Backend. Der Sprint hat mehr geliefert als geplant. Nachzuholen sind vor allem die Protokolle. Sprint 2 baut darauf auf und verbindet Frontend und Backend zu einer echten Anwendung.

---

## Korrekturen

| Datum | Bearbeitet von | Änderung |
| --- | --- | --- |
| 09.12.2026 | Nazar Chuprii | Fassung von Youssef überarbeitet: Aufgaben mit Status, Entscheidungen, Ergebnisse, offene Punkte, Review und Retrospektive ergänzt; Rolle „Berater“ entfernt; Statussymbole durch Text ersetzt |
