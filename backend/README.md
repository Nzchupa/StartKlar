# StartKlar – Backend

Java 21 · Spring Boot 4.1 · Maven

Das Backend stellt die Schnittstelle `/api/...` bereit und liefert gleichzeitig das
Frontend aus dem Ordner `../frontend` aus. Es reicht also, nur das Backend zu starten.

## Voraussetzungen

- **JDK 21** installiert. Prüfen im Terminal: `java -version` → muss `21` anzeigen.
  Download z. B. [Eclipse Temurin 21](https://adoptium.net/temurin/releases/?version=21).
- Maven muss **nicht** installiert sein. Das Skript `mvnw` (Maven Wrapper) lädt
  beim ersten Start automatisch die richtige Version herunter.

## Starten

Im Terminal in den Ordner `backend` wechseln:

```bash
cd backend
```

| | Windows (PowerShell / CMD) | macOS / Linux |
| --- | --- | --- |
| Starten | `.\mvnw.cmd spring-boot:run` | `./mvnw spring-boot:run` |
| Tests ausführen | `.\mvnw.cmd test` | `./mvnw test` |
| Bauen (JAR) | `.\mvnw.cmd clean package` | `./mvnw clean package` |

Der erste Start dauert etwas länger (Downloads). Danach:

- **http://localhost:8080** → Startseite (Frontend)
- **http://localhost:8080/api/status** → `{"status":"ok","application":"StartKlar"}`

Beenden mit **Strg + C** im Terminal.

### In Eclipse

1. **File → Import… → Maven → Existing Maven Projects** → Ordner `backend` wählen → **Finish**.
2. `src/main/java/de/startklar/StartKlarApplication.java` öffnen.
3. Rechtsklick → **Run As → Java Application**.

## Ordnerstruktur

```
backend/
├── pom.xml
├── mvnw, mvnw.cmd, .mvn/
└── src/
    ├── main/
    │   ├── java/de/startklar/
    │   │   ├── StartKlarApplication.java
    │   │   ├── controller/
    │   │   ├── service/
    │   │   ├── repository/
    │   │   ├── model/
    │   │   ├── dto/
    │   │   ├── config/
    │   │   └── exception/
    │   └── resources/
    │       └── application.properties
    └── test/java/de/startklar/
```

In jedem Paket liegt eine `package-info.java`. Dort steht, was in das Paket gehört,
wie Klassen heißen sollen und welche Regeln gelten. **Vor dem ersten Arbeiten in einem
Paket bitte lesen.**

## So läuft eine Anfrage

```
Browser / Frontend
      │  GET /api/plans
      ▼
Controller   nimmt die Anfrage an, gibt DTO als JSON zurück
      │
      ▼
Service      Logik und Berechnungen
      │
      ▼
Repository   Daten speichern und laden
```

Keine Schicht wird übersprungen: Der Controller ruft nie direkt das Repository auf.

## Neuen Endpunkt hinzufügen

Vorlage ist `controller/StatusController.java` mit `dto/StatusResponse.java`.

1. **Model** in `model/` anlegen (falls nötig), z. B. `BusinessPlan`.
2. **Repository** in `repository/`, z. B. `BusinessPlanRepository` mit `@Repository`.
3. **Service** in `service/`, z. B. `BusinessPlanService` mit `@Service`.
4. **DTOs** in `dto/`, z. B. `BusinessPlanRequest`, `BusinessPlanResponse`.
5. **Controller** in `controller/`, z. B. `BusinessPlanController` mit `@RestController`
   und `@RequestMapping("/api/plans")`.
6. **Test** in `src/test/java/de/startklar/...` (Vorlage: `StatusControllerTest`).
7. Endpunkt unten in die Tabelle eintragen, damit das Frontend-Team ihn kennt.
8. Passende Funktion in `frontend/js/api.js` ergänzen. Der Test `ApiJsContractTest` prüft automatisch,
   ob jeder Endpunkt eine Funktion in `api.js` hat und ob Pfade und JSON-Feldnamen übereinstimmen.

## Endpunkte

| Methode | Pfad | Beschreibung | Antwort |
| --- | --- | --- | --- |
| GET | `/api/status` | Prüft, ob das Backend läuft | `{"status":"ok","application":"StartKlar"}` |
| GET | `/api/plans/{id}/chapters` | Lädt alle Kapitel eines Businessplans | Kapitelliste als JSON |
| PUT | `/api/plans/{id}/chapters/{type}` | Speichert Inhalt und Status eines Kapitels | Aktualisierter Businessplan |
| POST | `/api/auth/register` | Registriert einen Benutzer | 201 – Benutzerdaten |
| POST | `/api/auth/login` | Meldet einen Benutzer an | 200 – Benutzerdaten |
| POST | `/api/auth/logout` | Beendet die aktuelle Sitzung | 204 – Keine Antwortdaten |
| GET | `/api/auth/me` | Liefert den angemeldeten Benutzer | 200 – Benutzerdaten |

### Kapitel speichern und laden

- Kapitelinhalte und Bearbeitungsstatus bleiben nach einem Neustart erhalten.
- Das zuletzt bearbeitete Kapitel wird in `lastChapter` gespeichert.
- Der Test `saveAndLoadChapter` prüft das Speichern und Laden eines Kapitels.

## Authentifizierung und Benutzerkonten

Die Registrierung und Anmeldung erfolgen über die REST-Schnittstelle `/api/auth`.

### Benutzermodell

Ein Benutzer besitzt folgende Attribute:

- `id`
- `name`
- `email` (eindeutig)
- `passwordHash`
- `role`
- `status`
- `createdAt`
- `lastLoginAt`

Verfügbare Rollen:

- `USER`
- `ADMIN`

Verfügbare Kontostatus:

- `ACTIVE`
- `LOCKED`

Neu registrierte Benutzer erhalten standardmäßig die Rolle `USER`
und den Status `ACTIVE`.

### Registrierung

**POST `/api/auth/register`**

```json
{
  "name": "Max Mustermann",
  "email": "max@example.de",
  "password": "Test1234!"
}
```

Erfolgreiche Antwort: `201 Created`

```json
{
  "id": 1,
  "name": "Max Mustermann",
  "email": "max@example.de",
  "role": "USER"
}
```

Die Registrierung startet keine automatische Anmeldung.

### Anmeldung

**POST `/api/auth/login`**

```json
{
  "email": "max@example.de",
  "password": "Test1234!"
}
```

Bei erfolgreicher Anmeldung wird eine HTTP-Session erstellt.
Die Antwort enthält die Benutzerdaten ohne Passwort oder Passwort-Hash.

### Aktueller Benutzer

**GET `/api/auth/me`**

Liefert die Daten des aktuell angemeldeten Benutzers einschließlich seiner Rolle.

Ohne gültige Anmeldung wird `401 Unauthorized` zurückgegeben.

### Abmeldung

**POST `/api/auth/logout`**

Die aktuelle HTTP-Session wird beendet.

Erfolgreiche Antwort: `204 No Content`.

### Passwortsicherheit

- Passwörter werden mit BCrypt gehasht.
- Passwörter werden nicht im Klartext in der Datenbank gespeichert.
- Passwörter und Passwort-Hashes werden nicht über die Authentifizierungsendpunkte zurückgegeben.
- Das Passwort muss mindestens acht Zeichen enthalten.
- BCrypt-Passwörter dürfen maximal 72 UTF-8-Bytes enthalten.
- Gesperrte Benutzer können sich nicht anmelden.
- Bei erfolgreicher Anmeldung wird eine neue Session erstellt.

### Fehlermeldungen

Fehlermeldungen werden über den `GlobalExceptionHandler`
im JSON-Format zurückgegeben.

| HTTP-Status | Bedeutung |
| --- | --- |
| 400 Bad Request | Ungültige oder fehlende Eingaben |
| 401 Unauthorized | Falsche Anmeldedaten oder keine Anmeldung |
| 403 Forbidden | Benutzerkonto gesperrt |
| 409 Conflict | E-Mail-Adresse bereits registriert |

Beispiel:

```json
{
  "message": "E-Mail oder Passwort falsch"
}
```

Weitere Fehlermeldungen:

- `E-Mail ist bereits registriert`
- `Dieses Konto ist gesperrt.`
- `Nicht angemeldet.`

## Demo-Zugänge

Beim Start legt das Backend fehlende Demo-Konten an: einen Admin, drei Benutzer und ein gesperrtes Konto.
Die Login-Seite zeigt sie zum Anklicken. Alle Zugangsdaten: [MVP-API.md](MVP-API.md#demo-zugänge).

Ausschalten: `startklar.demo.enabled=false` in `application.properties`. Vor einem echten Einsatz
ist das Pflicht, denn die Passwörter sind öffentlich bekannt. Schon angelegte Demo-Konten bleiben
dabei bestehen und müssen gelöscht werden.

## Frontend-Anbindung

Die Authentifizierung kann über `frontend/js/api.js` verwendet werden.

```javascript
await Api.register(name, email, password);
await Api.login(email, password);
await Api.getCurrentUser();
await Api.logout();
```

Alle Anfragen verwenden die bestehende Funktion `Api.request()`.

## Authentifizierungstests

Die Klasse `AuthControllerTest` prüft folgende Funktionen:

- `registerUser` – erfolgreiche Registrierung
- `duplicateEmail` – bereits registrierte E-Mail-Adresse
- `loginSuccess` – erfolgreiche Anmeldung
- `loginWrongPassword` – falsches Passwort
- `currentUserWithoutLogin` – Zugriff ohne Anmeldung
- `sessionAndLogout` – Sitzung und Abmeldung
- `invalidRegistration` – ungültige Registrierungsdaten
- `loginLockedUser` – gesperrtes Benutzerkonto

Tests ausführen:

```powershell
.\mvnw.cmd test
```

## Regeln

- Klassen, Methoden und Variablen auf **Englisch**, Kommentare und JavaDoc auf **Deutsch**.
- Jede öffentliche Klasse und Methode bekommt JavaDoc (NFA-07).
- Geldbeträge mit `BigDecimal`, nicht mit `double` (NFA-16).
- Vor jedem Pull Request: `mvnw test` muss grün sein.
- Endpunkt geändert oder umbenannt? Dann `frontend/js/api.js` im selben Pull Request anpassen,
  sonst schlägt `ApiJsContractTest` fehl.
- Code, der mit KI erstellt wurde, muss man selbst erklären können.

## Häufige Probleme

| Problem | Lösung |
| --- | --- |
| `Port 8080 was already in use` | Läuft das Backend schon in einem anderen Fenster? Dort mit Strg + C beenden. |
| `release version 21 not supported` | Es ist ein älteres JDK aktiv. JDK 21 installieren, `JAVA_HOME` darauf setzen. |
| `JAVA_HOME not found` | `JAVA_HOME` auf den JDK-21-Ordner setzen und das Terminal neu öffnen. |
| `./mvnw: Permission denied` (macOS/Linux) | einmal `chmod +x mvnw` ausführen. |
| Startseite zeigt Fehler 404 | Backend im Ordner `backend` oder im Projekt-Hauptordner starten, nicht woanders. |
| `401 Unauthorized` | Benutzer muss sich zuerst anmelden. |
| `403 Forbidden` | Das Benutzerkonto ist gesperrt. |
| `409 Conflict` | Die E-Mail-Adresse ist bereits registriert. |

### Datenbankfehler nach einem `git pull`

Meldet das Backend `Column ... not found` oder `NULL not allowed for column ...`, passt die lokale
Datenbank nicht mehr zum Code. `spring.jpa.hibernate.ddl-auto=update` ergänzt nur neue Spalten,
benennt aber keine um und löscht keine.

Lösung: Backend stoppen, den Ordner `.startklar` im Benutzerordner löschen (Windows:
`C:\Users\<Name>\.startklar`) und das Backend neu starten. **Alle lokalen Konten und Pläne gehen
dabei verloren**, die Demo-Konten entstehen neu.

## Admin-Bereich (@author Nazar Chuprii)

Nur für angemeldete Admins: ohne Anmeldung **401**, ohne Admin-Rolle oder gesperrt **403** (NFA-20).
Code: `AdminController`, `AdminService`, `AuditService`, `AdminInitializer`; Tests: `AdminControllerTest`.

| Methode | Pfad | Anfrage | Antwort |
| --- | --- | --- | --- |
| GET | `/api/admin/users?search=&role=&status=` | – | Liste der Konten (ohne Passwort-Hash) |
| PUT | `/api/admin/users/{id}/status` | `{"status":"LOCKED"}` | Konto |
| PUT | `/api/admin/users/{id}/role` | `{"role":"ADMIN"}` | Konto |
| DELETE | `/api/admin/users/{id}` | – | 204 |
| GET | `/api/admin/stats?range=7\|30\|12m` | – | zusammengefasste Statistik |
| GET | `/api/admin/audit?search=&area=` | – | Audit-Protokoll, neueste zuerst |

Regeln: eigenes Konto nicht sperren/löschen, eigene Rolle nicht ändern (400); letzter Admin bleibt (409); jede Änderung landet im Audit-Protokoll.

Für die Entwicklung reicht der Demo-Admin (siehe „Demo-Zugänge“).

**Eigener erster Admin** – wird beim Start angelegt, wenn diese Umgebungsvariablen gesetzt sind (nie ins Repository schreiben):

```bash
STARTKLAR_ADMIN_EMAIL=chef@example.de STARTKLAR_ADMIN_PASSWORD='...' ./mvnw spring-boot:run
```

PowerShell (Variablen gelten, solange das Fenster offen ist):

```powershell
$env:STARTKLAR_ADMIN_EMAIL = "chef@example.de"
$env:STARTKLAR_ADMIN_PASSWORD = "..."
.\mvnw.cmd spring-boot:run
```

Das Passwort braucht mindestens 8 Zeichen. Gibt es das Konto schon, wird es beim Start zum Admin gemacht. Danach kann man sich unter `/pages/auth/login.html` anmelden und landet direkt im Admin-Bereich.

Frontend, Datenformate und geplante Endpunkte (Support, Feedback, Inhalte): [frontend/ADMIN.md](../frontend/ADMIN.md).
