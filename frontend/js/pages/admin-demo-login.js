/*
 * admin-demo-login.js – Demo-Anmeldung als Admin (ein Klick, kein Passwort)
 *
 * @author Nazar Chuprii
 *
 * Wird auf zwei Seiten benutzt:
 *   - pages/admin-demo-login.html  (eigene Demo-Seite)
 *   - pages/auth/login.html        (kleiner Knopf unter dem normalen Login)
 *
 * Markierungen im HTML:
 *   id="demo-login-button"   Knopf, der den Demo-Admin anmeldet
 *   data-demo-only           wird nur im Demo-Modus angezeigt
 *   data-demo-off            wird nur angezeigt, wenn der Demo-Modus aus ist
 *   data-demo-error          hier erscheint eine Fehlermeldung
 *
 * Ist admin-api.js auf das echte Backend umgestellt (ADMIN_API_MODE = "api"),
 * bleibt die Demo-Anmeldung unsichtbar. Wird zusammen mit admin-demo-data.js
 * gelöscht, sobald die echte Anmeldung (Issue #71) fertig ist.
 */

document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("demo-login-button");
    const demoActive = typeof AdminApi !== "undefined" && AdminApi.isDemo();

    // Passende Bereiche ein- bzw. ausblenden
    document.querySelectorAll("[data-demo-only]").forEach(element => { element.hidden = !demoActive; });
    document.querySelectorAll("[data-demo-off]").forEach(element => { element.hidden = demoActive; });

    if (!button || !demoActive) {
        return;
    }

    button.addEventListener("click", () => {
        try {
            AdminDemo.login();
            window.location.href = "/pages/admin.html";
        } catch (error) {
            const errorText = document.querySelector("[data-demo-error]");
            if (errorText) {
                errorText.textContent = "Die Demo-Anmeldung ist fehlgeschlagen: " + error.message;
                errorText.hidden = false;
            }
        }
    });
});
