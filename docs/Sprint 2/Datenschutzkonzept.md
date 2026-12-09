# Datenschutzkonzept und Datenschutzerklärung

**StartKlar – Businessplantool** · Gruppe 5 · Einführung in die Informatik I · Hochschule Mittweida · WS 2026/27
Sprint 2 · Version 1.0 · Stand: 09.12.2026 · Issues #47 (Recherche) und #48 (Datenschutzerklärung)

| | |
| --- | --- |
| **Erste Fassung** | Maximilian Mikusch (`docs/DSGVO.docx`, 08.12.2026) |
| **Bezug** | NFA-03 (Passwörter), NFA-04 (Löschung), NFA-13 (HTTPS), NFA-14 (Zugriffsschutz), FA-26 (Konto löschen), `Benutzerrollen.md` |

| Version | Datum | Änderung |
| --- | --- | --- |
| 0.1 | 08.12.2026 | Erste Fassung (Word): Begriffe, Grundsätze, Verarbeitungen, Rechte, Maßnahmen, Entwurf der Datenschutzerklärung |
| 1.0 | 09.12.2026 | Nach Markdown übertragen; an den tatsächlichen Stand angepasst (lokaler Betrieb ohne Hoster, nur technisch notwendiges Session-Cookie, kein Newsletter); Spalte „Stand“ für Rechte und Maßnahmen ergänzt |

---

## 1. Einleitung

StartKlar ist eine Webanwendung aus einem Gruppenprojekt, die neuen und erfahrenen Gründerinnen und Gründern hilft, einen Businessplan online zu erstellen. Wer sich registriert, legt ein Konto an; die Businesspläne werden gespeichert, damit man sie später wieder aufrufen kann.

**Aktueller Betrieb:** Der Prototyp läuft lokal auf dem Rechner der Entwickler bzw. der Nutzer (`localhost`). Ein Hosting-Anbieter ist nicht beteiligt, und es werden keine Daten an Dritte oder in Drittländer übermittelt. Abschnitte, die erst bei einem Betrieb im Internet gelten, sind als solche gekennzeichnet.

---

## 2. Grundlagen

### 2.1 Wichtige Begriffe

- **Personenbezogene Daten (Art. 4 Nr. 1 DSGVO):** alle Informationen, die sich auf eine identifizierbare Person beziehen, z. B. Name, E-Mail-Adresse oder IP-Adresse.
- **Verarbeitung (Art. 4 Nr. 2):** jeder Vorgang mit Daten, vom Erheben über das Speichern bis zum Löschen.
- **Verantwortlicher:** wer über Zweck und Mittel der Verarbeitung entscheidet.
- **Auftragsverarbeiter (Art. 28):** ein Dienstleister, der Daten im Auftrag des Verantwortlichen verarbeitet, z. B. ein Hoster.
- **Betroffene Person:** die Person, auf die sich die Daten beziehen.

### 2.2 Grundsätze der Verarbeitung (Art. 5)

1. Rechtmäßigkeit, Verarbeitung nach Treu und Glauben, Transparenz
2. Zweckbindung: Daten werden nur für festgelegte Zwecke verwendet.
3. Datenminimierung: Es werden nur die Daten erhoben, die nötig sind.
4. Richtigkeit: Falsche Daten müssen berichtigt werden.
5. Speicherbegrenzung: Daten werden nur so lange gespeichert wie nötig.
6. Integrität und Vertraulichkeit: Daten werden technisch geschützt.
7. Rechenschaftspflicht: Der Verantwortliche muss die Einhaltung nachweisen können.

---

## 3. Datenverarbeitung in StartKlar

