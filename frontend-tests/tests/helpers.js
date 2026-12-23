/*
 * helpers.js – gemeinsame Hilfsfunktionen für die Browser-Tests.
 *
 * Konten und Pläne werden direkt über die REST-API angelegt (schnell und unabhängig von der
 * Oberfläche). page.request teilt sich die Cookies mit dem Browser-Tab – nach registerUser()
 * ist der Tab also angemeldet.
 */

import { expect } from "@playwright/test";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

/** Seiten, die nur angemeldete Benutzer sehen sollen. */
export const PROTECTED_PAGES = [
    "/pages/unternehmen.html",
    "/pages/unternehmensdaten.html",
    "/pages/kosten-umsatz.html",
    "/pages/businessplan.html"
];

/** Text, den die Gäste-Ansicht anzeigt. */
export const LOGIN_HINT = /bitte zuerst anmelden/i;

/** true, wenn die Datei im Ordner frontend/ existiert (z. B. "pages/kapitel.html"). */
export function frontendFileExists(path) {
    return existsSync(resolve("../frontend", path));
}

/** Erzeugt Zugangsdaten mit eindeutiger E-Mail-Adresse. */
export function newCredentials() {
    const id = `${Date.now()}-${Math.floor(Math.random() * 1e6)}`;
    return {
        name: "Test Nutzer",
        email: `test-${id}@example.de`,
        password: "Test1234!"
    };
}

/**
 * Registriert ein neues Konto über die API und meldet es an. Danach ist der Tab angemeldet.
 * @returns {Promise<{name: string, email: string, password: string}>}
 */
export async function registerUser(page) {
    const credentials = newCredentials();
    const response = await page.request.post("/api/auth/register", { data: credentials });
    expect(response.status(), "Registrierung über die API").toBe(201);
    const login = await page.request.post("/api/auth/login", {
        data: { email: credentials.email, password: credentials.password }
    });
    expect(login.status(), "Anmeldung über die API").toBe(200);
    return credentials;
}

/**
 * Legt über die API einen Businessplan an (erste Branche aus /api/industries).
 * @returns {Promise<{id: number}>} der angelegte Plan
 */
export async function createPlan(page, name = "Testplan") {
    const industries = await (await page.request.get("/api/industries")).json();
    const response = await page.request.post("/api/plans", {
        data: { name, industry: industries[0].value }
    });
    expect(response.status(), "Plan anlegen über die API").toBe(201);
    return response.json();
}

/** Lädt einen Plan über die API. */
export async function getPlan(page, planId) {
    const response = await page.request.get(`/api/plans/${planId}`);
    expect(response.ok()).toBeTruthy();
    return response.json();
}
