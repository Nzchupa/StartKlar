# Dokumentation Sprint 2

**Projekt:** StartKlar – Businessplantool  
**Gruppe:** 5  
**Zeitraum:** 27.11.2026 – 10.12.2026  
**Stand:** 09.12.2026  
**Status:** in Bearbeitung – Sprint-Ergebnisse werden laufend ergänzt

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

### 7. Dokumentationsstatus

Folgende Arbeiten wurden im bisherigen Verlauf von Sprint 2 umgesetzt:

- CSS-Designsystem mit zentralen Farbvariablen und Kontrastanpassungen überarbeitet
- Startseite gestaltet und verbessert
- Footer und Links zu den rechtlichen Informationsseiten ergänzt
- Platzhalterseiten für Impressum und Nutzungsbedingungen erstellt
- Seiten „Mein Unternehmen“ und „Mein Profil“ erstellt und gestaltet
- Profilseite für die mobile Darstellung angepasst
- Impressum und Nutzungsbedingungen mit ersten Textentwürfen ergänzt
- Impressum und Nutzungsbedingungen lokal über den Browser getestet; beide Seiten werden korrekt angezeigt und die Navigation zurück zur Startseite funktioniert
- Sprint-2-Dokumentation aktualisiert und Screenshots eingebunden

Die Änderungen wurden über den Branch `feature/youssef-design` bereitgestellt und in Pull Requests zur Prüfung eingereicht.

Die rechtlichen Texte sind noch Entwürfe. Angaben zu Ansprechpartner, E-Mail-Adresse und Anschrift im Impressum müssen mit dem Team beziehungsweise der Hochschule abgestimmt werden.

Weitere Ergebnisse, Testergebnisse und Rückmeldungen werden bis zum Sprintabschluss ergänzt.

## 8. Offene Punkte

Folgende Punkte sind noch zu klären oder abzuschließen:

- Kapitel-Seite mit Navigation und Hilfetexten weiter prüfen und vervollständigen
- Mobile Darstellung der weiteren Seiten prüfen
- Angaben im Impressum (Ansprechpartner, Kontakt-E-Mail und Anschrift) mit dem Team beziehungsweise der Hochschule abstimmen
- Rechtliche Texte durch das Team prüfen und freigeben lassen
- Profilfunktionen (Speichern, Passwortänderung und Abmelden) später an das Backend anbinden
- Sprintplan aktualisieren
- Dokumentation in Nextcloud hochladen
- Ergebnisse aus Sprint Review und Retrospektive am 10.12.2026 ergänzen

## 9. Sprint Review und Retrospektive

Am 10.12.2026 findet das Sprint Review statt. Dabei werden die im Sprint 2 umgesetzten Funktionen und Designarbeiten vorgestellt. Die Anwendung wird anhand des aktuellen Entwicklungsstands demonstriert. Außerdem wird Feedback gesammelt und besprochen, welche Anforderungen bereits erfüllt sind und welche noch offenbleiben.

Anschließend findet die Retrospektive statt. Das Team reflektiert die Zusammenarbeit, die Aufgabenverteilung und den Ablauf des Sprints. Dabei werden positive Erfahrungen, Schwierigkeiten und mögliche Verbesserungen für Sprint 3 festgehalten.

Die konkreten Ergebnisse des Reviews, das Feedback und die vereinbarten Verbesserungsmaßnahmen werden nach dem Meeting ergänzt.
## 10. Screenshots der Anwendung

### Startseite
![Startseite](screenshots/Startseite.png)

### Profilseite
![Profilseite](screenshots/Profilseite.png)

### Businessplan – Unternehmensprofil
![Businessplan Unternehmensprofil](Screenshots/04_Businessplan_Unternehmensprofil.png)

### Businessplan – Finanzergebnisse
![Businessplan Finanzergebnisse](Screenshots/05_Businessplan_Finanzergebnisse.png)