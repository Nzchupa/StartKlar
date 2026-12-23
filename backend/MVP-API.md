# StartKlar – MVP REST-API

Stand: 07.12.2026 – Implementierungsstand für lokale Demo.
Alle Geldwerte in EUR pro Monat.

Registrierung und Anmeldung erfolgen über eine HTTP-Session.
Die Anwendung ist weiterhin für den lokalen Betrieb vorgesehen.

Die Antworten aller schreibenden Plan-Endpunkte enthalten den vollständigen aktualisierten Plan.

## Businessplan-Endpunkte

| Methode | Pfad | JSON-Anfrage | Antwort (200, POST 201) |
|---|---|---|---|
| GET | `/api/status` | – | `{"status":"ok","application":"StartKlar"}` |
| GET | `/api/industries` | – | `[{"value":"GASTRONOMIE","label":"Gastronomie"},...]` |
| POST | `/api/plans` | `{"name":"Café","industry":"GASTRONOMIE"}` | Plan |
| GET | `/api/plans` | – | Array von Plänen |
| GET | `/api/plans/{id}` | – | Plan |
| GET | `/api/plans/{id}/chapters` | – | Array von Kapiteln |
| PUT | `/api/plans/{id}/chapters/{type}` | `{"content":"Flyer","completed":true}` | Plan |
| PUT | `/api/plans/{id}/last-chapter` | `{"type":"TEAM"}` | Plan |
| GET | `/api/plans/{id}/employees` | – | Mitarbeiterliste |
| POST | `/api/plans/{id}/employees` | `{"position":"Verkauf","salary":4500}` | Plan |
| PUT | `/api/plans/{id}/employees/{eid}` | `{"position":"Verkauf","salary":5000}` | Plan |
| DELETE | `/api/plans/{id}/employees/{eid}` | – | Plan |
| GET | `/api/plans/{id}/costs` | – | Kostenliste |
| POST | `/api/plans/{id}/costs` | `{"name":"Miete","amount":2500}` | Plan |
| PUT | `/api/plans/{id}/costs/{cid}` | `{"name":"Miete","amount":6000}` | Plan |
| DELETE | `/api/plans/{id}/costs/{cid}` | – | Plan |
| PUT | `/api/plans/{id}/revenue` | `{"revenue":10000}` | Plan |
| GET | `/api/plans/{id}/finances` | – | Finanzübersicht |

## Antwortstruktur

```json
{
  "id": 1,
  "name": "Café",
  "industry": "GASTRONOMIE",
  "lastChapter": "FINANCE",
  "completedChapters": 1,
  "chapters": [
    {"type":"BUSINESS_IDEA","title":"Geschäftsidee","help":"...","example":"...","content":"Mobiles Café","completed":true}
  ],
  "employees": [{"id":"<UUID>","position":"Verkauf","salary":4500.00}],
  "costs": [{"id":"<UUID>","name":"Miete","amount":2500.00}],
  "finances": {"revenue":10000.00,"employeeCosts":4500.00,"otherCosts":2500.00,"totalCosts":7000.00,"profit":3000.00}
}
```

Die Kapitel-Liste enthält immer alle fünf Kapitel:
BUSINESS_IDEA, MARKET_ANALYSIS, MARKETING, TEAM, FINANCE.

IDs für Mitarbeiter/Kosten aus der Antwort übernehmen, niemals selbst raten.

Fehlermeldungen: 400 oder 404 mit `{"message":"..."}`.
Frontend soll `response.ok` prüfen.

Beim Kapitelwechsel zuerst Inhalt speichern, anschließend `last-chapter` setzen;
beim Öffnen `lastChapter` auswerten.

Summen immer aus `finances` verwenden.
Den Monatszeitraum deutlich kennzeichnen.

Die DTO-Definitionen befinden sich in `PlanDtos.java`.

## Authentifizierung

Die Authentifizierung erfolgt über die REST-Schnittstelle `/api/auth`.

### Authentifizierungsendpunkte

