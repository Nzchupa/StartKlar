# Dokumentation Sprint 2

**Projekt:** StartKlar – Businessplantool  
**Gruppe:** 5  
**Zeitraum:** 27.11.2026 – 10.12.2026  
**Stand:** 05.12.2026 
**Status:** in Bearbeitung-Sprint-Ergebnisse werden laufend ergänzt

## 1. Sprint-Ziel

Das Ziel von Sprint 2 ist es, den MVP von StartKlar als echte Anwendung lauffähig zu machen.

Ein Nutzer soll einen Businessplan mit einer Branche anlegen können. Anschließend soll er schrittweise durch die fünf Kapitel geführt werden und diese mithilfe von Hilfetexten und Beispielen ausfüllen können.

Außerdem sollen Mitarbeiter und Kosten eingetragen werden können. Die Anwendung soll Gewinn beziehungsweise Verlust berechnen und anzeigen. Die eingegebenen Daten sollen gespeichert werden und nach einem Neustart weiterhin verfügbar sein.

Sprint 1 diente der Erarbeitung der Anforderungen, des MVP-Umfangs, des Projektgerüsts und des Klick-Entwurfs. In Sprint 2 soll daraus eine funktionsfähige Anwendung entstehen.
Zusätzlich wird die Stakeholderanalyse erarbeitet und am 10.12.2026 vorgestellt.

## 2. Umfang des Sprints

Im Sprint 2 werden folgende Anforderungen umgesetzt:

| Anforderung | Beschreibung |
|---|---|
| FA-02 | Businessplan anlegen |
| FA-03 | Schrittweise durch die fünf Kapitel führen |
| FA-04 | Daten speichern und später fortsetzen |
| FA-05 | Hilfetexte und Beispiele pro Kapitel |
| FA-10 | Branche auswählen |
| FA-11 | Vorlage mit allen Gliederungspunkten |
| FA-14 | Gewinn und Verlust berechnen |
| FA-16 | Mitarbeiter und Kosten eintragen |
| NFA-09 | Verständliche Fehlermeldungen |
| NFA-15 | Daten bleiben nach Neustart erhalten |
| NFA-16 | Geldbeträge auf zwei Nachkommastellen genau |

Nicht Bestandteil von Sprint 2 sind Login (FA-01), PDF-Export (FA-08 und FA-19) sowie die Fortschrittsanzeige (FA-06). Diese Anforderungen werden im Sprint Planning von Sprint 3 neu bewertet.

## 3. Wichtige Termine

| Datum | Termin / Ergebnis |
|---|---|
| 26.11.2026 | Sprint Planning: Sprint-Ziel bestätigen, Aufgaben verteilen und Aufwände abstimmen |
| 01.12.2026 | API-Schnittstelle und Model-Klassen fertig |
| 04.12.2026 | Endpunkte für Businesspläne und Kapitel fertig |
| 08.12.2026 | Alle Seiten an das Backend angebunden; Testphase beginnt |
| 09.12.2026 | Fehler aus den Tests behoben; Stand auf main |
| 10.12.2026 | Sprint Review, Retrospektive und Planning Sprint 3 |

## 4. Aufgaben im Bereich UX/Usability

Im Bereich UX/Usability sind für Sprint 2 insbesondere folgende Aufgaben vorgesehen:

### 4.1 Design aus dem Klick-Entwurf übernehmen (S2-09)

Die Farben und Bausteine des Klick-Entwurfs sollen in den CSS-Dateien `variables.css` und `components.css` übernommen werden.

Dabei sollen feste Farbwerte außerhalb der vorgesehenen Variablen vermieden werden. Der Kontrast soll mindestens 4,5:1 betragen.

**Geplantes Ergebnis:** Ein einheitliches Design, das auf den vorhandenen Klick-Entwurf aufbaut.

### 4.2 Kapitel-Seite mit Navigation und Hilfetexten (S2-12)

Die Kapitel-Seite soll den Nutzer durch die fünf Kapitel des Businessplans führen.

Vorgesehen sind:
- Navigation zwischen den fünf Kapiteln
- „Weiter“- und „Zurück“-Funktion
- Hilfetext und Beispiel für jedes Kapitel
- Erhalt der Eingaben nach dem Neuladen der Seite

**Geplantes Ergebnis:** Eine verständliche und schrittweise Bedienung der Kapitel.

### 4.3 Weitere umgesetzte Designarbeiten

