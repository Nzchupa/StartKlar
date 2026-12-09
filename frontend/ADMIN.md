# Admin-Bereich – Frontend

**Autor:** Nazar Chuprii · Stand: 07.12.2026

Der Admin-Bereich läuft in zwei Modi:

- **Demo** (Standard): Beispieldaten im Browser, kein Backend nötig.
- **API**: echtes Backend. Umgesetzt sind Anmeldung (#71), **Benutzer, Rollen, Statistiken und
  Audit-Protokoll**. Support, Feedback sowie Branchen & Hilfetexte zeigen im API-Modus vorerst
  „noch nicht umgesetzt“.

Die Seite selbst ist in beiden Modi gleich – umgeschaltet wird nur die Datenschicht `js/admin-api.js`.

Anforderungen: FA-23 bis FA-33, NFA-20 bis NFA-23 (`docs/Sprint 1/anforderungen/Anforderungen.md`),
Rollen und Regeln: `docs/Sprint 1/Benutzerrollen.md`.

---

## Starten und ausprobieren

### Modus wählen

- Zum Ausprobieren: `/pages/admin.html?modus=api` oder `?modus=demo` aufrufen (gilt bis zum Schließen des Tabs).
- Dauerhaft: in `js/admin-api.js` die Konstante `ADMIN_API_MODE` auf `"api"` oder `"demo"` setzen.

### API-Modus (echtes Backend)

1. Backend mit erstem Admin starten (Zugangsdaten nur als Umgebungsvariablen, nie ins Repository):
   ```bash
   cd backend
   STARTKLAR_ADMIN_EMAIL=admin@startklar.de STARTKLAR_ADMIN_PASSWORD='Admin1234!' ./mvnw spring-boot:run
   ```
   PowerShell:
   ```powershell
   $env:STARTKLAR_ADMIN_EMAIL="admin@startklar.de"; $env:STARTKLAR_ADMIN_PASSWORD="Admin1234!"; .\mvnw.cmd spring-boot:run
   ```
2. **http://localhost:8080/pages/admin.html?modus=api** öffnen → Weiterleitung zur Admin-Anmeldung →
   mit diesen Zugangsdaten anmelden. Konten ohne Admin-Rolle werden abgewiesen.
3. Zum Testen weiterer Konten: über `/pages/auth/registrierung.html` bzw. `POST /api/auth/register`
   registrieren (oder den Demo-Nutzer `demo@startklar.de` nehmen) und im Admin-Bereich sperren, zum Admin machen, löschen.

### Demo-Modus (ohne Backend)

1. Backend starten (`backend/README.md`), dann im Browser öffnen:
   **http://localhost:8080/pages/auth/login.html** (kleiner Knopf unter dem Login) oder
   **http://localhost:8080/pages/admin-demo-login.html**
2. „Als Admin anmelden (Demo)“ klicken – es wird kein Passwort benötigt.
3. Der Admin-Bereich öffnet sich unter **http://localhost:8080/pages/admin.html** – zuerst **leer**
   (nur das eigene Admin-Konto, die Branchen und die Hilfetexte).
4. In der gelben Leiste „Beispieldaten laden“ klicken: Benutzer, Statistikwerte, Supportanfragen,
   Feedback und Protokolleinträge werden eingefügt. „Beispieldaten entfernen“ macht das wieder rückgängig.

Wer `/pages/admin.html` ohne Anmeldung öffnet, wird automatisch zur (Demo-)Anmeldung weitergeleitet.
Änderungen bleiben bis zum Schließen des Tabs erhalten.
Für die Beispieldaten ist **kein Backend nötig** – sie entstehen im Browser (`js/admin-demo-data.js`).

### Was man testen kann

| Bereich | Adresse | Ausprobieren |
| --- | --- | --- |
| Statistiken | `#statistiken` | Zeitraum 7 Tage / 30 Tage / 12 Monate umschalten |
| Benutzer | `#benutzer` | suchen, filtern, Rolle ändern, sperren/entsperren, löschen (E-Mail zur Bestätigung eingeben); beim eigenen Konto sind die Knöpfe gesperrt |
| Support | `#support` | Anfrage auswählen, antworten (Status wechselt auf „In Bearbeitung“), Status ändern, erledigte Anfrage wieder öffnen |
| Feedback | `#feedback` | nach Status und Sternen filtern, Status ändern; die Zahl im Menü sinkt |
| Branchen & Hilfetexte | `#inhalte` | Branche umbenennen, Hinweise ändern, Hilfetext eines Kapitels ändern (leerer Hilfetext → Fehlermeldung) |
| Audit-Protokoll | `#protokoll` | jede Aktion von oben erscheint hier; suchen und nach Bereich filtern |

---

## Dateien

| Datei | Inhalt | Nach Anschluss ans Backend |
| --- | --- | --- |
| `pages/admin.html` | Gerüst der Seite (Header, Menü, sechs Bereiche, Dialog) | bleibt |
| `js/pages/admin.js` | Logik der Seite: Anmeldung prüfen, Bereiche, Tabellen, Dialoge | bleibt |
| `css/admin.css` | Gestaltung, nur Variablen aus `variables.css`, Klassen mit `admin-` | bleibt |
| `js/admin-api.js` | **einzige** Datenschicht der Seite (`AdminApi`), Modus „demo“ oder „api“; im Modus „api“ ruft sie die Admin-Funktionen aus `api.js` auf | bleibt (oder Aufrufe direkt auf `Api.` umstellen) |
| `js/admin-demo-data.js` | Beispieldaten und Regeln für den Demo-Modus | **löschen** |
| `pages/admin-demo-login.html`, `js/pages/admin-demo-login.js` | Demo-Anmeldung per Klick (auch für den Knopf auf `pages/auth/login.html`) | **löschen** |

Die Admin-Funktionen in `api.js` (`getAdminUsers`, `setAdminUserRole` …) gibt es nur für Endpunkte, die im Backend
wirklich existieren – das prüft `ApiJsContractTest`. Fehlende Bereiche meldet `admin-api.js` mit Fehler 501.

---

## Vertrag mit dem Backend

Die genauen Datenformate stehen als JSDoc-Typen oben in `js/admin-api.js` (`AdminUser`, `AdminStats`,
`SupportTicket`, `FeedbackEntry`, `AdminIndustry`, `ChapterHelp`, `AuditEntry`).
Aufzählungen werden als englische Großbuchstaben übertragen (z. B. `ACTIVE`, `IN_PROGRESS`), Datumswerte als ISO-Zeichenkette.

| Methode | Pfad | Anfrage | Antwort | Funktion in `AdminApi` |
| --- | --- | --- | --- | --- |
| Stand | | | | |
| ✅ | **umgesetzt** (`AdminController`, `AdminService`, `AuditService`) | | | |
| GET | `/api/auth/me` | – | `AdminUser` oder 401 | `getCurrentUser()` |
| POST | `/api/auth/logout` | – | – | `logout()` |
| GET | `/api/admin/stats?range=7\|30\|12m` | – | `AdminStats` | `getStats(range)` |
| GET | `/api/admin/users?search=&role=&status=` | – | `AdminUser[]` | `getUsers(filter)` |
| PUT | `/api/admin/users/{id}/status` | `{"status":"LOCKED"}` | `AdminUser` | `setUserStatus(id, status)` |
| PUT | `/api/admin/users/{id}/role` | `{"role":"ADMIN"}` | `AdminUser` | `setUserRole(id, role)` |
| DELETE | `/api/admin/users/{id}` | – | 204 | `deleteUser(id)` |
| GET | `/api/admin/audit?search=&area=` | – | `AuditEntry[]` | `getAuditLog(filter)` |
| ⏳ | **noch offen** | | | |
| GET | `/api/admin/support?status=` | – | `SupportTicket[]` | `getSupportTickets(status)` |
| POST | `/api/admin/support/{id}/reply` | `{"text":"..."}` | `SupportTicket` | `replyToTicket(id, text)` |
| PUT | `/api/admin/support/{id}/status` | `{"status":"DONE"}` | `SupportTicket` | `setTicketStatus(id, status)` |
| GET | `/api/admin/feedback` | – | `FeedbackEntry[]` | `getFeedback()` |
| PUT | `/api/admin/feedback/{id}/status` | `{"status":"READ"}` | `FeedbackEntry` | `setFeedbackStatus(id, status)` |
| GET | `/api/admin/industries` | – | `AdminIndustry[]` | `getIndustries()` |
| PUT | `/api/admin/industries/{value}` | `{"label":"...","hints":["..."]}` | `AdminIndustry` | `updateIndustry(value, data)` |
| GET | `/api/admin/chapters` | – | `ChapterHelp[]` | `getChapterHelp()` |
| PUT | `/api/admin/chapters/{type}` | `{"help":"...","example":"..."}` | `ChapterHelp` | `updateChapterHelp(type, data)` |

**Einschränkungen des aktuellen Backends:** Businesspläne haben noch keinen Eigentümer und kein
Erstellungsdatum. Deshalb ist `planCount` immer 0, „Neue Businesspläne“ zeigt die Gesamtzahl ohne
Vergleich, und beim Löschen eines Kontos bleiben Pläne erhalten (TODO in `AdminService.deleteUser`).
Die Ø-Bewertung ist 0, bis es Feedback im Backend gibt.

### Regeln, die das Backend prüfen muss

Die Seite sperrt die Knöpfe nur zur Übersicht – entscheidend ist das Backend (der Demo-Modus macht es genauso vor):

- `/api/admin/...` nur für angemeldete Admins: Gast → **401**, Nutzer → **403** (NFA-20)
- eigenes Konto nicht sperren, nicht löschen, eigene Rolle nicht ändern → **400**
- den letzten Admin nicht herabstufen oder löschen → **409**
- Antwort im Support: 1–2000 Zeichen → sonst **400**; erledigte Anfrage erst wieder öffnen → **409**
- Branche: Anzeigename 1–60 Zeichen; Kapitel: Hilfetext Pflicht → sonst **400**
- jede erfolgreiche Änderung schreibt einen Eintrag ins Audit-Protokoll (FA-33), ohne Passwörter oder Planinhalte (NFA-22)
- Fehlertexte auf Deutsch im Format `{"message": "..."}` – die Seite zeigt sie direkt an

---

## Neuen Admin-Endpunkt anschließen (Schritt für Schritt)

1. Endpunkt im Backend bauen (`AdminController` → `AdminService`, DTO in `AdminDtos`, Test in `AdminControllerTest`).
2. Passende Funktion in `frontend/js/api.js` im Abschnitt „Admin-Bereich“ ergänzen (gleicher Pfad,
   gleiche JSON-Feldnamen) – sonst schlägt `ApiJsContractTest` fehl.
3. In `js/admin-api.js` im Zweig „api“ der Funktion `this.notYetAvailable()` durch den Aufruf aus `api.js` ersetzen.
4. Wenn alle Bereiche angeschlossen sind: `ADMIN_API_MODE = "api"` setzen und die Demo-Dateien entfernen (nächster Punkt).

## Demo-Modus entfernen (wenn alles im Backend ist)

1. Demo-Dateien löschen: `js/admin-demo-data.js`, `pages/admin-demo-login.html`, `js/pages/admin-demo-login.js`,
   die `<script src="/js/admin-demo-data.js">`-Zeile in `pages/admin.html` sowie in `pages/auth/login.html`
   den markierten Block „Demo-Anmeldung für den Admin-Bereich“ und die vier Skripte am Seitenende.
   Die Demo-Leiste in `admin.html` (`#demo-banner`) und die Funktionen `updateDemoBanner`/`toggleSampleData`
   in `admin.js` können dann ebenfalls entfallen.
2. In `js/pages/admin.js` die Weiterleitung prüfen: ohne Admin-Rechte → `/pages/auth/login.html` (sobald dort angebunden, #72).
3. Für Admins einen Link „Admin“ im Header der übrigen Seiten ergänzen (nur sichtbar, wenn `role === "ADMIN"`).

---

## Noch offen / Ideen

- Seiten für Nutzer, die Daten liefern: Feedback-Button (FA-29) und Kontaktformular → Supportanfrage (FA-31).
- Antworten des Supports im Profil anzeigen (FA-32, Absprache mit der Profilseite).
- Größere Datenmengen: Seitenweise Laden für Benutzer und Audit-Protokoll (z. B. `?page=0&size=50`).
