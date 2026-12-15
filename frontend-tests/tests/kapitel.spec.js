/*
 * kapitel.spec.js – Kapitel-Seite des Businessplans (pages/kapitel.html, Issue #39).
 *
 * Die Tests laufen erst, wenn es die Seite gibt; vorher werden sie übersprungen.
 */

import { test, expect } from "@playwright/test";
import { frontendFileExists, registerUser, createPlan, getPlan } from "./helpers.js";

test.skip(!frontendFileExists("pages/kapitel.html"), "pages/kapitel.html gibt es noch nicht");

test.beforeEach(async ({ page }) => {
    await registerUser(page);
});

test("Eingaben werden gespeichert und nach dem Neuladen wieder angezeigt", async ({ page }) => {
    const plan = await createPlan(page);
    await page.goto(`/pages/kapitel.html?planId=${plan.id}`);

    const title = page.locator("#chapter-title");
    const input = page.locator("#chapter-input");
    await expect(title).toHaveText("Geschäftsidee");

    await input.fill("Ein mobiles Café für Studierende");
    await page.getByRole("button", { name: "Weiter" }).click();
    await expect(title).toHaveText("Markt und Wettbewerb");

    // Nach dem Neuladen öffnet sich das zuletzt bearbeitete Kapitel
    await page.reload();
    await expect(title).toHaveText("Markt und Wettbewerb");

    // Der Text aus Kapitel 1 ist noch da
    await page.getByRole("button", { name: "Zurück" }).click();
    await expect(title).toHaveText("Geschäftsidee");
    await expect(input).toHaveValue("Ein mobiles Café für Studierende");

    // … und liegt wirklich im Backend
    const saved = await getPlan(page, plan.id);
    const idea = saved.chapters.find(chapter => chapter.type === "BUSINESS_IDEA");
    expect(idea.content).toBe("Ein mobiles Café für Studierende");
});

test("Ausgefülltes Kapitel zählt für den Fortschritt", async ({ page }) => {
    const plan = await createPlan(page);
    await page.goto(`/pages/kapitel.html?planId=${plan.id}`);

    await page.locator("#chapter-input").fill("Ein mobiles Café für Studierende");
    await page.getByRole("button", { name: "Weiter" }).click();
    await expect(page.locator("#chapter-title")).toHaveText("Markt und Wettbewerb");

    const saved = await getPlan(page, plan.id);
    expect(saved.completedChapters, "completedChapters nach einem ausgefüllten Kapitel").toBeGreaterThanOrEqual(1);
});

test("Speichert nicht bei jedem Tastendruck", async ({ page }) => {
    const plan = await createPlan(page);
    await page.goto(`/pages/kapitel.html?planId=${plan.id}`);
    await expect(page.locator("#chapter-title")).toHaveText("Geschäftsidee");

    let saveRequests = 0;
    page.on("request", request => {
        if (request.method() === "PUT" && request.url().includes("/chapters/")) {
            saveRequests++;
        }
    });

    // 22 Zeichen wie beim echten Tippen
    await page.locator("#chapter-input").pressSequentially("Mobiles Café am Campus", { delay: 30 });
    await page.waitForTimeout(1500);

    expect(saveRequests, "Speicher-Anfragen beim Tippen von 22 Zeichen").toBeLessThanOrEqual(3);
});

test("Ohne gültigen Plan kann man nichts eingeben", async ({ page }) => {
    await page.goto("/pages/kapitel.html?planId=999999");

    await expect(page.getByRole("status").first()).toContainText(/nicht/i);
    await expect(page.locator("#chapter-input")).toBeDisabled();
    await expect(page.getByRole("button", { name: "Weiter" })).toBeDisabled();
});