- Startseite gestaltet und überarbeitet
- CSS-Designsystem mit zentralen Farbvariablen und verbesserten Kontrasten angepasst
- Footer mit Links zu Impressum, Datenschutz, Nutzungsbedingungen und Kontakt ergänzt
- Platzhalterseiten für die rechtlichen Informationen erstellt
- Seiten „Mein Unternehmen“ und „Mein Profil“ erstellt und gestaltet
- Profilseite um persönliche Daten, Passwortänderung und Kontobereich ergänzt
- Mobile Darstellung der Profilseite angepasst und geprüft

**Hinweis:** Speichern, Passwortänderung und Abmelden sind derzeit noch Platzhalter ohne Backend-Funktion.

## 5. Geplante Umsetzung und Zusammenarbeit

Das Backend- und Frontend-Team arbeiten parallel.

Das Backend-Team übernimmt unter anderem Model-Klassen, Datenspeicherung, Endpunkte und Berechnungen.

Das Frontend-Team übernimmt die Gestaltung und Umsetzung der Seiten sowie deren Anbindung an das Backend über `api.js`.

Die API-Schnittstelle soll zuerst gemeinsam festgelegt werden. Bis die Backend-Endpunkte verfügbar sind, kann das Frontend-Team mit Beispieldaten arbeiten.

Jede Aufgabe wird über ein eigenes GitHub Issue bearbeitet. Für die Umsetzung wird ein eigener Branch erstellt. Änderungen werden über einen Pull Request eingebracht und von mindestens einer anderen Person geprüft.

## 6. Qualitätssicherung und Definition of Done

Eine Aufgabe gilt erst als abgeschlossen, wenn:

- das Ergebnis über einen eigenen Branch und Pull Request in `main` übernommen wurde,
- mindestens eine andere Person den Pull Request geprüft hat,
- das Akzeptanzkriterium der Aufgabe erfüllt ist,
- bei Backend-Aufgaben `mvnw test` ohne Fehler durchläuft,
- öffentliche Klassen und Methoden JavaDoc besitzen,
- neue Endpunkte in `backend/README.md` dokumentiert sind,
- selbst erstellter oder KI-unterstützter Code erklärt werden kann,
- die Arbeitszeit in der eigenen Zeiterfassung eingetragen wurde,
- das zugehörige Issue geschlossen wurde.

## 7. Dokumentationsstatus

Folgende Arbeiten wurden im bisherigen Verlauf von Sprint 2 umgesetzt:

- CSS-Designsystem mit zentralen Farbvariablen und Kontrastanpassungen überarbeitet
- Startseite gestaltet und verbessert
- Footer und rechtliche Platzhalterseiten erstellt
- Seiten „Mein Unternehmen“ und „Mein Profil“ erstellt
- Profilseite für die mobile Darstellung angepasst
- Sprint-2-Dokumentation als Entwurf erstellt und auf GitHub gespeichert

Die Änderungen wurden über den Branch `feature/youssef-design` bereitgestellt und in Pull Requests zur Prüfung eingereicht.

Weitere Ergebnisse, Testergebnisse und Rückmeldungen werden bis zum Sprintabschluss ergänzt.

## 8. Offene Punkte

Folgende Punkte sind noch zu klären oder abzuschließen:

- Kapitel-Seite mit Navigation und Hilfetexten umsetzen
- Mobile Darstellung der weiteren Seiten prüfen
- Rechtliche Platzhaltertexte mit dem Team abstimmen und vervollständigen
- Profilfunktionen (Speichern, Passwortänderung und Abmelden) später an das Backend anbinden
- Sprintplan aktualisieren
- Dokumentation in Nextcloud hochladen
- Ergebnisse aus Sprint Review und Retrospektive am 10.12.2026 ergänzen

## 9. Sprint Review und Retrospektive

Am 10.12.2026 soll der umgesetzte MVP im Sprint Review vorgestellt werden. Dabei werden die erreichten Ergebnisse demonstriert und Feedback gesammelt.

Anschließend findet die Retrospektive statt. Das Team bespricht, was gut funktioniert hat, welche Schwierigkeiten aufgetreten sind und welche Verbesserungen für Sprint 3 vereinbart werden.

Die konkreten Ergebnisse und Vereinbarungen werden nach dem Meeting in diesem Abschnitt ergänzt.

## 10. Ergänzung: Konzept für den Admin-Bereich (Stand 04.12.2026)

In Sprint 2 wurde das Konzept für den Admin-Bereich erarbeitet. Umgesetzt wird er erst, wenn Anmeldung und Rollen vorhanden sind (geplant ab Sprint 3).

### 10.1 Ergebnis

