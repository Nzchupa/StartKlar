/*
 * unternehmen.spec.js – Businessplan anlegen, bearbeiten und in der Übersicht wiederfinden.
 */

import { test, expect } from "@playwright/test";
import { registerUser } from "./helpers.js";

test("Neuer Plan öffnet die Kapitel und zeigt danach den Fortschritt", async ({ page }) => {
    const name = "Café " + Date.now();
    await registerUser(page);
    await page.goto("/pages/unternehmen.html");
    await page.getByLabel("Name des Unternehmens").fill(name);
    await page.getByLabel("Branche").selectOption({ label: "Gastronomie" });
    await page.getByRole("button", { name: "Anlegen und starten" }).click();

    await expect(page).toHaveURL(/kapitel\.html\?planId=\d+/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(name);
    await page.locator("#chapter-input").fill("Ein mobiles Café");
    await expect(page.locator("#save-status")).toHaveText("Gespeichert.");

    await page.getByRole("link", { name: /Zurück zu meinen/ }).click();
    await expect(page.getByRole("listitem").filter({ hasText: name })).toContainText("1 von 5 Kapiteln");
});

test("Speicherfehler: Kapitel bleibt offen und der Text erhalten", async ({ page }) => {
    await registerUser(page);
    await page.goto("/pages/unternehmen.html");
    await page.getByLabel("Name des Unternehmens").fill("Fehlertest");
    await page.getByLabel("Branche").selectOption({ label: "Handwerk" });
    await page.getByRole("button", { name: "Anlegen und starten" }).click();
    await expect(page.locator("#chapter-input")).toBeEnabled();

    await page.route("**/chapters/**", route => route.abort());
    await page.locator("#chapter-input").fill("Darf nicht verloren gehen");
    await page.getByRole("button", { name: "Weiter" }).click();
    await expect(page.locator("#save-status")).toContainText("Speichern fehlgeschlagen");
    await expect(page.locator("#chapter-title")).toHaveText("Geschäftsidee");
    await expect(page.locator("#chapter-input")).toHaveValue("Darf nicht verloren gehen");
});
