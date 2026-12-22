/*
 * navigation.spec.js – Header, Weiterleitungen und Abmelden (js/auth-nav.js).
 */

import { test, expect } from "@playwright/test";
import { registerUser } from "./helpers.js";

const header = page => page.getByRole("navigation", { name: "Benutzerkonto" });

async function loginWithDemo(page, email) {
    await page.getByRole("button", { name: new RegExp(email.replaceAll(".", "\\.")) }).click();
    await page.getByRole("button", { name: "Login" }).click();
}

test("Gast: Header zeigt Login, geschützte Seite führt nach dem Login zurück", async ({ page }) => {
    await page.goto("/pages/kosten-umsatz.html");
    await expect(header(page).getByRole("link", { name: "Login" })).toBeVisible();
    await page.getByRole("link", { name: "Jetzt anmelden" }).click();
    await loginWithDemo(page, "demo@startklar.de");

    await expect(page).toHaveURL(/kosten-umsatz\.html/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Kostenplanung");
});

test("Gast wird vom Profil zum Login geschickt", async ({ page }) => {
    await page.goto("/pages/profil.html");
    await expect(page).toHaveURL(/login\.html\?weiter=/);
});

test("Benutzer: Header führt zum Unternehmen, zum Profil und zum Abmelden", async ({ page }) => {
    await registerUser(page);
    await page.goto("/");
    await expect(page.getByRole("link", { name: "Kostenlos registrieren" })).toHaveCount(0);
    await expect(header(page).getByRole("link", { name: "Admin" })).toHaveCount(0);

    await header(page).getByRole("link", { name: "Mein Unternehmen" }).click();
    await expect(page).toHaveURL(/unternehmen\.html/);

    const avatar = header(page).getByRole("link", { name: "Mein Profil" });
    await expect(avatar).toHaveText("TN");
    await avatar.click();
    await expect(page.getByLabel("Vorname")).toHaveValue("Test");

    await header(page).getByRole("button", { name: "Abmelden" }).click();
    await expect(header(page).getByRole("link", { name: "Login" })).toBeVisible();
    expect((await page.request.get("/api/auth/me")).status()).toBe(401);
});

test("Admin: Link im Header öffnet den Admin-Bereich", async ({ page }) => {
    await page.goto("/pages/auth/login.html?weiter=/pages/unternehmen.html");
    await loginWithDemo(page, "admin@startklar.de");
    await header(page).getByRole("link", { name: "Admin" }).click();
    await expect(page.locator("#account-name")).toHaveText("Demo Admin");
});

test("Admin-Bereich: Gäste kommen zum Login, Benutzer ohne Rechte zu ihrem Bereich", async ({ page }) => {
    await page.goto("/pages/admin.html?modus=api");
    await expect(page).toHaveURL(/auth\/login\.html\?weiter=/);
    await loginWithDemo(page, "demo@startklar.de");
    await expect(page).toHaveURL(/unternehmen\.html/);

    await page.goto("/pages/admin.html?modus=api");
    await expect(page).toHaveURL(/unternehmen\.html/);
});
