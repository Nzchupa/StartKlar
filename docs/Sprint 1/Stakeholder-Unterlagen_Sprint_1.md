# Unterlagen für das Stakeholder-Gespräch

**StartKlar – Businessplantool** · Gruppe 5 · Einführung in die Informatik I · Hochschule Mittweida · WS 2026/27
Sprint 1 · Version 1.0 · Stand: 25.11.2026 · Aufgabe S1-09

| | |
| --- | --- |
| **Team** | Nazar Chuprii (Teamleitung), Maximilian Mikusch, Youssef Al Khallaf, Leon Rapp, Mohamad Al Ajal, Ali Khdeir |
| **Zweck** | Der Stakeholder prüft unsere Anforderungsanalyse, priorisiert mit uns die Anforderungen und bestätigt den MVP-Umfang. |
| **Word-Fassung** | `StartKlar_Sprint1_Stakeholder.docx` (enthält zusätzlich alle Anforderungen und Use Cases als Tabellen) |

| Version | Datum | Änderung |
| --- | --- | --- |
| 1.0 | 25.11.2026 | Unterlagen für das Gespräch erstellt (Word); Markdown-Fassung für GitHub am 09.12.2026 ohne inhaltliche Änderungen ergänzt |

---

## 1. Worum geht es?

**Problem:** Für eine Gründung braucht man einen Businessplan. Meist gibt es dafür nur Excel-Vorlagen. Diese haben mehrere Nachteile:

| Problem | Was das bedeutet |
| --- | --- |
| Unübersichtlich | Viele Tabellen und Reiter – man weiß nicht, wo man anfangen soll. |
| Fehleranfällig | Formeln gehen schnell kaputt, Rechenfehler fallen spät auf. |
| Keine Erklärungen | Begriffe wie Liquidität oder Break-even werden nicht erklärt. |
| Kein Überblick | Man sieht nicht, was schon fertig ist und was noch fehlt. |
| Schwer zu teilen | Dateien werden per E-Mail verschickt, es gibt viele Versionen. |

Deshalb geben viele Gründerinnen und Gründer auf oder ihr Plan bleibt unvollständig.

**Ziel:** Wir entwickeln die Webanwendung StartKlar. Sie führt Schritt für Schritt durch den Businessplan, erklärt Fachbegriffe, rechnet Gewinn und Verlust automatisch aus und speichert alles – ohne Excel.

**Zielgruppe:** Menschen, die gründen wollen, aber keine Erfahrung mit Businessplänen haben – zum Beispiel für ein Café, einen Handwerksbetrieb oder als Freelancer. Außerdem Gründungsberater und Lehrende.

| Was die Nutzer brauchen | Was StartKlar dafür bietet |
| --- | --- |
| „Ich weiß nicht, wo ich anfangen soll.“ | Vorlage mit Kapiteln, Schritt für Schritt |
| „Ich verstehe die Begriffe nicht.“ | Hilfetexte, Beispiele, Glossar |
| „Rechnet sich meine Idee?“ | Automatische Berechnung von Gewinn und Verlust |
| „Ich habe nicht alles auf einmal Zeit.“ | Speichern und später weitermachen |
| „Ich muss den Plan bei der Bank abgeben.“ | Export als PDF |

Ausführlich: [Problemstellung, Zielsetzung und Zielgruppe](Problemstellung_und_Zielgruppe.md)

---

## 2. Stakeholderanalyse

Stakeholder sind alle, die an StartKlar beteiligt sind oder davon betroffen sind. Wir haben sie nach **Einfluss** und **Interesse** eingeordnet.

| Stakeholder | Was erwartet er? | Einfluss | Interesse | Wie binden wir ihn ein? |
| --- | --- | --- | --- | --- |
| Prof. Dr.-Ing. Baumgart (Auftraggeber) | realistischer MVP, guter Projektablauf, Dokumentation | hoch | hoch | Präsentationen und Coachings, Dokumente in der Nextcloud |
| Team Gruppe 5 | machbare Aufgaben, Lernerfolg, gute Note | hoch | hoch | WhatsApp, Discord, GitHub; 2× pro Woche kurzer Check-in |
| Gründerinnen und Gründer (Nutzer) | einfache Bedienung, Erklärungen, richtige Zahlen | gering | hoch | Test des Prototyps vor der Zwischenpräsentation |
| Gründungsberatung (z. B. IHK) | vollständige und plausible Pläne | mittel | mittel | bei Bedarf kurz befragen |
| Datenschutz (DSGVO) | sichere Speicherung, Daten löschbar | hoch | gering | Anforderungen NFA-03 und NFA-04 einhalten |
| Banken und Förderstellen | glaubwürdiger, vollständiger Plan | gering | gering | beobachten – sie lesen nur den fertigen Plan |
| Andere Projektgruppen | verständliche Präsentationen | gering | mittel | bei den Präsentationen informieren |