- Klickbarer HTML-Prototyp mit Beispieldaten: [`docs/Design/Admin-Prototyp.html`](../Design/Admin-Prototyp.html)
- Neue Anforderungen FA-27 bis FA-33 und NFA-20 bis NFA-23 im [Anforderungsdokument](../Sprint%201/anforderungen/Anforderungen.md) (Version 0.3)
- Rechtematrix, Entscheidungen und Umsetzungshinweise in [Benutzerrollen und Berechtigungen](../Sprint%201/Benutzerrollen.md) (Version 0.2)

### 10.2 Aufbau des Admin-Bereichs

| Menüpunkt | Inhalt | Anforderung |
| --- | --- | --- |
| Statistiken | Neue Benutzer (7 Tage, 30 Tage, 12 Monate), Benutzer gesamt, neue Pläne, Pläne je Branche, Abbruchstellen – nur zusammengefasst | FA-28 |
| Benutzer | Konten suchen und filtern, sperren, entsperren, löschen, Rolle zwischen Nutzer und Admin ändern | FA-23, FA-24, FA-27 |
| Support | Anfragen aus dem Kontaktformular mit Status „Offen“, „In Bearbeitung“, „Erledigt“ beantworten | FA-31, FA-32 |
| Feedback | Bewertungen und Kommentare der Nutzer mit Status „Neu“, „Gelesen“, „Umgesetzt“ | FA-29, FA-30 |
| Branchen & Hilfetexte | Branchen, Gründungshinweise und Hilfetexte der Kapitel pflegen | FA-25, FA-12 |
| Audit-Protokoll | Alle Aktionen der Admins, nicht änderbar | FA-33 |

Wichtige Entscheidungen:

- Admins sehen keine Inhalte von Businessplänen (Datenschutz, NFA-21). Eine Moderation von Inhalten ist deshalb nicht nötig.
- Weitere Admins kann nur ein bestehender Admin ernennen. Die eigene Rolle kann nicht geändert werden, der letzte Admin bleibt immer erhalten.
- Kritische Aktionen (Löschen, Sperren, Rollenwechsel) werden erst nach Bestätigung ausgeführt (NFA-23).

### 10.3 Navigation der Anwendung (Vorschlag)

- **Gast:** Startseite · So funktioniert's · Beispiele · Gründungswissen · Login / Registrieren
- **Nutzer:** Dashboard · Meine Unternehmen · Ziele · Wissen & Hilfe · Avatar-Menü (Profil, Abmelden)
- **Im geöffneten Plan:** Unterleiste mit Fortschritt – nicht im Hauptmenü
- **Admin:** zusätzlich der Menüpunkt „Admin“ mit den sechs Bereichen aus 10.2
- **Footer (alle):** Impressum · Datenschutz · Nutzungsbedingungen · Kontakt (wird zum Supportformular, FA-31)

### 10.4 Geplante Umsetzung

1. Grundlage (nach Anmeldung und Rollen): Konto mit Status, Registrierungs- und Anmeldedatum; jeder Businessplan gehört einem Nutzer (NFA-14); erster Admin über Umgebungsvariablen
2. Zugriffsschutz für `/api/admin/...` (NFA-20)
3. Audit-Protokoll (FA-33)
4. Benutzerverwaltung und Rollenvergabe (FA-23, FA-24, FA-27)
5. Statistiken (FA-28)
6. Feedback (FA-29, FA-30)
7. Support (FA-31, FA-32)
8. optional: Branchen und Hilfetexte in der Datenbank pflegen (FA-25)

Zu jedem Schritt gehören Backend, passende Funktion in `api.js`, Seite, Tests und Dokumentation im selben Pull Request.

### 10.5 Offene Punkte

- **Ablauf eines Businessplans:** FA-03 verlangt fünf Kapitel, der neue Ablauf für Sprint 3 sieht „Unternehmensdaten → Finanzen → Ergebnis“ vor. Vorschlag: „Unternehmensdaten → Kapitel → Finanzen → Ergebnis“. Entscheidung im Sprint Planning am 10.12.2026.
- Use-Case-Diagramm, ER-Modell (#22), UML-Klassendiagramm (#26) und Datenschutzerklärung (#48) um Admin-Bereich, Feedback und Support ergänzen.
## 10. Screenshots der Anwendung

### Startseite
![Startseite](screenshots/Startseite.png)

### Profilseite
![Profilseite](screenshots/Profilseite.png)

### Businessplan – Unternehmensprofil
![Businessplan Unternehmensprofil](Screenshots/04_Businessplan_Unternehmensprofil.png)

### Businessplan – Finanzergebnisse
![Businessplan Finanzergebnisse](Screenshots/05_Businessplan_Finanzergebnisse.png)
