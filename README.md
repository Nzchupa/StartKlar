# StartKlar – Businessplantool

Semesterprojekt der **Gruppe 5** im Modul *Einführung in die Informatik I*
Hochschule Mittweida · Wintersemester 2026/27 · betreut von Prof. Dr.-Ing. Matthias Baumgart

**StartKlar** ist eine Webanwendung, die Gründerinnen und Gründer ohne Vorkenntnisse Schritt für Schritt durch die Erstellung eines Businessplans führt – ohne Excel-Tabellen.

---

## 📌 Aufgabenstellung

**Problemstellung:**
Wer ein Unternehmen gründen möchte, braucht einen Businessplan. Viele Unterstützungsangebote für Existenzgründungen stellen dafür bisher Excel-Dateien oder ähnliche Tabellenvorlagen bereit. Diese Vorlagen sind oft unübersichtlich und fehleranfällig: Formeln werden versehentlich überschrieben, Fachbegriffe werden nicht erklärt, und niemand zeigt, welche Schritte erledigt sind und was noch fehlt. Außerdem lassen sie sich nur eingeschränkt gemeinsam nutzen, etwa mit Beratern oder Mitgründern. Für Gründerinnen und Gründer ohne betriebswirtschaftliche oder technische Vorkenntnisse sind solche Lösungen daher nur bedingt geeignet. Viele brechen die Planung ab oder geben unvollständige Pläne ab. Es fehlt ein eigenständiges, benutzerfreundliches Werkzeug, das strukturiert durch die wesentlichen Schritte einer Gründung führt.

**Zielstellung:**
Ziel des Projekts ist die Konzeption und Entwicklung der Webanwendung **StartKlar**, die Gründerinnen und Gründer Schritt für Schritt durch die Erstellung ihres Businessplans führt – ohne Excel als technische Grundlage. Das Tool soll intuitiv bedienbar sein und die zentralen Funktionen in einer Oberfläche bündeln: Geschäftsidee und Geschäftsmodell ausarbeiten, Kosten und Umsätze erfassen und daraus Gewinn bzw. Verlust automatisch berechnen, Fachbegriffe verständlich erklären, Aufgaben für die Gründung abhaken, den Fortschritt anzeigen und den fertigen Plan speichern und exportieren. Im Semester entsteht ein lauffähiger Prototyp, der agil in Sprints weiterentwickelt wird.

**Zielgruppe:**
Die Anwendung richtet sich in erster Linie an Gründungsinteressierte ohne Vorerfahrung in der Businessplanung – zum Beispiel Einzelgründerinnen und -gründer oder kleine Teams in Gastronomie, Handwerk, Dienstleistung, Freiberuf oder Online-Handel, auch im Nebenerwerb oder als Studierende mit einer Gründungsidee. Sie haben wenig betriebswirtschaftliches Wissen, nutzen das Tool im Browser am Laptop oder PC und brauchen vor allem Orientierung, einfache Erklärungen und verlässliche Berechnungen. Sekundär richtet sich StartKlar an Gründungsberaterinnen und -berater sowie Lehrende, die vollständige und nachvollziehbare Businesspläne erhalten bzw. das Tool in der Lehre einsetzen möchten.

➡️ Ausführlich mit Bedürfnissen, Personas und Stakeholdern: [Problemstellung, Zielsetzung und Zielgruppe](docs/Sprint%201/Problemstellung_und_Zielgruppe.md)

### Geplante Kernfunktionen

- Businessplan anlegen und Branche auswählen
- Geführte Kapitel: Geschäftsidee · Markt & Wettbewerb · Marketing · Team · Finanzplan
- Hilfetexte, Beispiele und Glossar
- Automatische Berechnung von Gewinn und Verlust
- Fortschrittsanzeige und Gründungs-Checkliste
- Speichern, später weitermachen, Export als PDF

Alle Anforderungen mit Priorität: [Anforderungsdokument](docs/Sprint%201/anforderungen/Anforderungen.docx)

---

## 📅 Projektstand

