# Sprintplan – Sprint 3

**StartKlar – Businessplantool** · Gruppe 5 · Einführung in die Informatik I · Hochschule Mittweida · WS 2026/27
Sprint 3 · Version 0.5 (Entwurf) · Stand: 13.12.2026 · Sprint läuft bis 17.12.2026

| | |
| --- | --- |
| **Zeitraum** | Fr 11.12.2026 – Do 17.12.2026 (1 Woche, davon 3 Arbeitstage Mo–Mi) |
| **Sprint Planning** | So 13.12.2026 (Entwurf), Bestätigung im Check-in am Mo 14.12. |
| **Teamtreffen** | Di 15.12.2026, 12:00 Uhr (Ali separat: Mi 16.12.2026 vormittags) |
| **Code-Freeze** | Mi 16.12.2026, 18:00 Uhr |
| **Zwischenpräsentation** | Do 17.12.2026 |
| **Sprint Review & Retrospektive** | Do 17.12.2026 nach der Zwischenpräsentation |
| **Board** | GitHub Issues, Milestone „Sprint 3“ |

| Version | Datum | Änderung |
| --- | --- | --- |
| 0.1 | 13.12.2026 | Entwurf: Schwerpunkt Zwischenpräsentation und Fertigstellung der vorhandenen Seiten; alle übrigen Aufgaben nach Sprint 4 verschoben |
| 0.2 | 13.12.2026 | Ali hat in Sprint 3 wenig Zeit: Anmeldung/Registrierung an Mohamad, Profil (nur anzeigen und abmelden) an Leon, Demo-Daten an Nazar; Profil ändern und Konto löschen nach Sprint 4 (Ali) |
| 0.3 | 13.12.2026 | Jede Aufgabe hat genau eine verantwortliche Person; Generalprobe ersetzt durch Teamtreffen am Di 15.12., 12:00 Uhr (Ali separat am Mi 16.12. vormittags) |
| 0.4 | 13.12.2026 | Design in Sprint 3 komplett bei Nazar: S3-07 erweitert auf alle Seiten der Präsentation; Anbindung und Backend bleiben bei den jeweiligen Personen |
| 0.5 | 13.12.2026 | Übersicht der Aufgaben pro Person ergänzt; verschobene Aufgaben mit IDs aus dem Entwurf für Sprint 4 |

---

## 1. Sprint-Ziel

> **Am 17.12. zeigen wir in der Zwischenpräsentation eine Anwendung, die durchgängig funktioniert: Ein Nutzer registriert sich, meldet sich an, legt sein Unternehmen an, trägt seine Finanzen ein und sieht sein Profil. Alle gezeigten Seiten sprechen über `api.js` mit dem Backend, haben das einheitliche StartKlar-Design und enthalten keine Beispieldaten mehr. Die Präsentation ist fertig und einmal komplett geprobt.**

Die drei Fragen des Sprint Plannings:

- **Warum ist der Sprint wichtig?** Am 17.12. ist die Zwischenpräsentation. In Sprint 2 sind Backend, Anmeldung und das neue Design entstanden, die Seiten arbeiten aber größtenteils noch mit Beispieldaten. Erst wenn Frontend und Backend verbunden sind, können wir eine echte Anwendung vorführen.
- **Was müssen wir tun?** Keine neuen Seiten oder Funktionen. Wir binden die vorhandenen Seiten an das Backend an, vereinheitlichen das Design, entfernen alte Seiten, testen den Demo-Ablauf und bereiten die Präsentation vor.
- **Wie erledigen wir es?** Kurzer Sprint mit klarer Frist: Code-Freeze am Mittwoch um 18:00 Uhr, danach nur noch Fehlerbehebung. Am Dienstag um 12:00 Uhr besprechen wir im Teamtreffen den Stand und die Präsentation. Alles, was nicht für die Präsentation gebraucht wird, kommt in Sprint 4.

---

## 2. Ausgangslage (Ende Sprint 2)