| Methode | Pfad | JSON-Anfrage | Erfolgreiche Antwort |
|---|---|---|---|
| POST | `/api/auth/register` | `{"name":"Max","email":"max@example.de","password":"Test1234!"}` | 201 – Benutzerdaten |
| POST | `/api/auth/login` | `{"email":"max@example.de","password":"Test1234!"}` | 200 – Benutzerdaten |
| POST | `/api/auth/logout` | – | 204 – No Content |
| GET | `/api/auth/me` | – | 200 – Benutzerdaten |
| PUT | `/api/auth/profile` | `{"name":"Max","email":"max@example.de","avatar":""}` | 200 – Benutzerdaten |
| PUT | `/api/auth/password` | `{"currentPassword":"Test1234!","newPassword":"Neu12345!"}` | 200 – Bestätigung |
| DELETE | `/api/auth/account` | – | 204 – No Content |

### Registrierung

POST `/api/auth/register`

Anfrage:

```json
{
  "name": "Max Mustermann",
  "email": "max@example.de",
  "password": "Test1234!"
}
```

Antwort: `201 Created`

```json
{
  "id": 1,
  "name": "Max Mustermann",
  "email": "max@example.de",
  "role": "USER"
}
```

Die E-Mail-Adresse muss eindeutig sein.
Das Passwort muss mindestens acht Zeichen enthalten
und darf maximal 72 UTF-8-Bytes umfassen.

Neue Benutzer erhalten automatisch die Rolle `USER`
und den Kontostatus `ACTIVE`.

Nach der Registrierung muss sich der Benutzer separat anmelden.

### Anmeldung

POST `/api/auth/login`

Anfrage:

```json
{
  "email": "max@example.de",
  "password": "Test1234!"
}
```

Antwort: `200 OK`

```json
{
  "id": 1,
  "name": "Max Mustermann",
  "email": "max@example.de",
  "role": "USER"
}
```

Bei erfolgreicher Anmeldung wird eine HTTP-Session erstellt
und `lastLoginAt` aktualisiert.

Der Browser verwendet das Session-Cookie `JSESSIONID`
für nachfolgende Anfragen.

### Aktueller Benutzer

GET `/api/auth/me`

Antwort: `200 OK`

```json
{
  "id": 1,
  "name": "Max Mustermann",
  "email": "max@example.de",
  "role": "USER"
}
```

Ohne gültige Anmeldung wird `401 Unauthorized` zurückgegeben.

### Abmeldung

POST `/api/auth/logout`

Die aktuelle HTTP-Session wird beendet.

Antwort: `204 No Content`

Nach der Abmeldung liefert `/api/auth/me`
den Status `401 Unauthorized`.

## Benutzerrollen und Kontostatus

### Rollen

| Rolle | Beschreibung |
|---|---|
| USER | Registrierter Benutzer |
| ADMIN | Administrator |

### Kontostatus

| Status | Beschreibung |
|---|---|
| ACTIVE | Benutzerkonto aktiv |
| LOCKED | Benutzerkonto gesperrt |

Gesperrte Benutzer können sich nicht anmelden.

Die Rollenverwaltung und die Absicherung der Businessplan-Endpunkte
sind nicht Bestandteil der aktuellen Authentifizierungsimplementierung.

## Fehlerbehandlung

Fehlermeldungen werden über den `GlobalExceptionHandler`
im JSON-Format zurückgegeben.

| HTTP-Status | Bedeutung |
|---|---|
| 400 Bad Request | Fehlende oder ungültige Eingaben |
| 401 Unauthorized | Falsche Anmeldedaten oder keine Anmeldung |
| 403 Forbidden | Benutzerkonto gesperrt |
| 409 Conflict | E-Mail-Adresse bereits registriert |

Beispiele:

```json
{
  "message": "E-Mail oder Passwort falsch"
}
```

```json
{
  "message": "E-Mail ist bereits registriert"
}
```

```json
{
  "message": "Dieses Konto ist gesperrt."
}
```

```json
{
  "message": "Nicht angemeldet."
}
```

