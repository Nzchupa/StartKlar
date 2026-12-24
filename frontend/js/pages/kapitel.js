
let chapters = [];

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



async function loadAnswers() {
    try {
        chapters = await Api.getChapters(planId);
        chapterList.innerHTML = "";

chapters.forEach(chapter => {
    const item = document.createElement("li");
    item.textContent = chapter.title;
    chapterList.appendChild(item);
});

        chapters.forEach((chapter, index) => {
            answers[index] = chapter.content || "";
        });

    } catch (error) {
        saveStatus.textContent =
            "Kapitel konnten nicht geladen werden: " + error.message;
    }
}

async function saveAnswer(markCompleted = false) {
    answers[currentChapter] = inputElement.value;

    try {
        if (!planId) {
            saveStatus.textContent = "Kein Businessplan ausgewählt.";
            return false;
        }

        const completed =
            markCompleted || inputElement.value.trim().length > 0;

        await Api.saveChapter(
            planId,
            chapters[currentChapter].type,
            inputElement.value,
            completed
        );

        saveStatus.textContent = "Alle Eingaben erfolgreich gespeichert.";
        return true;
    } catch (error) {
        saveStatus.textContent =
            "Speichern fehlgeschlagen: " + error.message;
        return false;
    }
}
 

function renderChapter() {
    const chapter = chapters[currentChapter];
   
    titleElement.textContent = chapter.title;
    chapterLabel.textContent = "Beschreibe dein Kapitel:";
    inputElement.value = answers[currentChapter] || "";
    inputElement.setAttribute("aria-label", chapter.title);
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
    const saved = await saveAnswer();
    if (!saved) {
        return;
    }

    if (currentChapter > 0) {
        currentChapter--;

        await Api.saveLastChapter(
            planId,
            chapters[currentChapter].type
        );

        renderChapter();
    }
});

nextButton.addEventListener("click", async () => {
    const saved = await saveAnswer(true);
    if (!saved) {
        return;
    }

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
