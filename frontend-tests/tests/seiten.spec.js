/*
 * seiten.spec.js – Grundcheck für jede HTML-Seite im Frontend.
 *
 * Für jede Seite unter frontend/ (außer der Vorlage):
 *   - Seite lädt (kein 404),
 *   - kein JavaScript-Fehler im Browser,
 *   - alle CSS-, JS- und Bilddateien werden gefunden,
 *   - Screenshot der ganzen Seite wird an den Test-Bericht angehängt
 *     (im Pull Request unter "Artifacts → playwright-report" ansehen).
 *
 * Neue Seiten werden automatisch mitgeprüft.
 */

import { test, expect } from "@playwright/test";
import { readdirSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const frontendDir = resolve("../frontend");
const SKIP = ["pages/vorlage.html"];

/** Alle HTML-Dateien als URL-Pfade, z. B. "/pages/profil.html". */
function allPages(dir = frontendDir) {
    return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
        const path = join(dir, entry.name);
        if (entry.isDirectory()) {
            return allPages(path);
        }
        const rel = relative(frontendDir, path).replaceAll("\\", "/");
        return entry.name.endsWith(".html") && !SKIP.includes(rel) ? ["/" + rel] : [];
    });
}

for (const url of allPages()) {
    test(`Seite ${url} lädt ohne Fehler`, async ({ page }, testInfo) => {
        const jsErrors = [];
        const missingFiles = [];

        page.on("pageerror", error => jsErrors.push(error.message));
        page.on("response", response => {
            const path = new URL(response.url()).pathname;
            // API-Antworten wie 401 (nicht angemeldet) sind hier in Ordnung, nur Dateien zählen
            if (response.status() === 404 && !path.startsWith("/api/")) {
                missingFiles.push(path);
            }
        });
        page.on("dialog", dialog => dialog.dismiss());

        const response = await page.goto(url);
        expect(response?.status(), "HTTP-Status der Seite").toBeLessThan(400);
        await page.waitForLoadState("networkidle");

        await testInfo.attach("screenshot", {
            body: await page.screenshot({ fullPage: true }),
            contentType: "image/png"
        });

        expect(missingFiles, "Dateien, die nicht gefunden wurden (404)").toEqual([]);
        expect(jsErrors, "JavaScript-Fehler im Browser").toEqual([]);
        await expect(page).toHaveTitle(/\S/);
    });
}
