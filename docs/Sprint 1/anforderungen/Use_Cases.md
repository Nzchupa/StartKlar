# Use-Case-Beschreibungen

**StartKlar – Businessplantool** · Gruppe 5 · Einführung in die Informatik I · Hochschule Mittweida · WS 2026/27
Sprint 1 · Version 1.0 · Stand: 09.12.2026 · Grundlage: Anforderungsdokument v0.2, Use-Case-Diagramm v0.1

| | |
| --- | --- |
| **Verantwortlich** | Maximilian Mikusch (Issue #5 „Use Cases pro Rolle beschreiben“) |
| **Aufgabe im Sprintplan** | S1-Z2 (Grundlage für S1-07 Use-Case-Diagramm) |

| Version | Datum | Änderung |
| --- | --- | --- |
| 0.1 | 21.11.2026 | Erste Fassung in Word (`Use Case FA.docx`) mit 19 Use Cases |
| 1.0 | 09.12.2026 | Nach Markdown übertragen, einheitlich nummeriert (UC-01 bis UC-19), Akteur und Beziehungen an das Use-Case-Diagramm angeglichen, Abläufe sprachlich überarbeitet |

---

## 1. Überblick

Akteur aller Use Cases ist die **Gründerin bzw. der Gründer** (im Rollenkonzept die Rolle „Nutzer“). Die Rollen Gast und Admin kommen erst in Sprint 2 dazu (siehe `Benutzerrollen.md`).

Die Spalte **Beziehung** zeigt, wie ein Use Case im Diagramm mit anderen verbunden ist:
- **include**: wird immer mit ausgeführt (z. B. gehört „Branche wählen“ immer zu „Businessplan anlegen“),
- **extend**: kann optional dazukommen (z. B. „Fachbegriffe nachschlagen“ beim Bearbeiten eines Kapitels).

| ID | Use Case | Anforderung | Beziehung | MVP |
| --- | --- | --- | --- | --- |
| UC-01 | Businessplan anlegen | FA-02 | include UC-02, UC-03 | ja |
| UC-02 | Branche wählen | FA-10 | in UC-01 enthalten | ja |
| UC-03 | Vorlage mit Gliederung laden | FA-11 | in UC-01 enthalten | ja |
| UC-04 | Kapitel schrittweise bearbeiten | FA-03 | include UC-05 | ja |
| UC-05 | Eingaben speichern | FA-04 | in UC-04 enthalten | ja |
| UC-06 | Hilfetexte und Beispiele anzeigen | FA-05 | extend UC-04 | ja |
| UC-07 | Mitarbeiter und Kosten eintragen | FA-16 | include UC-08 | ja |
| UC-08 | Gewinn/Verlust berechnen | FA-14 | in UC-07 enthalten | ja |
| UC-09 | Registrieren | FA-01 | – | – |
| UC-10 | Fortschritt anzeigen | FA-06 | – | – |
| UC-11 | Unternehmensziele verwalten | FA-21 | – | – |
| UC-12 | Businesspläne verwalten und löschen | FA-09 | – | – |
| UC-13 | Abschnitte ausblenden | FA-18 | – | – |
| UC-14 | Businessplan als PDF exportieren | FA-08, FA-19 | – | – |
| UC-15 | Einstellungen aus altem Plan importieren | FA-17 | extend UC-01 | – |
| UC-16 | Fachbegriffe nachschlagen | FA-15 | extend UC-04 | – |
| UC-17 | Vergleichbare Unternehmen anzeigen | FA-13 | extend UC-02 | – |
| UC-18 | Branchenhinweise anzeigen | FA-12 | extend UC-02 | – |
| UC-19 | Finanzkennzahlen berechnen | FA-07 | extend UC-08 | – |

Im Diagramm steht zusätzlich „Persona anlegen“ (FA-20, extend UC-04); dieser Use Case ist noch nicht ausführlich beschrieben.

![Use-Case-Diagramm StartKlar](../User-Case/Use-Case-Diagramm.png)

---

## 2. Use Cases im MVP

### UC-01 Businessplan anlegen (FA-02)

- **Beschreibung:** Der Nutzer legt einen neuen Businessplan an, um mit der Planung zu beginnen.
- **Vorbedingung:** Der Nutzer ist in der Übersicht seiner Businesspläne.
- **Auslöser:** Der Nutzer klickt auf „Businessplan erstellen“.
- **Ablauf:**
  1. Das System zeigt das Formular für einen neuen Businessplan.
  2. Der Nutzer gibt einen Namen ein und wählt die Branche (UC-02).
  3. Der Nutzer klickt auf „Businessplan erstellen“.
  4. Das System prüft die Eingaben.
  5. Das System speichert den Businessplan mit der Vorlage aller Kapitel (UC-03).
- **Alternative:** Der Name ist bereits vergeben → Das System zeigt eine Fehlermeldung, der Nutzer wählt einen anderen Namen.
- **Nachbedingung:** Der Businessplan ist angelegt und erscheint in der Übersicht.

### UC-02 Branche wählen (FA-10)

- **Beschreibung:** Der Nutzer legt fest, in welcher Branche sein Unternehmen tätig ist.
- **Vorbedingung:** Der Nutzer legt gerade einen Businessplan an (UC-01).
- **Auslöser:** Der Nutzer öffnet die Auswahl „Branche“.
- **Ablauf:**
  1. Das System zeigt die verfügbaren Branchen.
  2. Der Nutzer wählt eine Branche aus.
  3. Das System prüft die Auswahl.
  4. Das System speichert die Branche zum Businessplan.
- **Alternative:** Es wurde keine Branche gewählt → Das System weist darauf hin, dass eine Branche nötig ist.
- **Nachbedingung:** Die Branche ist dem Businessplan zugeordnet.

### UC-03 Vorlage mit Gliederung laden (FA-11)

- **Beschreibung:** Ein neuer Businessplan erhält automatisch alle Gliederungspunkte, damit der Nutzer schnell eine erste Version erstellen kann.
- **Vorbedingung:** Der Nutzer hat gerade einen Businessplan angelegt (UC-01).
- **Ablauf:**
  1. Das System legt die Kapitel Geschäftsidee, Markt und Wettbewerb, Marketing, Team/Organisation und Finanzplan an.
  2. Das System zeigt die Gliederung mit leeren Eingabefeldern.
  3. Der Nutzer kann jeden Gliederungspunkt einzeln öffnen.
- **Nachbedingung:** Der Businessplan enthält alle Gliederungspunkte.

### UC-04 Kapitel schrittweise bearbeiten (FA-03)

- **Beschreibung:** Der Nutzer wird Kapitel für Kapitel durch den Businessplan geführt.
- **Vorbedingung:** Ein Businessplan ist angelegt.
- **Auslöser:** Der Nutzer öffnet den Businessplan.
- **Ablauf:**
  1. Das System zeigt das zuletzt bearbeitete Kapitel bzw. das erste Kapitel.
  2. Der Nutzer füllt die Eingabefelder des Kapitels aus.
  3. Das System prüft die Eingaben und speichert sie (UC-05).
  4. Der Nutzer wechselt mit „Weiter“ oder „Zurück“ zum nächsten bzw. vorherigen Kapitel.
- **Alternative:** Eine Eingabe ist ungültig → Das System zeigt eine verständliche Fehlermeldung am Feld.
- **Nachbedingung:** Die Eingaben des Kapitels sind gespeichert.

### UC-05 Eingaben speichern (FA-04)

- **Beschreibung:** Die Eingaben eines Kapitels werden gespeichert, damit der Nutzer später an derselben Stelle weitermachen kann.
- **Vorbedingung:** Der Nutzer bearbeitet ein Kapitel (UC-04).
- **Auslöser:** Der Nutzer klickt auf „Speichern“ oder wechselt das Kapitel.
- **Ablauf:**
  1. Das System prüft die Eingaben.
  2. Das System speichert das Kapitel und merkt sich das zuletzt bearbeitete Kapitel.
  3. Das System bestätigt das Speichern.
- **Alternative:** Das Speichern schlägt fehl → Das System zeigt eine Fehlermeldung, die Eingaben bleiben im Formular erhalten.
- **Nachbedingung:** Das Kapitel ist gespeichert und auch nach einem Neustart verfügbar.

### UC-06 Hilfetexte und Beispiele anzeigen (FA-05)

- **Beschreibung:** Der Nutzer bekommt beim Ausfüllen eines Kapitels einfache Hinweise und Beispiele.
- **Vorbedingung:** Der Nutzer bearbeitet ein Kapitel (UC-04).
- **Auslöser:** Der Nutzer bewegt den Mauszeiger auf den Titel des Kapitels oder auf ein Eingabefeld.
- **Ablauf:**
  1. Das System zeigt einen kurzen Hilfetext mit Beispiel.
  2. Bei Bedarf klickt der Nutzer auf „Mehr erfahren“.
  3. Das System zeigt eine ausführliche Erklärung.
  4. Der Nutzer kehrt zum Kapitel zurück und füllt das Feld aus.
- **Nachbedingung:** Der Nutzer weiß, was er in das Feld eintragen soll.

### UC-07 Mitarbeiter und Kosten eintragen (FA-16)

- **Beschreibung:** Der Nutzer trägt seine Mitarbeiter mit Gehalt sowie seine Kosten ein.
- **Vorbedingung:** Ein Businessplan ist angelegt.
- **Auslöser:** Der Nutzer öffnet den Bereich „Finanzen“.
- **Ablauf:**
  1. Das System zeigt die Formulare für Mitarbeiter und Kosten.
  2. Der Nutzer gibt Position und Gehalt der Mitarbeiter sowie Kostenpositionen mit Betrag ein.
  3. Der Nutzer klickt auf „Speichern“.
  4. Das System prüft die Eingaben und speichert sie.
  5. Das System berechnet Gewinn bzw. Verlust neu (UC-08).
- **Alternative:** Ein Betrag ist negativ oder keine Zahl → Das System zeigt eine Fehlermeldung.
- **Nachbedingung:** Mitarbeiter und Kosten sind gespeichert.

### UC-08 Gewinn/Verlust berechnen (FA-14)

- **Beschreibung:** Das System berechnet aus Umsatz und Kosten den Gewinn bzw. Verlust.
- **Vorbedingung:** Der Nutzer hat Umsatz und Kosten eingetragen (UC-07).
- **Ablauf:**
  1. Das System summiert die Kosten einschließlich der Gehälter.
  2. Das System zieht die Kosten vom Umsatz ab.
  3. Das System zeigt das Ergebnis auf zwei Nachkommastellen genau an.
- **Alternative:** Es fehlen Angaben → Das System zeigt „Nicht alle Angaben ausgefüllt“.
- **Nachbedingung:** Gewinn bzw. Verlust ist berechnet und sichtbar.

---

## 3. Weitere Use Cases (spätere Sprints)

### UC-09 Registrieren (FA-01)

- **Beschreibung:** Der Nutzer erstellt ein Konto, damit er seine Businesspläne speichern kann.
- **Vorbedingung:** Der Nutzer hat noch kein Konto.
- **Auslöser:** Der Nutzer klickt auf „Registrieren“.
- **Ablauf:**
  1. Das System zeigt das Formular für die Registrierung.
  2. Der Nutzer gibt E-Mail-Adresse und Passwort ein und wiederholt das Passwort.
  3. Der Nutzer klickt auf „Konto erstellen“.
  4. Das System prüft die Eingaben und speichert das Konto.
  5. Der Nutzer ist angemeldet und kommt zur Übersicht.
- **Alternativen:**
  - Die E-Mail-Adresse ist bereits registriert → Fehlermeldung, der Nutzer gibt eine andere Adresse ein.
  - Die Passwörter stimmen nicht überein → Fehlermeldung, der Nutzer gibt das Passwort erneut ein.
- **Nachbedingung:** Das Konto ist erstellt und der Nutzer ist angemeldet.

### UC-10 Fortschritt anzeigen (FA-06)

- **Beschreibung:** Der Nutzer sieht, wie weit sein Businessplan ausgefüllt ist.
- **Vorbedingung:** Ein Businessplan ist angelegt.
- **Ablauf:**
  1. Das System zeigt den Businessplan.
  2. Das System ermittelt, welche Kapitel ausgefüllt sind.
  3. Das System zeigt eine Fortschrittsanzeige, z. B. „3 von 5 Kapiteln“.
  4. Das System zeigt, welche Kapitel noch fehlen.
- **Nachbedingung:** Der Nutzer sieht, ob sein Businessplan vollständig ist.

### UC-11 Unternehmensziele verwalten (FA-21)

- **Beschreibung:** Der Nutzer legt Unternehmensziele fest und verfolgt ihren Status.
- **Vorbedingung:** Ein Businessplan ist angelegt.
- **Ablauf:**
  1. Das System zeigt die Unternehmensziele.
  2. Der Nutzer klickt auf „Ziele bearbeiten“.
  3. Der Nutzer legt Ziele fest (z. B. Umsatzziel, Zeitraum) und setzt den Status auf „erreicht“ oder „offen“.
  4. Das System speichert die Änderung.
- **Nachbedingung:** Die Ziele und ihr Status sind gespeichert.

### UC-12 Businesspläne verwalten und löschen (FA-09)

- **Beschreibung:** Der Nutzer verwaltet mehrere Businesspläne und kann einen Plan löschen.
- **Vorbedingung:** Der Nutzer hat mindestens einen Businessplan.
- **Auslöser:** Der Nutzer klickt in der Übersicht auf „Verwalten“.
- **Ablauf:**
  1. Das System zeigt den Businessplan.
  2. Der Nutzer kann die Kapitel bearbeiten oder auf „Löschen“ klicken.
  3. Das System fragt nach einer Bestätigung.
  4. Der Nutzer bestätigt.
  5. Das System löscht den Businessplan.
- **Nachbedingung:** Der Businessplan ist gelöscht.

### UC-13 Abschnitte ausblenden (FA-18)

- **Beschreibung:** Der Nutzer blendet Abschnitte aus, die für sein Unternehmen nicht relevant sind.
- **Vorbedingung:** Ein Businessplan ist angelegt.
- **Auslöser:** Der Nutzer klickt bei einem Abschnitt auf „Ausblenden“.
- **Ablauf:**
  1. Das System zeigt den Businessplan.
  2. Der Nutzer klickt unter einem Abschnitt auf „Ausblenden“.
  3. Das System klappt den Abschnitt ein und speichert die Einstellung.
- **Nachbedingung:** Der Abschnitt ist ausgeblendet.

### UC-14 Businessplan als PDF exportieren (FA-08, FA-19)

- **Beschreibung:** Der Nutzer speichert seinen Businessplan als PDF, z. B. für die Bank.
- **Vorbedingung:** Ein Businessplan ist angelegt.
- **Auslöser:** Der Nutzer klickt auf „Exportieren“.
- **Ablauf:**
  1. Das System zeigt den Businessplan.
  2. Der Nutzer klickt auf „Exportieren“.
  3. Das System erzeugt eine PDF-Datei.
  4. Der Nutzer speichert die Datei auf seinem Gerät.
- **Nachbedingung:** Der Businessplan liegt als PDF beim Nutzer.

### UC-15 Einstellungen aus altem Plan importieren (FA-17)

- **Beschreibung:** Der Nutzer übernimmt Einstellungen und Kapitel aus einem früheren Businessplan.
- **Beziehung:** erweitert UC-01 Businessplan anlegen.
- **Vorbedingung:** Der Nutzer hat bereits einen anderen Businessplan.
- **Auslöser:** Der Nutzer klickt auf „Importieren“.
- **Ablauf:**
  1. Das System zeigt alle vorhandenen Businesspläne.
  2. Der Nutzer wählt einen Plan und die Kapitel, die er übernehmen möchte.
  3. Das System prüft die Auswahl.
  4. Das System übernimmt die Inhalte.
- **Alternative:** Ein Feld im neuen Plan ist schon ausgefüllt → Das System fragt vorher, ob es überschrieben werden soll.
- **Nachbedingung:** Die ausgewählten Kapitel sind übernommen.

### UC-16 Fachbegriffe nachschlagen (FA-15)

- **Beschreibung:** Der Nutzer versteht einen Fachbegriff nicht und schlägt ihn nach.
- **Beziehung:** erweitert UC-04 Kapitel schrittweise bearbeiten.
- **Vorbedingung:** Der Nutzer bearbeitet ein Kapitel.
- **Auslöser:** Der Nutzer klickt auf einen markierten Fachbegriff.
- **Ablauf:**
  1. Das System zeigt eine kurze Erklärung des Begriffs (Tooltip).
  2. Bei Bedarf öffnet der Nutzer den Eintrag im Glossar.
  3. Der Nutzer kehrt zum Kapitel zurück.
- **Nachbedingung:** Der Nutzer hat den Begriff nachgelesen.

### UC-17 Vergleichbare Unternehmen anzeigen (FA-13)

- **Beschreibung:** Der Nutzer sieht Unternehmen aus derselben Branche als Orientierung.
- **Beziehung:** erweitert UC-02 Branche wählen.
- **Vorbedingung:** Die Branche ist gewählt.
- **Auslöser:** Der Nutzer klickt auf „Vergleichbare Unternehmen“.
- **Ablauf:**
  1. Das System zeigt bekannte Unternehmen derselben Branche.
  2. Der Nutzer wählt ein Unternehmen aus.
  3. Das System zeigt die öffentlich verfügbaren Angaben zu diesem Unternehmen.
- **Alternative:** Es gibt nur wenige öffentliche Angaben → Das System zeigt nur diese.
- **Nachbedingung:** Der Nutzer hat vergleichbare Unternehmen gesehen.

### UC-18 Branchenhinweise anzeigen (FA-12)

- **Beschreibung:** Der Nutzer erfährt, was bei einer Gründung in seiner Branche zu beachten ist (z. B. Genehmigungen).
- **Beziehung:** erweitert UC-02 Branche wählen.
- **Vorbedingung:** Die Branche ist gewählt.
- **Auslöser:** Der Nutzer klickt auf „Branchenhinweise“.
- **Ablauf:**
  1. Das System öffnet die Seite mit den Hinweisen zur Branche.
  2. Der Nutzer liest die Informationen.
- **Nachbedingung:** Der Nutzer kennt die wichtigsten Pflichten seiner Branche.

### UC-19 Finanzkennzahlen berechnen (FA-07)

- **Beschreibung:** Der Nutzer lässt sich weitere Kennzahlen berechnen, z. B. Umsatzrendite oder Break-even.
- **Beziehung:** erweitert UC-08 Gewinn/Verlust berechnen.
- **Vorbedingung:** Umsatz und Kosten sind eingetragen.
- **Ablauf:**
  1. Der Nutzer wählt die gewünschte Kennzahl.
  2. Das System prüft, ob alle nötigen Angaben vorhanden sind.
  3. Das System berechnet die Kennzahl und zeigt sie an.
- **Alternative:** Es fehlen Angaben → Das System nennt die fehlenden Werte.
- **Nachbedingung:** Die Kennzahl ist berechnet.

---

## Korrekturen

| Datum | Bearbeitet von | Änderung |
| --- | --- | --- |
| 09.12.2026 | Nazar Chuprii | Use Cases von Maximilian aus Word übertragen, nummeriert (UC-01 bis UC-19), Akteur und Beziehungen an das Use-Case-Diagramm angeglichen, Abläufe sprachlich überarbeitet |
