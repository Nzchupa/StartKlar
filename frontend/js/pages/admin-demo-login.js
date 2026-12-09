/*
 * admin-demo-login.js – vorübergehende Anmeldung für den Admin-Bereich
 *
 * @author Nazar Chuprii
 *
 * Wird auf zwei Seiten benutzt:
 *   - pages/admin-demo-login.html  (Anmeldeseite des Admin-Bereichs)
 *   - pages/auth/login.html        (kleiner Demo-Knopf unter dem normalen Login)
 *
 * Demo-Modus:  Knopf id="demo-login-button" meldet den Demo-Admin an (kein Passwort, kein Backend).
 * Modus "api": Formular id="admin-login-form" meldet über das Backend an (Api.login)
 *              und lässt nur Konten mit der Rolle ADMIN weiter.
 *
 * Markierungen im HTML:
 *   data-demo-only   nur im Demo-Modus sichtbar
 *   data-demo-off    nur im Modus "api" sichtbar
 *   data-demo-error  Platz für Fehlermeldungen
 *
 * Wird gelöscht, sobald pages/auth/login.html ans Backend angebunden ist (#72).
 */

document.addEventListener("DOMContentLoaded", () => {
    const demoActive = typeof AdminApi !== "undefined" && AdminApi.isDemo();
    const errorText = document.querySelector("[data-demo-error]");

    /** Zeigt eine Fehlermeldung an (oder blendet sie mit null aus). */
    function showError(message) {
        if (!errorText) {
            return;
        }
        errorText.textContent = message || "";
        errorText.hidden = !message;
    }

    // Passende Bereiche ein- bzw. ausblenden
    document.querySelectorAll("[data-demo-only]").forEach(element => { element.hidden = !demoActive; });
    document.querySelectorAll("[data-demo-off]").forEach(element => { element.hidden = demoActive; });

    // ---------------- Demo-Modus: Anmeldung per Klick ----------------
    const demoButton = document.getElementById("demo-login-button");
    if (demoButton && demoActive) {
        demoButton.addEventListener("click", () => {
            try {
                AdminDemo.login();
                window.location.href = "/pages/admin.html";
            } catch (error) {
                showError("Die Demo-Anmeldung ist fehlgeschlagen: " + error.message);
            }
        });
    }

    // ---------------- Modus "api": Anmeldung über das Backend ----------------
    const form = document.getElementById("admin-login-form");
    if (form && !demoActive) {
        form.addEventListener("submit", async event => {
            event.preventDefault();
            showError(null);
            const email = document.getElementById("admin-login-email").value.trim();
            const password = document.getElementById("admin-login-password").value;
            if (!email || !password) {
                showError("Bitte E-Mail-Adresse und Passwort eingeben.");
                return;
            }
            const button = form.querySelector("button[type='submit']");
            button.disabled = true;
            try {
                const user = await Api.login(email, password);
                if (user.role !== "ADMIN") {
                    // Kein Admin: gleich wieder abmelden, damit keine halbe Sitzung bleibt
                    await Api.logout().catch(() => {});
                    showError("Dieses Konto hat keine Admin-Rechte.");
                    return;
                }
                window.location.href = "/pages/admin.html";
            } catch (error) {
                showError(error.message);
            } finally {
                button.disabled = false;
            }
        });
    }
});
