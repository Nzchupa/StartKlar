/*
 * anmeldung.spec.js – Registrierung und Login über die Oberfläche.
 */

import { test, expect } from "@playwright/test";
import { newCredentials, registerUser } from "./helpers.js";

test("Registrierung über das Formular legt ein Konto an", async ({ page }) => {
    const user = newCredentials();
    page.on("dialog", dialog => dialog.accept());

    await page.goto("/pages/auth/registrierung.html");
    await page.getByLabel("Vor- und Nachname").fill(user.name);
    await page.getByLabel("E-Mail-Adresse").fill(user.email);
    await page.getByLabel("Passwort").fill(user.password);
    await page.getByRole("button", { name: "Registrieren" }).click();

    // Nach der Registrierung geht es zum Login
    await expect(page).toHaveURL(/login\.html/);

    // Das Konto existiert: Login über die API klappt
    const login = await page.request.post("/api/auth/login", {
        data: { email: user.email, password: user.password }
    });
    expect(login.status()).toBe(200);
});

test("Login mit richtigen Daten meldet an", async ({ page }) => {
    const user = await registerUser(page);
    await page.request.post("/api/auth/logout");

    await page.goto("/pages/auth/login.html");
    await page.getByLabel("E-Mail-Adresse").fill(user.email);
    await page.getByLabel("Passwort").fill(user.password);
    await page.getByRole("button", { name: "Login" }).click();

    await expect(page).not.toHaveURL(/login\.html/);
    const me = await page.request.get("/api/auth/me");
    expect(me.status()).toBe(200);
    expect((await me.json()).email).toBe(user.email);
});

test("Login mit falschem Passwort zeigt eine Fehlermeldung", async ({ page }) => {
    const user = await registerUser(page);
    await page.request.post("/api/auth/logout");

    // Die Meldung darf als alert()-Fenster oder als Text unter dem Formular kommen
    let dialogMessage = "";
    page.on("dialog", dialog => {
        dialogMessage = dialog.message();
        dialog.dismiss();
    });

    await page.goto("/pages/auth/login.html");
    await page.getByLabel("E-Mail-Adresse").fill(user.email);
    await page.getByLabel("Passwort").fill("falsches-passwort");
    await page.getByRole("button", { name: "Login" }).click();

    await expect(async () => {
        const inlineError = await page.getByRole("alert").filter({ hasText: /\S/ }).isVisible();
        expect(inlineError || dialogMessage !== "", "Fehlermeldung (alert oder Text)").toBeTruthy();
    }).toPass({ timeout: 5_000 });
    await expect(page).toHaveURL(/login\.html/);
});
