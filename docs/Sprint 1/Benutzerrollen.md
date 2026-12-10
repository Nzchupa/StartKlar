# Benutzerrollen und Berechtigungen

**StartKlar – Businessplantool** · Gruppe 5 · Stand: 04.12.2026 · Version 0.2 · Entwurf, wird im Team abgestimmt

Dieses Dokument legt fest, welche Rollen es in StartKlar gibt und was jede Rolle darf. Es ist die Grundlage für Login, Admin-Bereich, Gast-Ansicht, die Use Cases pro Rolle und die Rechteprüfung im Backend. Ein klickbarer Prototyp des Admin-Bereichs liegt unter [`docs/Design/Admin-Prototyp.html`](../Design/Admin-Prototyp.html).

---

## 1. Überblick

| Rolle | Wer ist das? | Konto nötig |
| --- | --- | --- |
| **Gast** | Besucher, der StartKlar kennenlernen will und noch kein Konto hat | nein |
| **Nutzer** (Gründer/in) | Registrierte Person, die einen oder mehrere Businesspläne erstellt | ja |
| **Admin** | Betreiber von StartKlar (Mitglied des Projektteams), pflegt die Anwendung | ja |

Jedes Konto hat genau **eine** Rolle. Ein Admin ist kein „Super-Nutzer“: Er verwaltet die Anwendung, aber er arbeitet nicht in fremden Businessplänen.

---

## 2. Die Rollen im Detail

### 2.1 Gast

- Sieht die Startseite mit einer Erklärung von StartKlar, den Ablauf (Kapitel, Finanzplan) und Beispiele.
- Kann die Hilfetexte, das Glossar sowie Impressum, Datenschutzerklärung und Nutzungsbedingungen lesen.
- Kann sich registrieren und anmelden.
- Kann über das Kontaktformular eine Supportanfrage stellen (FA-31).
- Kann **keine** Businesspläne anlegen oder speichern.

### 2.2 Nutzer (Gründer/in)

- Hat alle Rechte des Gastes.
- Legt Businesspläne an, bearbeitet sie und löscht sie (FA-02, FA-03, FA-09).
- Füllt die Kapitel aus, trägt Mitarbeiter und Kosten ein und sieht Gewinn bzw. Verlust (FA-14, FA-16).
- Exportiert eigene Pläne als Datei (FA-08, FA-19).
- Sieht und bearbeitet **nur die eigenen** Businesspläne (NFA-14).
- Verwaltet das eigene Konto: Passwort ändern, Konto mit allen Daten löschen (FA-26, NFA-04).
- Gibt Feedback zur Anwendung (FA-29) und stellt Supportanfragen; Antworten des Supports sieht er im Profil (FA-31, FA-32).

### 2.3 Admin

- Sieht eine Liste aller Konten (E-Mail, Rolle, Registrierungsdatum, Status).
- Kann Konten sperren, entsperren und löschen, z. B. bei Missbrauch oder auf Wunsch des Nutzers.
- Pflegt die Inhalte der Anwendung: Branchenliste, Hilfetexte, Beispiele, Glossar.
- Sieht nur Kennzahlen zu Businessplänen (z. B. Anzahl pro Nutzer), **nicht deren Inhalt**.
- Hat selbst keine eigenen Businesspläne. Wer testen will, nutzt ein zweites Konto mit der Rolle Nutzer.
- Vergibt und entzieht die Rolle „Admin“ (FA-27). Die eigene Rolle kann er nicht ändern; mindestens ein Admin muss immer bestehen bleiben.
- Sieht zusammengefasste Statistiken zur Nutzung, z. B. neue Benutzer pro Woche (FA-28).
- Bearbeitet Feedback und Supportanfragen (FA-30, FA-32).
- Alle seine Aktionen werden im Audit-Protokoll gespeichert (FA-33).

---

## 3. Rechtematrix

✔ = erlaubt · ✘ = nicht erlaubt · (eigene) = nur für eigene Daten

