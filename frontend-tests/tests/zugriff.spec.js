/*
 * zugriff.spec.js – Wer sieht welche Seiten?
 *
 *   - Angemeldete Benutzer sehen den normalen Inhalt (kein „Bitte zuerst anmelden“).
 *   - Gäste sehen einen Hinweis zum Anmelden oder werden zum Login weitergeleitet.
 */

import { test, expect } from "@playwright/test";
import { PROTECTED_PAGES, LOGIN_HINT, registerUser } from "./helpers.js";

test.describe("angemeldet", () => {
    for (const url of PROTECTED_PAGES) {
        test(`${url} zeigt angemeldeten Benutzern den Inhalt`, async ({ page }) => {
            await registerUser(page);
            await page.goto(url);
            await page.waitForLoadState("networkidle");

            await expect(page).not.toHaveURL(/auth\/login\.html/);
            await expect(page.locator("main")).not.toContainText(LOGIN_HINT);
            // Die Seite hat echten Inhalt, nicht nur eine leere Hülle
            await expect(page.locator("main h1")).toBeVisible();
        });
    }
});

test.describe("als Gast", () => {
    // TODO: aktivieren (fixme entfernen), sobald die Gäste-Ansicht umgesetzt ist (PR #110).
    // Diese Tests beschreiben, wie es fertig aussehen soll.
    test.fixme();

    for (const url of PROTECTED_PAGES) {
        test(`${url} zeigt Gästen den Anmelde-Hinweis`, async ({ page }) => {
            await page.goto(url);
            await page.waitForLoadState("networkidle");

            const redirectedToLogin = /auth\/login\.html/.test(page.url());
            if (!redirectedToLogin) {
                await expect(page.locator("main")).toContainText(LOGIN_HINT);
                await expect(page.getByRole("link", { name: /anmelden|login/i }).first()).toBeVisible();
            }
        });
    }
});