**Macht-Interesse-Matrix**

| | Interesse gering | Interesse hoch |
| --- | --- | --- |
| **Einfluss hoch** | *Zufriedenstellen:* Datenschutz (DSGVO) | *Eng einbinden:* Prof. Dr.-Ing. Baumgart, Team Gruppe 5 |
| **Einfluss gering** | *Beobachten:* Banken und Förderstellen | *Informieren:* Gründerinnen und Gründer, Gründungsberatung, andere Projektgruppen |

Die ausführliche Stakeholderanalyse folgt in Sprint 2 (Abgabe 10.12.2026).

---

## 3. Anforderungen und MVP

Die Anforderungen sind nach **MoSCoW** priorisiert: Must = muss rein · Should = sollte rein, wenn Zeit bleibt · Could = wäre schön. Vollständige Liste mit Akzeptanzkriterien: [Anforderungsdokument v0.2](anforderungen/Anforderungen.md) (FA-01 bis FA-21, NFA-01 bis NFA-19, R-01 bis R-05).

**Rahmenbedingungen und Grenzen**

- **Technik:** Webanwendung; Backend mit Java 21 und Spring Boot, Frontend mit HTML, CSS und JavaScript; Code auf GitHub.
- **Nutzerrollen:** Gast (ohne Konto, sieht nur Beispiele), Nutzer (erstellt eigene Businesspläne), Admin (verwaltet Konten und Inhalte). Details: [Benutzerrollen](Benutzerrollen.md).
- **Nicht geplant:** mobile App, Bezahlfunktion, gemeinsames Bearbeiten in Echtzeit, Steuer- oder Rechtsberatung, Anbindung an Bankkonten.

**Unser MVP:** Plan anlegen → Branche wählen → Kapitel mit Hilfetexten ausfüllen → Kosten, Mitarbeiter und Umsätze eintragen → Gewinn/Verlust sehen → speichern und später weitermachen (FA-02, FA-03, FA-04, FA-05, FA-10, FA-11, FA-14, FA-16).

---

## 4. Use Cases

Das [Use-Case-Diagramm](User-Case/Use-Case-Diagramm.png) zeigt, was ein Gründer mit StartKlar machen kann; die MVP-Use-Cases sind blau markiert. Die Beschreibungen aller 19 Use Cases stehen in [Use-Case-Beschreibungen](anforderungen/Use_Cases.md).

---

## 5. Sprint 1 – Planung

Zeitraum 13.11. – 26.11.2026 · Termine: 19.11. Präsentation Anforderungsanalyse · 19.–26.11. Gespräch mit dem Stakeholder · 26.11. Vorstellung MVP. Aufgaben und Status: [Sprintplan Sprint 1](Sprintplan_Sprint_1.md).

---

## 6. Offene Fragen an den Stakeholder

| Nr. | Frage | Unser Vorschlag |
| --- | --- | --- |
| 1 | FA-07 und FA-14 beschreiben beide Finanzberechnungen. Zusammenlegen? | FA-14 = Gewinn/Verlust (Must), FA-07 = weitere Kennzahlen (Should). |
| 2 | FA-08 und FA-19 beschreiben beide den PDF-Export. Zusammenlegen? | Ja, zu einer Anforderung; Umsetzung in Sprint 2. |
| 3 | Muss man sich registrieren, um einen Plan zu erstellen? | Ja. Ohne Konto sieht man nur Beispiele. Einen Login-Prototyp gibt es schon. |
| 4 | Brauchen wir einen Admin-Bereich (FA-22 bis FA-26)? | Ja, aber erst nach dem MVP. |
| 5 | Welche Branchen soll es geben? | Gastronomie, Handwerk, Dienstleistung, Freiberuf, Online-Handel. |
| 6 | Wie genau soll der Finanzplan sein? | Im MVP pro Jahr, später auch pro Monat. |

---

## Korrekturen

| Datum | Bearbeitet von | Änderung |
| --- | --- | --- |
| 09.12.2026 | Nazar Chuprii | Markdown-Fassung der Word-Unterlagen vom 25.11.2026 erstellt |