| Aktion | Gast | Nutzer | Admin | Bezug |
| --- | :---: | :---: | :---: | --- |
| Startseite, Hilfetexte, Glossar ansehen | ✔ | ✔ | ✔ | FA-05, FA-15 |
| Impressum, Datenschutz, Nutzungsbedingungen ansehen | ✔ | ✔ | ✔ | NFA-04 |
| Registrieren | ✔ | – | – | FA-01 |
| Anmelden / Abmelden | ✔ | ✔ | ✔ | FA-01 |
| Businessplan anlegen | ✘ | ✔ | ✘ | FA-02 |
| Businessplan ansehen und bearbeiten | ✘ | ✔ (eigene) | ✘ | FA-03, NFA-14 |
| Businessplan löschen | ✘ | ✔ (eigene) | ✘ | FA-09 |
| Mitarbeiter und Kosten eintragen | ✘ | ✔ (eigene) | ✘ | FA-16 |
| Gewinn / Verlust ansehen | ✘ | ✔ (eigene) | ✘ | FA-14 |
| Businessplan exportieren | ✘ | ✔ (eigene) | ✘ | FA-08, FA-19 |
| Passwort ändern | ✘ | ✔ (eigenes) | ✔ (eigenes) | NFA-03 |
| Eigenes Konto mit allen Daten löschen | ✘ | ✔ | ✘ | FA-26, NFA-04 |
| Supportanfrage stellen | ✔ | ✔ | – | FA-31 |
| Feedback abgeben | ✘ | ✔ | – | FA-29 |
| Liste aller Konten ansehen | ✘ | ✘ | ✔ | FA-23 |
| Konto sperren / entsperren / löschen | ✘ | ✘ | ✔ (nicht eigenes) | FA-24 |
| Rolle eines Kontos ändern | ✘ | ✘ | ✔ (nicht eigene) | FA-27 |
| Statistiken ansehen | ✘ | ✘ | ✔ | FA-28 |
| Feedback einsehen und Status ändern | ✘ | ✘ | ✔ | FA-30 |
| Supportanfragen beantworten | ✘ | ✘ | ✔ | FA-32 |
| Audit-Protokoll ansehen | ✘ | ✘ | ✔ | FA-33 |
| Branchen, Hilfetexte, Glossar pflegen | ✘ | ✘ | ✔ | FA-25 |
| Inhalt fremder Businesspläne ansehen | ✘ | ✘ | ✘ | NFA-14, DSGVO |

---

## 4. Entscheidungen und Begründungen

| Frage | Entscheidung (Vorschlag) | Begründung |
| --- | --- | --- |
| Darf der Admin Businesspläne lesen? | **Nein**, nur Kennzahlen | Businesspläne enthalten Geschäftsideen und Finanzdaten. Datensparsamkeit nach DSGVO; NFA-14 gilt auch für den Admin. |
| Darf ein Gast einen Plan ausprobieren? | **Nein**, ein Gast sieht nur Beispiele | Ein Plan ohne Konto müsste trotzdem gespeichert werden. Das macht Datenhaltung und Löschung unnötig kompliziert. Kann in einem späteren Sprint als „Demo-Modus“ ergänzt werden. |
| Wie entsteht der erste Admin? | Wird beim ersten Start fest angelegt (Zugangsdaten nicht im Repository) | Kein Registrierungsweg zum Admin, damit sich niemand selbst Admin-Rechte geben kann. |
| Kann ein Konto mehrere Rollen haben? | **Nein**, genau eine Rolle | Einfacher zu prüfen und zu testen. |
| Was passiert beim Löschen eines Kontos? | Konto und alle zugehörigen Businesspläne werden endgültig gelöscht; Feedback und Supportanfragen werden gelöscht oder anonymisiert | Recht auf Löschung (Art. 17 DSGVO), NFA-04, NFA-21. |
| Wie werden weitere Admins ernannt? | Nur ein bestehender Admin kann ein Konto zum Admin machen (FA-27) | Es gibt keinen Weg, sich selbst Admin-Rechte zu geben. |
| Darf der letzte Admin herabgestuft werden? | **Nein**, das wird verhindert | Sonst kann niemand mehr die Anwendung verwalten. |
| Braucht der Admin eine Moderation von Inhalten? | **Nein** | Businesspläne sind privat und für Admins nicht sichtbar; es gibt keine öffentlichen Inhalte. „Moderation“ beschränkt sich auf das Sperren von Konten. |

Offene Punkte für das Gespräch mit dem Stakeholder:
- ~~Reicht es, wenn der Admin Konten sperren kann, oder braucht er weitere Funktionen?~~ Beantwortet durch FA-27 bis FA-33 (Rollenvergabe, Statistiken, Feedback, Support, Audit-Protokoll).
- Soll ein Gast später einen Demo-Plan ohne Speichern ausprobieren können?