## Passwortsicherheit

- Passwörter werden mit BCrypt gehasht.
- Passwörter werden nicht im Klartext gespeichert.
- Passwort und Passwort-Hash werden nicht in API-Antworten ausgegeben.
- Die Authentifizierung erfolgt über eine serverseitige HTTP-Session.

Die DTO-Definitionen befinden sich in `AuthDtos.java`.

## Demo-Zugänge

Mit `startklar.demo.enabled=true` (Standard in `application.properties`) legt das Backend
beim Start fehlende Demo-Konten an. Die Login-Seite zeigt sie zum Anklicken.

| Rolle | E-Mail | Passwort |
|---|---|---|
| Admin | admin@startklar.de | Admin1234! |
| Benutzer | demo@startklar.de | Demo1234! |
| Benutzer | anna.schmidt@startklar.de | Anna1234! |
| Benutzer | max.mueller@startklar.de | Max12345! |
| Benutzer (gesperrt) | gesperrt@startklar.de | Gesperrt1! |

GET `/api/demo/accounts` liefert die Liste (`name`, `email`, `password`, `role`, `locked`).

Die Konten sind nur für lokale Entwicklung und Präsentationen gedacht. Vor einem echten
Einsatz `startklar.demo.enabled=false` setzen und vorhandene Demo-Konten löschen.
Der Endpunkt antwortet dann mit 404.

## Frontend-Anbindung

Die Funktionen befinden sich in `frontend/js/api.js`.

| Funktion | Endpunkt |
|---|---|
| `register(name, email, password)` | POST `/api/auth/register` |
| `login(email, password)` | POST `/api/auth/login` |
| `logout()` | POST `/api/auth/logout` |
| `getCurrentUser()` | GET `/api/auth/me` |
| `updateProfile(name, email, avatar)` | PUT `/api/auth/profile` |
| `changePassword(currentPassword, newPassword)` | PUT `/api/auth/password` |
| `deleteAccount()` | DELETE `/api/auth/account` |
| `getDemoAccounts()` | GET `/api/demo/accounts` |

## Testablauf – Businessplan

1. Plan erstellen, fünf leere Kapitel und Branchen prüfen.
2. Text im ersten Kapitel speichern, zum nächsten wechseln, Browser neu öffnen.
3. Umsatz 10000, Personal 4500, sonstige Kosten 2500 eintragen: Gewinn 3000.
4. Kosten auf 6000 und Personal auf 5000 setzen: Verlust 1000.
5. Kosten/Mitarbeiter löschen: Summen aktualisiert.
6. Server stoppen und neu starten. Plan und letzte Seite müssen erhalten bleiben.
7. Negativen Betrag und nicht existierende ID prüfen.

## Testablauf – Authentifizierung

1. Neuen Benutzer registrieren: 201.
2. Dieselbe E-Mail-Adresse erneut registrieren: 409.
3. Mit korrektem Passwort anmelden: 200.
4. Mit falschem Passwort anmelden: 401.
5. Aktuellen Benutzer über `/api/auth/me` abrufen: 200.
6. Benutzer abmelden: 204.
7. Ohne Anmeldung `/api/auth/me` aufrufen: 401.
8. Ungültige Registrierungsdaten senden: 400.
9. Anmeldung eines gesperrten Benutzers prüfen: 403.
10. Anmeldung mit dem Demo-Benutzer prüfen: 200.

Automatisierte Authentifizierungstests befinden sich
in `AuthControllerTest.java`, `AuthAccountTest.java` und `DemoControllerTest.java`.

## Datenbank und Persistenz

Die lokale Datenbank liegt standardmäßig unter
`${user.home}/.startklar/startklar.mv.db`
außerhalb des Git-Repositorys.

Optional kann `STARTKLAR_DB_PATH` gesetzt werden
(Pfad ohne Dateiendung).

Die Testdatenbank im Maven-Test ist absichtlich flüchtig;
die Neustart-Persistenz muss separat im lokalen Lauf geprüft werden.