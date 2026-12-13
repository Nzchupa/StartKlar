# Sprintplan – Sprint 4 (Entwurf)

**StartKlar – Businessplantool** · Gruppe 5 · Einführung in die Informatik I · Hochschule Mittweida · WS 2026/27
Sprint 4 · Version 0.1 (Entwurf) · Stand: 13.12.2026

> **Entwurf.** Dieser Plan wird im Sprint Planning am Do 17.12.2026 nach der Zwischenpräsentation besprochen. Dann werden Sprint-Ziel, Ende des Sprints und Verantwortliche bestätigt und das Feedback aus der Zwischenpräsentation ergänzt.

| | |
| --- | --- |
| **Zeitraum** | ab Fr 18.12.2026, ca. ein Monat (wegen der Weihnachtsferien); Ende wird am 17.12. festgelegt |
| **Sprint Planning** | Do 17.12.2026 nach der Zwischenpräsentation |
| **Danach** | Sprint 5: Abschluss-Sprint mit Tests · Abschlusspräsentation 28.01.2027 · Beleg bis 31.01.2027 |
| **Board** | GitHub Issues, Milestone „Sprint 4“ |

| Version | Datum | Änderung |
| --- | --- | --- |
| 0.1 | 13.12.2026 | Entwurf mit den Aufgaben, die aus Sprint 3 verschoben wurden |

---

## 1. Kurzbeschreibung

In Sprint 3 liegt der Schwerpunkt auf der Zwischenpräsentation: Die vorhandenen Seiten werden an das Backend angebunden und im Design fertiggestellt. Alles andere ist nach Sprint 4 verschoben.

**Vorschlag für das Sprint-Ziel:** StartKlar wird funktional vollständig. Nutzer können ihr Profil vollständig verwalten, Businesspläne bearbeiten, löschen und als PDF exportieren und die Kapitel mit Hilfetexten ausfüllen; Gäste sehen eine eigene Ansicht; der Admin-Bereich läuft mit der echten Anmeldung. Parallel entstehen Testkonzept und Testfälle sowie die aktualisierten Diagramme, damit Sprint 5 für Tests, Fehlerbehebung und die Abschlusspräsentation frei ist.

Ali hatte in Sprint 3 nur wenig Zeit und übernimmt in Sprint 4 mehr Aufgaben.

---

## 2. Aufgaben (Stand Entwurf)

Die Verantwortlichen sind Vorschläge. Jede Aufgabe hat genau eine verantwortliche Person. Fällig ist jeweils das Ende von Sprint 4, sofern im Planning nichts anderes festgelegt wird.

| ID | Issue | Aufgabe | Kurzbeschreibung | Vorschlag |
| --- | --- | --- | --- | --- |
| S4-01 | #73 | Profilseite fertigstellen | Name, E-Mail und Passwort ändern, Konto mit allen Plänen löschen (FA-26), Avatar im Header; inkl. Backend-Endpunkte | Ali |
| S4-02 | neu | PDF-Export des Businessplans | Button „Als PDF herunterladen“ im Schritt „Ergebnis“ (FA-08, FA-19) | Ali |
| S4-03 | #39 | Kapitel-Seite mit Navigation und Hilfetexten | Vorher entscheiden, wo die Kapitel im Ablauf stehen (Vorschlag: Unternehmensdaten → Kapitel → Finanzen → Ergebnis); 5 Kapitel mit Hilfetexten (FA-03, FA-05) | Youssef |
| S4-04 | #40 | Ansicht für Gäste | Was Gäste ohne Anmeldung sehen und tun können | Youssef |
| S4-05 | #42 | Nutzungsbedingungen und Impressum | Texte fertigstellen | Youssef |
| S4-06 | #31 | Mitarbeiter und Kosten verwalten | Prüfen, was nach der Anbindung in Sprint 3 noch fehlt (Ändern, Prüfung, Tests), dann schließen | Leon |
| S4-07 | #75 | Steuern und Kredite | Nur falls in Sprint 3 nicht fertig geworden | Leon |
| S4-08 | neu | Businessplan bearbeiten und löschen im Backend | `PUT` und `DELETE /api/plans/{id}`, nur für den Besitzer; Tests | Mohamad |
| S4-09 | neu | Test: Daten bleiben nach Neustart erhalten | Automatischer Test für NFA-15 (aus Sprint 2 offen) | Mohamad |
| S4-10 | neu | Admin-Bereich an die echte Anmeldung anbinden | Nur Rolle „Admin“, Demo-Dateien entfernen, echte Statistiken | Nazar |
| S4-11 | #22 | ER-Modell der Datenbank | Mit Nutzern und Rollen, Zuordnung Plan → Nutzer, Feedback, Support, Audit | Nazar |
| S4-12 | neu | Use-Case-Diagramm aktualisieren | Gast, Nutzer, Admin auf aktuellem Stand | Nazar |
| S4-13 | #43 | Testkonzept erstellen | Grundlage: Tests und QA-Report aus Sprint 3 | Maximilian |
| S4-14 | #44 | Testfälle aus den Akzeptanzkriterien | | Maximilian |
| S4-15 | #45 | API-Tests der Backend-Endpunkte | | Maximilian |
| S4-16 | #46 | Oberflächentests (Browser, Responsivität, Tastatur) | | Maximilian |
| S4-17 | neu | Dokumentation Sprint 4 | Sprintplan (nach dem Planning) und Dokumentation, .docx in der MiCloud | Youssef |
| S4-18 | neu | Sprint Review, Retrospektive, Planning Sprint 5 | Leitung und Protokoll | Nazar |
| S4-19 | neu | UML-Klassendiagramm aktualisieren | An den aktuellen Code anpassen | Mohamad |

### Aufgaben pro Person (Vorschlag)

| Person | Aufgaben |
| --- | --- |
| Nazar | S4-10, S4-11, S4-12, S4-18 |
| Mohamad | S4-08, S4-09, S4-19 |
| Leon | S4-06, (S4-07) |
| Youssef | S4-03, S4-04, S4-05, S4-17 |
| Maximilian | S4-13, S4-14, S4-15, S4-16 |
| Ali | S4-01, S4-02 |

---

## 3. Im Planning am 17.12. zu klären

- Ende von Sprint 4 und Termine während der Weihnachtsferien (Check-ins, Erreichbarkeit)
- Feedback aus der Zwischenpräsentation: neue oder geänderte Aufgaben
- Offene Aufgaben aus Sprint 3, die nicht bis zum Code-Freeze fertig wurden
- Ablauf eines Businessplans mit Kapiteln (FA-03) für S4-03
- PDF-Export im Frontend (Druckansicht) oder im Backend erzeugen (S4-02)
- Verantwortliche bestätigen, Aufwände schätzen