| Bereich | Stand |
| --- | --- |
| Backend | REST-API für Pläne, Kapitel und Finanzen; H2-Datenbank; Anmeldung und Registrierung mit Session und BCrypt (PR #79, #85); Admin-Backend (PR #80); 43 automatische Tests |
| Frontend – angebunden | Admin-Bereich (noch mit Demo-Anmeldung) |
| Frontend – teilweise angebunden | `auth/login.html` und `auth/registrierung.html` rufen das Backend direkt mit `fetch()` auf, nicht über `api.js`; die Registrierung nutzt fest `http://localhost:8080` |
| Frontend – nur Oberfläche | `unternehmen.html` („Mein Unternehmen“), `profil.html`, `finanzen.html` |
| Alte Seiten | `unternehmensdaten.html`, `kosten-umsatz.html`, `businessplan.html`; die Startseite verlinkt noch auf `unternehmensdaten.html` |
| Design | Design-System (`variables.css`, `components.css`), Startseite, Logo (PR #84, #86) |
| Präsentation | Zwei Entwürfe in `docs/Presentation/` (`StartKlar_Zwieschenpresentation_17.12.2026.pptx`, `StartKlar_Zwischenpraesentation_17.12.2026.pptx`), noch nicht im Repository eingecheckt |

---

## 3. Anforderungen in diesem Sprint

| ID | Anforderung | Aufgabe |
| --- | --- | --- |
| FA-01 | Registrierung und Anmeldung | S3-02 |
| FA-02, FA-10 | Unternehmen bzw. Businessplan mit Branche anlegen | S3-05 |
| FA-06 | Fortschrittsanzeige | S3-05 |
| FA-14, FA-16 | Mitarbeiter, Kosten, Gewinn/Verlust | S3-06 |
| FA-26 (teilweise) | Profil anzeigen und abmelden; Ändern und Konto löschen folgen in Sprint 4 | S3-03, S3-04 |
| NFA-09 | Verständliche Fehlermeldungen im Frontend | S3-02 bis S3-06 |
| NFA-14 | Jeder Businessplan gehört genau einem Nutzer | S3-04 |

Nicht in Sprint 3 (siehe Abschnitt 9): Kapitel-Seite, Gastansicht, PDF-Export, Admin-Frontend mit echter Anmeldung, vollständiges Testkonzept.

---

## 4. Wichtige Termine

| Datum | Was |
| --- | --- |
| Mo 14.12. | Check-in: Plan bestätigen, Seitenstruktur festlegen (S3-01), Issues im Milestone „Sprint 3“ |
| **Di 15.12., 12:00** | **Teamtreffen:** Stand aller Aufgaben, Folien und Demo-Ablauf besprechen (Folien als Entwurf da) |
| Di 15.12., abends | Login, Registrierung und „Mein Unternehmen“ angebunden |
| Mi 16.12., vormittags | Abstimmung mit Ali |
| **Mi 16.12., 18:00** | **Code-Freeze:** alles auf `main`; danach nur Fehlerbehebung |
| **Do 17.12.** | **Zwischenpräsentation** · danach Review, Retrospektive, Planning Sprint 4 |

---

## 5. Sprint Backlog

Priorität nach MoSCoW: **M** = Must, **S** = Should, **C** = Could. Aufwand = geschätzte Gesamtstunden.

### Gemeinsam

| ID | Aufgabe | Ergebnis / Akzeptanzkriterium | Prio | Aufwand | Verantwortlich | Fällig | Issue |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S3-01 | Seitenstruktur festlegen, alte Seiten entfernen | Festgelegt: Startseite → Login/Registrierung → Mein Unternehmen → Finanzen → Profil. `unternehmensdaten.html`, `kosten-umsatz.html` und `businessplan.html` sind entfernt oder nicht mehr verlinkt; die Startseite verlinkt auf die neuen Seiten; Navigation auf allen Seiten gleich | M | 2 h | Nazar | Mo 14.12. | neu |

### Frontend

| ID | Aufgabe | Ergebnis / Akzeptanzkriterium | Prio | Aufwand | Verantwortlich | Fällig | Issue |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S3-02 | Anmeldung und Registrierung anbinden | Beide Seiten nutzen `api.js` (kein `fetch()` und keine feste URL in den Seiten); nach Anmeldung Weiterleitung zu „Mein Unternehmen“; Fehlermeldungen (falsches Passwort, E-Mail vergeben) werden angezeigt; Abmelden funktioniert | M | 4 h | Mohamad | Di 15.12. | #72 (von Ali an Mohamad) |
| S3-03 | Profilseite: anzeigen und abmelden | Name und E-Mail des angemeldeten Nutzers kommen aus dem Backend; Abmelden funktioniert; Felder für Ändern und „Konto löschen“ bleiben sichtbar, sind aber noch ohne Funktion (Sprint 4) | S | 2 h | Leon (nach S3-06) | Mi 16.12. | neu (Teil von #73) |
| S3-05 | „Mein Unternehmen“ anbinden | Pläne des angemeldeten Nutzers werden aus dem Backend geladen; „Unternehmen anlegen“ mit Name und Branche (aus `/api/industries`) speichert im Backend; Fortschrittsanzeige zeigt den echten Stand; keine Beispieldaten mehr | M | 5 h | Youssef | Di 15.12. | #74 |
| S3-06 | Finanzen anbinden (Schritt 2 in „Mein Unternehmen“) | `finanzen.html` lädt und speichert Umsatz, Mitarbeiter und Kosten über `api.js`; Gewinn/Verlust kommt aus dem Backend und aktualisiert sich sofort; Beträge mit zwei Nachkommastellen. Steuern und Kredite nur, wenn bis Code-Freeze fertig (sonst Sprint 4) | M | 5 h | Leon | Mi 16.12. | #53 wieder öffnen, #75 |
| S3-07 | Design-Feinschliff aller Seiten für die Präsentation | Startseite, Anmeldung, Registrierung, Mein Unternehmen (mit Schritten), Finanzen, Profil sowie die Footer-Seiten (Impressum, Datenschutz, Nutzungsbedingungen, Kontakt) einheitlich: nur Farben und Bausteine aus dem Design-System, gleiche Abstände, Schriften, Buttons, Formulare, Fehlermeldungen und leere Zustände; neues Logo und Favicon überall; Darstellung auf dem Beamer (1920×1080) und mobil (375 px) geprüft; Kontrast mind. 4,5:1. Die Anbindung an das Backend bleibt bei den jeweiligen Aufgaben | M | 5 h | Nazar | Mi 16.12. | neu |
| S3-08 | Datenschutzerklärung als Seite | `datenschutz.html` enthält den Text aus `docs/Sprint 2/Datenschutzkonzept.md` statt Platzhalter | C | 1 h | Maximilian | Mi 16.12. | neu |

### Backend

| ID | Aufgabe | Ergebnis / Akzeptanzkriterium | Prio | Aufwand | Verantwortlich | Fällig | Issue |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S3-04 | Pläne dem Nutzer zuordnen, aktueller Nutzer | Ein Plan gehört genau einem Nutzer (NFA-14); `GET /api/plans` liefert nur eigene Pläne; Endpunkt für den angemeldeten Nutzer (Name, E-Mail) für die Profilseite; in `MVP-API.md` und `api.js` ergänzt; Tests grün. Endpunkte für Profil ändern und Konto löschen folgen in Sprint 4 | M | 3 h | Mohamad | Di 15.12. | neu |
| S3-09 | Demo-Daten | Demo-Nutzer mit einem fertig ausgefüllten Unternehmen und Finanzen, damit die Live-Demo nicht bei null beginnt; Anleitung zum Start der Demo im `README.md` | M | 1 h | Nazar | Mi 16.12. | neu |

### Qualität

| ID | Aufgabe | Ergebnis / Akzeptanzkriterium | Prio | Aufwand | Verantwortlich | Fällig | Issue |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S3-10 | Demo-Ablauf testen | Der komplette Demo-Ablauf (Registrierung bis Profil) in Chrome und Firefox durchgespielt; gefundene Fehler als Issues mit Label `bug`; nach Code-Freeze erneut geprüft | M | 3 h | Maximilian | Mi 16.12. | #76 |
| S3-11 | QA-Report Sprint 3 | Kurzer Bericht: was getestet wurde, gefundene und behobene Fehler, offene Fehler | S | 2 h | Maximilian | Do 17.12. | #77 |

### Präsentation und Organisation

| ID | Aufgabe | Ergebnis / Akzeptanzkriterium | Prio | Aufwand | Verantwortlich | Fällig | Issue |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S3-12 | Folien Zwischenpräsentation | Eine Version (der doppelte Entwurf ist entfernt); Inhalt: Projektidee, Team und Rollen, Stand nach Sprint 1–3, Architektur, Live-Demo, Ausblick Sprint 4/5; jede Person kennt ihren Teil; in `docs/Presentation/` und in der MiCloud | M | 5 h | Nazar | Mi 16.12. | neu |
| S3-13 | Demo-Drehbuch | Schritt-für-Schritt-Ablauf der Live-Demo mit Sprecher; Ersatzplan (Screenshots oder Video), falls die Demo ausfällt | M | 1 h | Nazar | Mi 16.12. | neu |
| S3-14 | Code-Freeze und Release | Alle Pull Requests bis Mi 18:00 geprüft und in `main`; GitHub Actions grün; Release `Sprint_3` | M | 1 h | Nazar | Mi 16.12. | neu |
| S3-15 | Teamtreffen zur Zwischenpräsentation | Di 15.12., 12:00 Uhr: Stand aller Aufgaben, Folien und Demo-Ablauf besprochen, Aufteilung der Folien auf die Sprecher festgelegt, offene Probleme verteilt; Ali wird am Mi 16.12. vormittags separat abgestimmt | M | 1 h p. P. | Nazar (Leitung) | Di 15.12. | neu |
| S3-16 | Dokumentation Sprint 2 abschließen | Ergebnisse von Review und Retrospektive vom 10.12. in `Dokumentation_Sprint_2.md`, Abschnitt 7 | M | 1 h | Maximilian | Mo 14.12. | #49 (danach schließen) |
| S3-17 | Dokumentation Sprint 3 | Ergebnisse, Entscheidungen, offene Punkte in `docs/Sprint 3/Dokumentation_Sprint_3.md`; als .docx in der MiCloud | M | 2 h | Nazar | Fr 18.12. | neu |
| S3-18 | Sprint Review, Retrospektive, Planning Sprint 4 | Protokoll mit Vereinbarungen für Sprint 4 | M | 1,5 h p. P. | Nazar (Leitung) | Do 17.12. | neu |

### Aufgaben pro Person

Jede Aufgabe hat genau eine verantwortliche Person. Reviews von Pull Requests und Abstimmungen zählen nicht als Mitarbeit.

| Person | Aufgaben in Sprint 3 |
| --- | --- |
| Nazar | S3-01 Seitenstruktur · S3-07 Design aller Seiten · S3-09 Demo-Daten · S3-12 Folien · S3-13 Demo-Drehbuch · S3-14 Code-Freeze und Release · S3-15 Teamtreffen · S3-17 Dokumentation Sprint 3 · S3-18 Review/Planning Sprint 4 |
| Mohamad | S3-02 Anmeldung und Registrierung (#72) · S3-04 Pläne dem Nutzer zuordnen, aktueller Nutzer |
| Leon | S3-06 Finanzen anbinden (#53) · S3-03 Profilseite anzeigen und abmelden · (#75 Steuern und Kredite nur, wenn bis zum Code-Freeze fertig) |
| Youssef | S3-05 Mein Unternehmen und Businessplan (#74) |
| Maximilian | S3-16 Dokumentation Sprint 2 abschließen (#49) · S3-10 Demo-Ablauf testen (#76) · S3-11 QA-Report (#77) · S3-08 Datenschutzerklärung als Seite (Could) |
| Ali | keine Entwicklungsaufgabe; Abstimmung am Mi 16.12. vormittags, Teilnahme an der Zwischenpräsentation |

---

## 6. Definition of Done

Eine Aufgabe ist erst **fertig**, wenn:

- [ ] das Ergebnis über einen eigenen Branch und Pull Request in `main` gelangt ist,
- [ ] mindestens eine andere Person den Pull Request geprüft hat,
- [ ] das Akzeptanzkriterium aus der Tabelle erfüllt ist,
- [ ] `mvnw test` ohne Fehler durchläuft (GitHub Actions grün),
- [ ] Frontend-Seiten nur über `api.js` mit dem Backend sprechen,
- [ ] die Seite keine Beispieldaten mehr anzeigt,
- [ ] neue oder geänderte Endpunkte in `backend/MVP-API.md` eingetragen sind,
- [ ] mit KI erstellter Code von der Person selbst erklärt werden kann,
- [ ] die Arbeitszeit in der eigenen Zeiterfassung eingetragen ist,
- [ ] das Issue geschlossen ist (`Closes #…` im Pull Request).

---

## 7. Meetings im Sprint

| Meeting | Wann | Inhalt |
| --- | --- | --- |
| Sprint Planning | So 13.12. (Entwurf) / Mo 14.12. | Plan bestätigen, Seitenstruktur festlegen |
| Kurz-Check-in | Mo, Di, Mi, 15 Min. (Discord oder WhatsApp) | Was habe ich gemacht? Was mache ich als Nächstes? Was blockiert mich? |
| Teamtreffen | Di 15.12., 12:00 Uhr | Stand der Aufgaben, Folien und Demo-Ablauf besprechen |
| Abstimmung mit Ali | Mi 16.12., vormittags | Stand und Präsentation mit Ali separat besprechen |
| Zwischenpräsentation | Do 17.12. | – |
| Review, Retrospektive, Planning Sprint 4 | Do 17.12. | Feedback auswerten, Sprint 4 planen |

---

## 8. Teams im Sprint

| Team | Mitglieder | Schwerpunkt |
| --- | --- | --- |
| Anbindung | Youssef, Leon, Mohamad | Seiten an das Backend anbinden, Nutzerzuordnung im Backend |
| Präsentation, Design & Qualität | Nazar, Maximilian | Folien, Design aller Seiten, Demo-Drehbuch, Demo-Daten, Tests, Dokumentation, Code-Freeze |

Jede Aufgabe hat genau **eine** verantwortliche Person. Reviews von Pull Requests und Abstimmungen gehören nicht zur Aufgabe selbst.

**Ali** hat in Sprint 3 nur wenig Zeit und übernimmt keine Entwicklungsaufgabe. Er wird am Mi 16.12. vormittags separat abgestimmt, nimmt an der Zwischenpräsentation teil und übernimmt dafür in Sprint 4 mehr Aufgaben (siehe Abschnitt 9).

---

## 9. Nach Sprint 4 verschoben

Sprint 4 dauert wegen der Weihnachtsferien etwa einen Monat (ab Fr 18.12.2026; das Ende wird im Planning am 17.12. festgelegt). Die folgenden Aufgaben stehen im Entwurf [`docs/Sprint 4/Sprintplan_Sprint_4.md`](../Sprint%204/Sprintplan_Sprint_4.md) und kommen in den Milestone „Sprint 4“. Die Verantwortlichen sind Vorschläge und werden am 17.12. bestätigt.

| ID | Issue | Aufgabe | Vorschlag |
| --- | --- | --- | --- |
| S4-01 | #73 | Profilseite fertigstellen: Daten und Passwort ändern, Konto löschen (FA-26), inkl. Backend-Endpunkte | Ali |
| S4-02 | neu | PDF-Export des Businessplans (FA-08, FA-19) | Ali |
| S4-03 | #39 | Kapitel-Seite mit Navigation und Hilfetexten (vorher Entscheidung zum Ablauf, FA-03) | Youssef |
| S4-04 | #40 | Ansicht für Gäste | Youssef |
| S4-05 | #42 | Nutzungsbedingungen und Impressum | Youssef |
| S4-06 | #31 | Mitarbeiter und Kosten verwalten (Rest nach S3-06) | Leon |
| S4-07 | #75 | Steuern und Kredite, falls nicht bis zum Code-Freeze fertig | Leon |
| S4-08 | neu | Businessplan bearbeiten und löschen im Backend (`PUT`/`DELETE /api/plans/{id}`) | Mohamad |
| S4-09 | neu | Test: Daten bleiben nach Neustart erhalten (NFA-15) | Mohamad |
| S4-10 | neu | Admin-Bereich an die echte Anmeldung anbinden, Demo-Dateien entfernen | Nazar |
| S4-11 | #22 | ER-Modell der Datenbank (mit Nutzern, Admin, Feedback, Support) | Nazar |
| S4-12 | neu | Use-Case-Diagramm aktualisieren | Nazar |
| S4-13 – S4-16 | #43 – #46 | Testkonzept, Testfälle, API-Tests, Oberflächentests | Maximilian |
| S4-17 | neu | Dokumentation Sprint 4 | Youssef |
| S4-18 | neu | Sprint Review, Retrospektive, Planning Sprint 5 | Nazar |
| S4-19 | neu | UML-Klassendiagramm aktualisieren | Mohamad |

---

## 10. Risiken

| Risiko | Gegenmaßnahme |
| --- | --- |
| Anbindung wird bis Mittwoch nicht fertig | Code-Freeze Mi 18:00; was dann nicht läuft, wird in der Demo nicht gezeigt und kommt in Sprint 4 |
| Live-Demo fällt während der Präsentation aus | Demo-Daten vorbereitet (S3-09), Ersatz mit Screenshots oder Video (S3-13) |
| Mohamad hat mit S3-02 und S3-04 zwei Aufgaben | Beide hängen an der Anmeldung, die er selbst gebaut hat; S3-04 ist auf das Nötigste reduziert. Bei Verzug hilft Nazar |
| Ali fällt für Sprint 3 weitgehend aus | Seine Aufgaben sind verteilt, Profil auf „anzeigen und abmelden“ reduziert; der Rest kommt in Sprint 4 zu Ali |
| Merge-Konflikte kurz vor dem Code-Freeze | Kleine Pull Requests, `main` täglich in den eigenen Branch holen, nicht alles am Mittwoch mergen |
| Design (Nazar) und Anbindung (andere) ändern dieselben Seiten | Design-Änderungen zuerst in den CSS-Dateien; Änderungen am HTML einer Seite erst, nachdem deren Anbindung in `main` ist (Di abends) |
| Neue Funktionen werden „noch schnell“ eingebaut | Keine neuen Seiten oder Funktionen in Sprint 3 |
