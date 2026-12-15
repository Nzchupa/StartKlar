/*
 * Playwright-Konfiguration für die Browser-Tests des StartKlar-Frontends.
 *
 * Playwright startet das Spring-Boot-Backend selbst (webServer unten), wartet auf /api/status
 * und öffnet dann die Seiten in Chromium – genau wie ein echter Benutzer.
 * Läuft das Backend lokal schon (z. B. aus IntelliJ), wird das laufende Backend benutzt.
 *
 * Die Tests benutzen eine eigene Datenbank (frontend-tests/.test-db/), damit Testdaten nicht in
 * der eigenen StartKlar-Datenbank landen. Jeder Test legt sich ein neues Konto mit eindeutiger
 * E-Mail an, deshalb stören alte Daten aus früheren Läufen nicht.
 */

import { defineConfig, devices } from "@playwright/test";
import { resolve } from "node:path";

const isCI = !!process.env.CI;
const baseURL = "http://localhost:8080";

// Startbefehl für das Backend. Im CI wird vorher ein JAR gebaut (schneller als spring-boot:run).
const startBackend = process.env.STARTKLAR_START_COMMAND
    ?? (process.platform === "win32" ? "mvnw.cmd -q spring-boot:run" : "./mvnw -q spring-boot:run");

export default defineConfig({
    testDir: "./tests",
    timeout: 30_000,
    expect: { timeout: 5_000 },
    fullyParallel: false,
    workers: 1,
    retries: isCI ? 1 : 0,
    forbidOnly: isCI,
    reporter: isCI
        ? [["list"], ["html", { open: "never" }], ["github"]]
        : [["list"], ["html", { open: "never" }]],

    use: {
        baseURL,
        locale: "de-DE",
        screenshot: "only-on-failure",
        trace: "retain-on-failure"
    },

    projects: [
        { name: "chromium", use: { ...devices["Desktop Chrome"] } }
    ],

    webServer: {
        command: startBackend,
        cwd: resolve("../backend"),
        // 127.0.0.1 statt localhost: das Backend lauscht nur auf IPv4 (server.address)
        url: "http://127.0.0.1:8080/api/status",
        reuseExistingServer: !isCI,
        timeout: 180_000,
        stdout: "ignore",
        stderr: "pipe",
        env: {
            // Eigene Test-Datenbank statt ~/.startklar/startklar
            STARTKLAR_DB_PATH: resolve(".test-db/startklar")
        }
    }
});