| Verarbeitung | Daten | Rechtsgrundlage | Zweck | Speicherdauer | Stand |
| --- | --- | --- | --- | --- | --- |
| Benutzerkonto | Name, E-Mail-Adresse, Passwort (nur als BCrypt-Hash), Rolle, Kontostatus, Registrierungs- und letzter Anmeldezeitpunkt | Art. 6 Abs. 1 lit. b | Anmeldung und Zuordnung der eigenen Businesspläne | bis zur Löschung des Kontos | umgesetzt (PR #79) |
| Businesspläne | Name des Plans, Branche, Kapiteltexte, Umsatz, Mitarbeiter, Kosten | Art. 6 Abs. 1 lit. b | Erstellung und Speicherung des Businessplans | bis der Plan oder das Konto gelöscht wird | umgesetzt; Zuordnung zum Konto geplant (NFA-14) |
| Session-Cookie | zufällige Sitzungskennung | § 25 Abs. 2 TDDDG, Art. 6 Abs. 1 lit. b | angemeldet bleiben, solange der Browser geöffnet ist | Ende der Sitzung bzw. Abmeldung | umgesetzt |
| Kontaktformular / Support | Name, E-Mail-Adresse, Kategorie, Nachricht | Art. 6 Abs. 1 lit. b oder f | Beantwortung von Anfragen | bis zur Erledigung, danach Löschung | geplant (FA-31) |
| Feedback | Bewertung, optionaler Kommentar | Art. 6 Abs. 1 lit. f | Verbesserung der Anwendung | bis zur Löschung des Kontos, dann gelöscht oder anonymisiert | geplant (FA-29) |
| Server-Logfiles | IP-Adresse, Datum, Uhrzeit, aufgerufene Seite | Art. 6 Abs. 1 lit. f | Betrieb und Sicherheit | 7 Tage | nur bei Betrieb im Internet |

**Datensparsamkeit:** Für das Konto werden nur Name, E-Mail-Adresse und Passwort abgefragt. Weitere Angaben (z. B. Telefonnummer) werden nicht erhoben. Administratoren sehen keine Inhalte von Businessplänen, nur zusammengefasste Kennzahlen.

### 3.1 Cookies

Für das Speichern von Informationen im Endgerät und den Zugriff darauf gilt § 25 TDDDG. StartKlar verwendet nur ein **technisch notwendiges Session-Cookie** für die Anmeldung; dafür ist keine Einwilligung nötig, ein Cookie-Banner entfällt.

Falls später Cookies für Statistik oder Marketing eingesetzt werden, gilt:

- Die Einwilligung wird vor dem Setzen nicht notwendiger Cookies eingeholt.
- „Ablehnen“ ist genauso leicht möglich wie „Akzeptieren“.
- Es gibt keine vorausgewählten Kästchen.
- Nutzer können die Einwilligung jederzeit widerrufen, z. B. über einen Link im Footer.
- Die erteilte Einwilligung wird dokumentiert.

---

## 4. Rechtsgrundlagen im Überblick

- **Vertrag (Art. 6 Abs. 1 lit. b):** Konto und Businesspläne sind nötig, damit wir die Leistung von StartKlar erbringen können.
- **Berechtigtes Interesse (lit. f):** erfordert eine Abwägung der Interessen; z. B. für Sicherheitsmaßnahmen und Logfiles. Betroffene können widersprechen.
- **Einwilligung (lit. a):** freiwillig, informiert, eindeutig und jederzeit widerrufbar; derzeit nicht benötigt.

---

## 5. Rechte der betroffenen Personen

| Recht | Artikel | Umsetzung in StartKlar | Stand |
| --- | --- | --- | --- |
| Information | Art. 13, 14 | Datenschutzerklärung im Footer jederzeit erreichbar | Link vorhanden, Seite noch Platzhalter |
| Auskunft | Art. 15 | Anfrage über das Kontaktformular, Antwort innerhalb eines Monats | geplant (FA-31) |
| Berichtigung | Art. 16 | Name und E-Mail-Adresse im Profil selbst änderbar | Profilseite ohne Backend-Funktion |
| Löschung | Art. 17 | Konto mit allen Businessplänen selbst löschen | geplant (FA-26) |
| Einschränkung | Art. 18 | Konto wird gesperrt statt gelöscht (Kontostatus „gesperrt“) | im Backend vorbereitet |
| Datenübertragbarkeit | Art. 20 | Export der Businesspläne in einem gängigen Format | geplant (PDF-Export FA-08) |
| Widerspruch | Art. 21 | über das Kontaktformular | geplant (FA-31) |
| Widerruf der Einwilligung | Art. 7 Abs. 3 | entfällt, solange keine Einwilligung eingeholt wird | – |

---

## 6. Technische und organisatorische Maßnahmen (Art. 32)

| Maßnahme | Stand |
| --- | --- |
| Passwörter nur als BCrypt-Hash speichern (NFA-03) | umgesetzt (PR #79) |
| Jeder Nutzer sieht und bearbeitet nur seine eigenen Businesspläne (NFA-14) | geplant |
| Rollen- und Berechtigungskonzept: Admin sieht keine Planinhalte, Admin-Bereich nur für Admins (NFA-20, NFA-21) | festgelegt in `Benutzerrollen.md`, Umsetzung in PR #80 |
| Kritische Aktionen nur nach Bestätigung, Admin-Aktionen im Audit-Protokoll (NFA-23, FA-33) | Umsetzung in PR #80 |
| Datensparsame Voreinstellungen (Privacy by Default, Art. 25) | umgesetzt |
| Verschlüsselung mit HTTPS/TLS (NFA-13) | nur bei Betrieb im Internet |
| Regelmäßige Updates von Server und Bibliotheken | bei Betrieb im Internet |
| Tägliche, verschlüsselte Backups an einem getrennten Ort | bei Betrieb im Internet |
| Sichere Passwörter und Zwei-Faktor-Anmeldung für Admin-Konten | empfohlen für den Betrieb |
| Vertraulichkeit: Zugangsdaten des ersten Admins nicht im Repository | festgelegt in `Benutzerrollen.md` |

---

## 7. Dienstleister und Drittländer

Der Prototyp läuft lokal. Es gibt keine Auftragsverarbeiter und keine Übermittlung in Drittländer. Bei einem späteren Betrieb im Internet wird mit dem Hoster ein Auftragsverarbeitungsvertrag geschlossen.

---

## 8. Datenschutzerklärung (Text für `frontend/pages/datenschutz.html`)

**1. Verantwortlicher**
Projektgruppe 5 im Modul „Einführung in die Informatik I“, Hochschule Mittweida, Wintersemester 2026/27 (betreut von Prof. Dr.-Ing. Matthias Baumgart). StartKlar ist ein studentisches Projekt und kein kommerzielles Angebot.

**2. Allgemeines zur Datenverarbeitung**
Wir verarbeiten personenbezogene Daten nur, soweit dies für die Bereitstellung von StartKlar und seiner Funktionen erforderlich ist.

**3. Benutzerkonto**
Für die Registrierung verarbeiten wir Ihren Namen, Ihre E-Mail-Adresse und Ihr Passwort. Das Passwort speichern wir nur verschlüsselt als Hash. Zusätzlich speichern wir Ihre Rolle, den Kontostatus sowie den Zeitpunkt der Registrierung und der letzten Anmeldung. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO. Die Daten werden gelöscht, sobald Sie Ihr Konto löschen.

**4. Businesspläne**
Die Inhalte Ihrer Businesspläne (Texte, Branche, Umsatz, Mitarbeiter, Kosten) speichern wir, damit Sie später weiterarbeiten können. Nur Sie selbst haben Zugriff darauf; auch Administratoren sehen keine Inhalte. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO.

**5. Cookies**
Wir verwenden ausschließlich ein technisch notwendiges Session-Cookie, damit Sie angemeldet bleiben. Es wird beim Abmelden bzw. am Ende der Sitzung gelöscht. Eine Einwilligung ist dafür nicht erforderlich (§ 25 Abs. 2 TDDDG).

**6. Kontaktaufnahme**
Wenn Sie uns über das Kontaktformular schreiben, verarbeiten wir Ihre Angaben zur Bearbeitung Ihrer Anfrage (Art. 6 Abs. 1 lit. b oder f DSGVO). Wir löschen die Daten, sobald die Anfrage erledigt ist.

**7. Empfänger und Drittländer**
Wir geben Ihre Daten nicht an Dritte weiter und übermitteln sie nicht in Drittländer.

**8. Ihre Rechte**
Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Außerdem haben Sie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren, z. B. bei der Sächsischen Datenschutz- und Transparenzbeauftragten.

---

## Korrekturen

| Datum | Bearbeitet von | Änderung |
| --- | --- | --- |
| 09.12.2026 | Nazar Chuprii | Fassung von Maximilian (DSGVO.docx) an den tatsächlichen Stand angepasst: lokaler Betrieb, Session-Cookie, kein Newsletter; Stand je Recht und Maßnahme ergänzt |
