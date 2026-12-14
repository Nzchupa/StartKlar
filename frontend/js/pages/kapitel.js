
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

let currentChapter = 0;
let planId = new URLSearchParams(window.location.search).get("planId");
let answers = {};


const titleElement = document.getElementById("chapter-title");
const inputElement = document.getElementById("chapter-input");
const chapterLabel = document.getElementById("chapter-label");
const helpElement = document.getElementById("chapter-help");
const exampleElement = document.getElementById("chapter-example");
const previousButton = document.getElementById("previous-button");
const nextButton = document.getElementById("next-button");
const saveStatus = document.getElementById("save-status");
const chapterList = document.getElementById("chapter-list");

const storageKey = "startklar-chapter-answers";

async function loadAnswers() {
    try {
        const savedChapters = await Api.getChapters(planId);

        savedChapters.forEach(chapter => {
            const index = chapters.findIndex(
                item => item.type === chapter.type
            );

            if (index !== -1) {
                answers[index] = chapter.content || "";
            }
        });

    } catch (error) {
        saveStatus.textContent =
            "Kapitel konnten nicht geladen werden: " + error.message;
    }
}

async function saveAnswer() {
    answers[currentChapter] = inputElement.value;

    try {
        const planId = new URLSearchParams(window.location.search).get("planId");

        if (!planId) {
            saveStatus.textContent = "Kein Businessplan ausgewählt.";
            return;
        }

        await Api.saveChapter(
            planId,
            chapters[currentChapter].type,
            inputElement.value,
            false
        );

        saveStatus.textContent = "Alle Eingaben erfolgreich gespeichert.";
    } catch (error) {
        saveStatus.textContent = "Speichern fehlgeschlagen: " + error.message;
    }
}
 

function renderChapter() {
    const chapter = chapters[currentChapter];
   
    titleElement.textContent = chapter.title;
    chapterLabel.textContent = chapter.label;
    inputElement.value = answers[currentChapter] || "";
    inputElement.setAttribute("aria-label", chapter.label);
    helpElement.textContent = chapter.help;
    exampleElement.textContent = chapter.example;

    previousButton.disabled = currentChapter === 0;
    nextButton.textContent =
        currentChapter === chapters.length - 1 ? "Abschließen" : "Weiter";

    Array.from(chapterList.children).forEach((item, index) => {
        item.setAttribute(
            "aria-current",
            index === currentChapter ? "step" : "false"
        );
    });

    saveStatus.textContent = `Kapitel ${currentChapter + 1} von ${chapters.length}`;
}

previousButton.addEventListener("click", async () => {
    await saveAnswer();

    if (currentChapter > 0) {
        currentChapter--;
        await Api.saveLastChapter(planId, chapters[currentChapter].type);
        renderChapter();
    }
});

nextButton.addEventListener("click", async () => {
    await saveAnswer();

    if (currentChapter < chapters.length - 1) {
        currentChapter++;

        await Api.saveLastChapter(
            planId,
            chapters[currentChapter].type
        );

        renderChapter();
    } else {
        saveStatus.textContent =
            "Du hast alle fünf Kapitel durchgesehen. Deine Eingaben sind gespeichert.";
    }
});

inputElement.addEventListener("input", saveAnswer);

async function initializeChapters() {
    try {
        if (!planId) {
            saveStatus.textContent = "Kein Businessplan ausgewählt.";
            return;
        }

        const plan = await Api.getPlan(planId);

        await loadAnswers();

        const lastChapterIndex = chapters.findIndex(
            chapter => chapter.type === plan.lastChapter
        );

        if (lastChapterIndex !== -1) {
            currentChapter = lastChapterIndex;
        }

        renderChapter();

    } catch (error) {
        saveStatus.textContent =
            "Businessplan konnte nicht geladen werden: " + error.message;
    }
}

initializeChapters();
