/*
 * kapitel.js – Kapitel eines Businessplans bearbeiten (pages/kapitel.html?planId=...)
 *
 * Gespeichert wird kurz nach dem Tippen, beim Wechsel des Kapitels und nie bei jedem Tastendruck.
 * Ein Kapitel zählt als ausgefüllt, sobald es Text enthält.
 */

document.addEventListener("DOMContentLoaded", () => {
    const SAVE_DELAY_MS = 800;

    const chapters = [
        {
            title: "Geschäftsidee",
            type: "BUSINESS_IDEA",
            label: "Beschreibe deine Geschäftsidee:",
            help: "Erkläre, welches Problem dein Unternehmen löst und welches Produkt oder welche Dienstleistung du anbietest.",
            example: "Beispiel: Ein lokaler Lieferservice für gesunde Mahlzeiten."
        },
        {
            title: "Markt und Wettbewerb",
            type: "MARKET_ANALYSIS",
            label: "Beschreibe deinen Markt und deine Konkurrenz:",
            help: "Überlege, wer deine Kunden sind, wie groß dein Markt ist und welche Wettbewerber es gibt.",
            example: "Beispiel: Berufstätige in deiner Stadt, die wenig Zeit zum Kochen haben."
        },
        {
            title: "Marketing",
            type: "MARKETING",
            label: "Wie möchtest du deine Kunden erreichen?",
            help: "Beschreibe, wie du auf dein Unternehmen aufmerksam machen und Kunden gewinnen möchtest.",
            example: "Beispiel: Werbung über soziale Medien und Flyer."
        },
        {
            title: "Team und Organisation",
            type: "TEAM",
            label: "Wer arbeitet in deinem Unternehmen?",
            help: "Beschreibe, wer welche Aufgaben übernimmt und wie dein Unternehmen organisiert ist.",
            example: "Beispiel: Eine Person übernimmt die Geschäftsführung, eine weitere den Verkauf."
        },
        {
            title: "Finanzplan",
            type: "FINANCE",
            label: "Welche Einnahmen und Ausgaben erwartest du?",
            help: "Überlege, welche Kosten entstehen und wie viel Umsatz du erwartest.",
            example: "Beispiel: Monatliche Einnahmen von 3.000 Euro und Ausgaben von 2.000 Euro."
        }
    ];

    const planId = new URLSearchParams(window.location.search).get("planId");
    const planTitle = document.getElementById("plan-title");
    const titleElement = document.getElementById("chapter-title");
    const inputElement = document.getElementById("chapter-input");
    const chapterLabel = document.getElementById("chapter-label");
    const helpElement = document.getElementById("chapter-help");
    const exampleElement = document.getElementById("chapter-example");
    const previousButton = document.getElementById("previous-button");
    const nextButton = document.getElementById("next-button");
    const saveStatus = document.getElementById("save-status");
    const chapterItems = Array.from(document.getElementById("chapter-list").children);

    let currentChapter = 0;
    let saveTimer = null;
    let runningSave = Promise.resolve(true);
    /** Zuletzt im Backend gespeicherter Text je Kapitel. */
    const savedTexts = chapters.map(() => "");

    function hasUnsavedText() {
        return inputElement.value !== savedTexts[currentChapter];
    }

    /** Speichert den Text des aktuellen Kapitels, falls er sich geändert hat. */
    async function saveNow() {
        clearTimeout(saveTimer);
        const index = currentChapter;
        const text = inputElement.value;
        if (text === savedTexts[index]) {
            return true;
        }
        saveStatus.textContent = "Wird gespeichert …";
        try {
            await Api.saveChapter(planId, chapters[index].type, text, text.trim() !== "");
            savedTexts[index] = text;
            saveStatus.textContent = "Gespeichert.";
            return true;
        } catch (error) {
            saveStatus.textContent = "Speichern fehlgeschlagen: " + error.message;
            return false;
        }
    }

    /** Hängt das Speichern hinten an, damit sich zwei Anfragen nie überholen. */
    function save() {
        runningSave = runningSave.then(saveNow);
        return runningSave;
    }

    function setEnabled(enabled) {
        inputElement.disabled = !enabled;
        nextButton.disabled = !enabled;
        previousButton.disabled = !enabled || currentChapter === 0;
    }

    function renderChapter() {
        const chapter = chapters[currentChapter];
        titleElement.textContent = chapter.title;
        chapterLabel.textContent = chapter.label;
        inputElement.value = savedTexts[currentChapter];
        helpElement.textContent = chapter.help;
        exampleElement.textContent = chapter.example;
        nextButton.textContent = currentChapter === chapters.length - 1 ? "Abschließen" : "Weiter";
        chapterItems.forEach((item, index) => {
            if (index === currentChapter) {
                item.setAttribute("aria-current", "step");
            } else {
                item.removeAttribute("aria-current");
            }
        });
        saveStatus.textContent = `Kapitel ${currentChapter + 1} von ${chapters.length}`;
        setEnabled(true);
    }

    /** Wechselt das Kapitel. Bei einem Fehler bleibt der Text stehen. */
    async function goTo(index) {
        setEnabled(false);
        if (!await save()) {
            setEnabled(true);
            return;
        }
        try {
            await Api.saveLastChapter(planId, chapters[index].type);
            currentChapter = index;
            renderChapter();
        } catch (error) {
            saveStatus.textContent = "Kapitelwechsel fehlgeschlagen: " + error.message;
            setEnabled(true);
        }
    }

    async function finish() {
        setEnabled(false);
        const saved = await save();
        setEnabled(true);
        if (saved) {
            const empty = chapters.filter((chapter, index) => savedTexts[index].trim() === "");
            saveStatus.textContent = empty.length === 0
                ? "Alle fünf Kapitel sind ausgefüllt und gespeichert."
                : "Gespeichert. Noch leer: " + empty.map(chapter => chapter.title).join(", ") + ".";
        }
    }

    async function loadPlan() {
        setEnabled(false);
        if (!planId) {
            saveStatus.textContent = "Es ist kein Businessplan ausgewählt. Bitte einen Plan unter „Mein Unternehmen“ öffnen, sonst kann nichts gespeichert werden.";
            return;
        }
        try {
            const plan = await Api.getPlan(planId);
            planTitle.textContent = plan.name;
            plan.chapters.forEach(saved => {
                const index = chapters.findIndex(chapter => chapter.type === saved.type);
                if (index !== -1) {
                    savedTexts[index] = saved.content || "";
                }
            });
            currentChapter = Math.max(0, chapters.findIndex(chapter => chapter.type === plan.lastChapter));
            renderChapter();
        } catch (error) {
            saveStatus.textContent = "Businessplan konnte nicht geladen werden: " + error.message;
        }
    }

    inputElement.addEventListener("input", () => {
        saveStatus.textContent = "Noch nicht gespeichert …";
        clearTimeout(saveTimer);
        saveTimer = setTimeout(save, SAVE_DELAY_MS);
    });
    previousButton.addEventListener("click", () => goTo(currentChapter - 1));
    nextButton.addEventListener("click", () => {
        if (currentChapter < chapters.length - 1) {
            goTo(currentChapter + 1);
        } else {
            finish();
        }
    });
    window.addEventListener("beforeunload", event => {
        if (!inputElement.disabled && hasUnsavedText()) {
            save();
            event.preventDefault(); // Browser fragt nach, bevor Text verloren geht
        }
    });

    loadPlan();
});