| Sprint | Zeitraum | Ziel | Status |
| --- | --- | --- | --- |
| Sprint 0 | bis 05.11.2026 | Team, Rollen, Projektidee vorstellen | erledigt |
| Sprint 1 | 13.11. – 26.11.2026 | Anforderungsanalyse (19.11.) und erste lauffähige MVP-Version (26.11.) | erledigt – [Sprintplan](docs/Sprint%201/Sprintplan_Sprint_1.md) · [Dokumentation](docs/Sprint%201/Dokumentation_Sprint_1.md) · Release `Sprint_1` |
| Sprint 2 | 27.11. – 10.12.2026 | MVP als echte Anwendung mit Datenbank, Stakeholderanalyse | erledigt – [Sprintplan](docs/Sprint%202/Sprintplan_Sprint_2.md) · [Dokumentation](docs/Sprint%202/Dokumentation_Sprint_2.md) |
| **Sprint 3** | 11.12. – 17.12.2026 | Vorhandene Seiten an Backend und Design anbinden, Zwischenpräsentation | läuft – [Sprintplan](docs/Sprint%203/Sprintplan_Sprint_3.md) · [Milestone Sprint 3](https://github.com/Nzchupa/StartKlar/milestone/3) |
| Sprint 4 | 18.12.2026 – Januar 2027 | Weitere Funktionen und Tests (ca. ein Monat wegen der Weihnachtsferien) | geplant |

### Was schon funktioniert (Stand: 09.12.2026)

- Backend mit H2-Datenbank und REST-API für Businesspläne, Kapitel und Finanzen
- Anmeldung und Registrierung im Backend, Passwörter werden nur als Hash gespeichert
- Admin-Bereich: Statistiken, Benutzer, Support, Feedback, Branchen und Hilfetexte, Audit-Protokoll
- `frontend/js/api.js` als Schnittstelle zwischen Frontend und Backend
- 43 automatische Tests, die bei jedem Pull Request über GitHub Actions laufen
- Neues Design mit Startseite, Unternehmens-, Profil-, Login- und Registrierungsseite (teilweise noch mit Beispieldaten)

### Als Nächstes (Sprint 3)

- Anmeldung, Registrierung, Profil, „Mein Unternehmen“ und Finanzen an das Backend anbinden
- Alte Seiten entfernen, Design der vorhandenen Seiten vereinheitlichen
- Demo-Ablauf testen, Zwischenpräsentation am 17.12. vorbereiten

**Wichtige Termine:** 19.11. Anforderungsanalyse (erledigt) · 26.11. MVP (erledigt) · 10.12. Sprint 2 Review und Stakeholderanalyse · 17.12. Zwischenpräsentation · 28.01. Abschlusspräsentation · 31.01.2027 Beleg

---

## 👥 Team

| Name | GitHub | Rolle |
| --- | --- | --- |
| Mohamad Al ajal | [@mohamadalajal-ui](https://github.com/mohamadalajal-ui) | Backend-Entwickler (Java) |
| ali khdeir | [@khdeirali9](https://github.com/khdeirali9-ops) | Frontend,dokumentation |
| Nazar Chuprii | [@Nzchupa](https://github.com/Nzchupa) | Backend, Repository, Sprintplanung |
| Maximilian Mikusch | [@Maxi20081001](https://github.com/Maxi20081001) | Tester, Entwickler |
| Youssef Al Khallaf | [@yousefalkhlaf-hub](https://github.com/yousefalkhlaf-hub) | UX / Usability |
| Leon Rapp | [@lrapp06](https://github.com/lrapp06) | Hauptentwickler |

Aufgaben werden unabhängig von der Rolle frei gewählt.

---

## 📚 Wichtige Links

| Was | Link |
| --- | --- |
| Aufgaben (Issues) | [Issues](https://github.com/Nzchupa/StartKlar/issues) |
| Sprints (Milestones) | [Milestones](https://github.com/Nzchupa/StartKlar/milestones) |
| Abgabedateien (Word, Bilder) | [docs/Abgabe](docs/Abgabe) |
| GitHub-Anleitung für das Team | [GitHub-Anleitung StartKlar (PDF)](GitHub-Anleitung%20StartKlar.pdf) |
| Vorlesungsmaterialien (Folien, Übungen) | [MiCloud](https://micloud.hs-mittweida.de/index.php/s/9JPoaqfyKaTxk8F) |
| Unser Abgabeordner (Protokolle, Präsentationen, Beleg) | [MiCloud](https://micloud.hs-mittweida.de/index.php/s/G27cQJE8gwN3ztx) |

---

## 🛠️ Technik

- **Backend:** Java 21, Spring Boot 4.1, Maven (über den Maven Wrapper, keine Installation nötig)
- **Frontend:** HTML, CSS, JavaScript ohne Framework, ausgeliefert vom Backend
- **IDE:** freie Wahl; die Anleitung beschreibt Eclipse IDE for Java Developers
- **Versionsverwaltung:** Git + GitHub
- **Kommunikation:** WhatsApp (Absprachen), Discord (Online-Meetings), GitHub (Code, Aufgaben, Dokumente)

---

## 🚀 Erste Schritte

1. Einladung als Collaborator annehmen (kommt per E-Mail von @Nzchupa).
2. Repository klonen:

   ```bash
   git clone https://github.com/Nzchupa/StartKlar.git
   cd StartKlar
   ```

3. In Eclipse öffnen: **File → Import… → Git → Projects from Git (with smart import) → Existing local repository** → Ordner `StartKlar` wählen → **Finish**.

Ausführlich mit Screenshots: [GitHub-Anleitung StartKlar (PDF)](GitHub-Anleitung%20StartKlar.pdf)

### Anwendung starten

**Voraussetzung:** JDK 21. Im Terminal prüfen:

```bash
java -version
```

Die Ausgabe muss `21` enthalten. Falls nicht: [Eclipse Temurin 21](https://adoptium.net/temurin/releases/?version=21) installieren und das Terminal neu öffnen.
Maven muss **nicht** installiert sein, das erledigt der Maven Wrapper (`mvnw`) beim ersten Start.

**Im Terminal** (aus dem Projektordner `StartKlar`):

```bash
cd backend
```

| | Windows (PowerShell / CMD) | macOS / Linux |
| --- | --- | --- |
| Starten | `.\mvnw.cmd spring-boot:run` | `./mvnw spring-boot:run` |
| Tests ausführen | `.\mvnw.cmd test` | `./mvnw test` |

Der erste Start dauert etwas länger, weil Maven und die Bibliotheken heruntergeladen werden. Danach im Browser öffnen:

- **http://localhost:8080** → Startseite
- **http://localhost:8080/api/status** → `{"status":"ok","application":"StartKlar"}`

Beenden mit **Strg + C** im Terminal.

**In Eclipse:**

1. **File → Import… → Maven → Existing Maven Projects** → Ordner `backend` wählen → **Finish**.
2. `src/main/java/de/startklar/StartKlarApplication.java` öffnen.
3. Rechtsklick → **Run As → Java Application**, dann http://localhost:8080 öffnen.

**Häufige Probleme:**

| Problem | Lösung |
| --- | --- |
| `Port 8080 was already in use` | Das Backend läuft schon in einem anderen Fenster. Dort mit Strg + C beenden. |
| `release version 21 not supported` | Ein älteres JDK ist aktiv. JDK 21 installieren und `JAVA_HOME` darauf setzen. |
| `./mvnw: Permission denied` (macOS/Linux) | Einmal `chmod +x mvnw` ausführen. |

Mehr Details: [backend/README.md](backend/README.md) · [frontend/README.md](frontend/README.md)

---

## 🔁 Arbeitsweise

1. Vor dem Arbeiten: `git checkout main` und `git pull`
2. Eigenen Branch pro Issue anlegen: `git checkout -b 3-use-case-diagramm` (Issue-Nummer + kurzer Name)
3. Änderungen committen: `git add .` und `git commit -m "Kurze Beschreibung"`
4. Hochladen: `git push -u origin 3-use-case-diagramm`
5. Auf GitHub einen **Pull Request** öffnen, `Closes #3` in die Beschreibung schreiben, Reviewer eintragen
6. Nach dem Review in `main` mergen

**Regeln:**
- Nie direkt auf `main` committen.
- Jede Aufgabe ist ein Issue mit Milestone des aktuellen Sprints.
- Arbeitszeit immer in der eigenen Zeiterfassung eintragen (mind. 80 h pro Person im Semester).
- Abgabedokumente zusätzlich in den MiCloud-Abgabeordner hochladen.

---

## 📁 Projektstruktur

```
StartKlar/
├── README.md
├── GitHub-Anleitung StartKlar.pdf
├── backend/                   Java + Spring Boot (Backend-Team)
│   └── src/main/java/de/startklar/
│       ├── controller/  service/  repository/
│       └── model/  dto/  config/  exception/
├── frontend/                  HTML, CSS, JavaScript (Frontend-Team)
│   ├── index.html
│   └── pages/  css/  js/  assets/
└── docs/
    ├── Sprint 1/              Sprintplan, Dokumentation, Anforderungen, Use Cases
    ├── Sprint 2/              Sprintplan, Dokumentation, Stakeholderanalyse,
    │                          Datenschutzkonzept, UML- und Use-Case-Diagramm
    ├── Design/                Designsystem, Admin-Prototyp
    ├── Presentation/          Präsentationen
    └── Abgabe/                Dateien für die MiCloud, benannt nach Sprintplan-ID und Version
```

Das Backend-Team arbeitet nur in `backend/`, das Frontend-Team nur in `frontend/`.
Verbunden sind beide über die Endpunkte `/api/...` (Liste in [backend/README.md](backend/README.md#endpunkte)).
