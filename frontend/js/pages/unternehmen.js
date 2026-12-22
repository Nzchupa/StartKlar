/*
 * unternehmen.js – Übersicht der Businesspläne (pages/unternehmen.html)
 *
 * Lädt die Pläne vom Backend, legt neue an und öffnet sie auf der Kapitel-Seite.
 *
 * TODO: Pläne gehören im Backend noch keinem Konto (NFA-14), deshalb sehen alle dieselbe Liste.
 */

document.addEventListener("DOMContentLoaded", async () => {
    const list = document.getElementById("plan-list");
    const count = document.getElementById("plan-count");
    const emptyState = document.getElementById("plan-empty");
    const form = document.getElementById("plan-form");
    const nameInput = document.getElementById("plan-name");
    const industrySelect = document.getElementById("plan-industry");
    const errorText = document.getElementById("plan-error");

    function showError(message) {
        errorText.textContent = message || "";
        errorText.hidden = !message;
    }

    function openPlan(plan) {
        window.location.href = "/pages/kapitel.html?planId=" + encodeURIComponent(plan.id);
    }

    function planItem(plan, industries) {
        const link = document.createElement("a");
        link.href = "/pages/kapitel.html?planId=" + encodeURIComponent(plan.id);
        link.textContent = plan.name;

        const industry = industries.find(entry => entry.value === plan.industry);
        const details = document.createElement("span");
        details.className = "text-muted";
        details.textContent = (industry ? industry.label + " · " : "")
            + `${plan.completedChapters} von ${plan.chapters.length} Kapiteln ausgefüllt`;

        const item = document.createElement("li");
        item.append(link, details);
        return item;
    }

    form.addEventListener("submit", async event => {
        event.preventDefault();
        showError("");
        const name = nameInput.value.trim();
        if (!name || !industrySelect.value) {
            showError("Bitte einen Namen eingeben und eine Branche auswählen.");
            return;
        }
        const button = form.querySelector("button[type='submit']");
        button.disabled = true;
        try {
            openPlan(await Api.createPlan(name, industrySelect.value));
        } catch (error) {
            showError(error.message);
        } finally {
            button.disabled = false;
        }
    });

    try {
        const [industries, plans] = await Promise.all([Api.getIndustries(), Api.getPlans()]);
        industries.forEach(industry => industrySelect.add(new Option(industry.label, industry.value)));
        list.replaceChildren(...plans.map(plan => planItem(plan, industries)));
        count.textContent = plans.length === 1 ? "1 Businessplan" : plans.length + " Businesspläne";
        emptyState.hidden = plans.length > 0;
    } catch (error) {
        showError(error.message);
    }
});