---

## 5. Auswirkungen auf die Anforderungen

Vorschlag für neue funktionale Anforderungen (Ergänzung im Anforderungsdokument):

| ID | Anforderung | Priorität | Akzeptanzkriterium |
| --- | --- | --- | --- |
| FA-22 | Das System muss Gästen ohne Konto eine Startseite mit Erklärung und Beispielen anzeigen. | Must | Ohne Anmeldung sind Startseite, Hilfetexte und Rechtstexte erreichbar; Seiten mit Businessplänen leiten zur Anmeldung weiter. |
| FA-23 | Das System muss Administratoren eine Übersicht aller Konten anzeigen. | Should | Ein angemeldeter Admin sieht alle Konten mit E-Mail, Rolle und Status; ein Nutzer erreicht diese Seite nicht. |
| FA-24 | Das System soll Administratoren ermöglichen, Konten zu sperren, zu entsperren und zu löschen. | Should | Ein gesperrtes Konto kann sich nicht anmelden; Löschen erfolgt erst nach Bestätigung. |
| FA-25 | Das System soll Administratoren ermöglichen, Branchen und Hilfetexte zu pflegen. | Could | Eine neue Branche erscheint nach dem Speichern in der Auswahl beim Anlegen eines Plans. |
| FA-26 | Das System muss Nutzern ermöglichen, ihr Konto mit allen Daten zu löschen. | Must | Nach Bestätigung sind Konto und alle Businesspläne entfernt; eine Anmeldung ist nicht mehr möglich. |
| FA-27 | Das System soll Administratoren ermöglichen, die Rolle eines Kontos zwischen „Nutzer“ und „Admin“ zu ändern. | Should | Änderung erst nach Bestätigung; eigene Rolle nicht änderbar; der letzte Admin kann nicht herabgestuft werden; Eintrag im Audit-Protokoll. |
| FA-28 | Das System soll Administratoren zusammengefasste Statistiken zur Nutzung anzeigen. | Should | Neue Benutzer (7 Tage, 30 Tage, 12 Monate), Benutzer gesamt, neue Pläne, Pläne je Branche, Abbruchstellen; keine Planinhalte, keine Einzelpersonen. |
| FA-29 | Das System soll Nutzern ermöglichen, Feedback zur Anwendung abzugeben. | Should | Bewertung 1–5 Sterne mit optionalem Kommentar über Feedback-Button und nach Abschluss eines Plans; Bestätigung nach dem Senden. |
| FA-30 | Das System kann Administratoren ermöglichen, Feedback einzusehen und zu bearbeiten. | Could | Liste mit Durchschnitt und Verteilung, Filter nach Bewertung und Status, Status „Neu“, „Gelesen“, „Umgesetzt“. |
| FA-31 | Das System soll Gästen und Nutzern ermöglichen, eine Supportanfrage über ein Kontaktformular zu stellen. | Should | Kategorie, Betreff, Nachricht (Gäste zusätzlich E-Mail); Pflichtfelder geprüft; Eingangsbestätigung. |
| FA-32 | Das System kann Administratoren ermöglichen, Supportanfragen zu bearbeiten. | Could | Status „Offen“, „In Bearbeitung“, „Erledigt“; Antworten und Wiederöffnen möglich; Nutzer sehen Antworten im Profil. |
| FA-33 | Das System soll alle Aktionen von Administratoren in einem Audit-Protokoll speichern. | Should | Zeitpunkt, Admin und Aktion werden gespeichert; Einträge sind über die Oberfläche nicht änderbar oder löschbar und durchsuchbar. |

Neue nichtfunktionale Anforderungen:

| ID | Kategorie | Anforderung | Priorität | Akzeptanzkriterium |
| --- | --- | --- | --- | --- |
| NFA-20 | Zugriffsschutz | Der Admin-Bereich muss ausschließlich für Konten mit der Rolle „Admin“ erreichbar sein. | Must | `/api/admin/...` antwortet Nutzern mit 403 und Gästen mit 401; Admin-Seiten leiten ohne Admin-Rolle zur Startseite weiter. |
| NFA-21 | Datensparsamkeit | Der Admin-Bereich soll nur die für die Verwaltung nötigen Daten anzeigen. | Must | Nur zusammengefasste Statistiken, keine Planinhalte; beim Löschen eines Kontos werden Feedback und Supportanfragen gelöscht oder anonymisiert. |
| NFA-22 | Nachvollziehbarkeit | Das Audit-Protokoll soll keine sensiblen Daten enthalten. | Should | Keine Passwörter, Planinhalte oder Nachrichtentexte im Protokoll. |
| NFA-23 | Bedienkonzept | Kritische Aktionen müssen bestätigt werden. | Must | Löschen, Sperren und Rollenwechsel erst nach Bestätigungsdialog; danach eine Rückmeldung. |

Im **Use-Case-Diagramm** kommen die Akteure **Gast** und **Admin** dazu. Der bisherige Akteur „Gründer/in“ entspricht der Rolle **Nutzer**. Neue Use Cases: Admin – Konten verwalten, Rolle ändern, Statistiken ansehen, Feedback verwalten, Supportanfragen bearbeiten, Audit-Protokoll ansehen; Gast/Nutzer – Supportanfrage stellen; Nutzer – Feedback abgeben.

---

## 6. Hinweise zur Umsetzung

- Rollen im Backend als Enum: `Role { USER, ADMIN }`. Ein Gast hat kein Konto und wird nicht gespeichert; „Gast“ bedeutet „nicht angemeldet“.
- Konten haben zusätzlich `status` (AKTIV/GESPERRT), `createdAt` und `lastLoginAt`; ein gesperrtes Konto kann sich nicht anmelden.
- Der erste Admin wird beim Start aus Umgebungsvariablen angelegt (`STARTKLAR_ADMIN_EMAIL`, `STARTKLAR_ADMIN_PASSWORD`), nicht aus dem Repository.
- Die Regeln für Rollen (eigene Rolle nicht änderbar, letzter Admin bleibt) werden im Service geprüft, nicht nur im Frontend.
- Jeder Businessplan gehört genau einem Nutzer (`@ManyToOne`). Bei jedem Zugriff prüft der Service, ob der angemeldete Nutzer der Eigentümer ist (NFA-14).
- Passwörter werden nur gehasht gespeichert, z. B. mit BCrypt (NFA-03).
- Endpunkte des Admin-Bereichs beginnen mit `/api/admin/...`, damit die Rechteprüfung an einer Stelle erfolgen kann. Geplant (Vorschlag):
  - Benutzer: `GET /api/admin/users`, `PUT /api/admin/users/{id}/status`, `PUT /api/admin/users/{id}/role`, `DELETE /api/admin/users/{id}`
  - Statistiken: `GET /api/admin/stats?range=7|30|12m`
  - Feedback: `POST /api/feedback` (Nutzer), `GET /api/admin/feedback`, `PUT /api/admin/feedback/{id}/status`
  - Support: `POST /api/support` (Gast/Nutzer), `GET /api/support/mine`, `GET /api/admin/support`, `POST /api/admin/support/{id}/reply`, `PUT /api/admin/support/{id}/status`
  - Audit-Protokoll: `GET /api/admin/audit`
- Jede Admin-Aktion ruft einen zentralen `AuditService` auf, der einen Eintrag (Zeitpunkt, Admin, Bereich, Aktion) speichert.
- Zu jedem neuen Endpunkt die passende Funktion in `frontend/js/api.js` im selben Pull Request ergänzen (wird von `ApiJsContractTest` geprüft).
- Testfälle: mit zwei Nutzerkonten prüfen, dass Nutzer A die Pläne von Nutzer B weder sehen noch ändern kann; mit einem Nutzerkonto prüfen, dass `/api/admin/...` gesperrt ist; prüfen, dass der letzte Admin nicht herabgestuft werden kann.

---

## 7. Änderungshistorie

| Version | Datum | Änderung |
| --- | --- | --- |
| 0.1 | 23.11.2026 | Erster Entwurf: Rollen, Rechtematrix, Entscheidungen, neue Anforderungen |
| 0.2 | 04.12.2026 | Admin-Bereich erweitert: Rollenvergabe, Statistiken, Feedback, Support, Audit-Protokoll (FA-27 bis FA-33, NFA-20 bis NFA-23); Rechtematrix, Entscheidungen und Umsetzungshinweise ergänzt; Rollen-Enum vereinfacht |
