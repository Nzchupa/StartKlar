/*
 * login.js – Anmeldung auf der Seite pages/auth/login.html
 *
 * @author Nazar Chuprii
 *
 * Meldet über das Backend an (Api.login → POST /api/auth/login) und leitet danach weiter:
 *   - Rolle ADMIN → Admin-Bereich (/pages/admin.html, Modus "api")
 *   - Rolle USER  → Startseite (TODO: auf "Mein Unternehmen" ändern, sobald es die Seite gibt)
 * Fehlermeldungen des Backends (z. B. "E-Mail oder Passwort falsch", "Dieses Konto ist gesperrt.")
 * werden unter dem Formular angezeigt (NFA-09).
 *
 * Minimalversion, damit Admins sich anmelden können. Kann im Rahmen von #72 (Login-Frontend)
 * erweitert oder ersetzt werden – wichtig ist nur die Weiterleitung für Admins.
 */

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("login-form");
    const errorText = document.getElementById("login-error");
    if (!form) {
        return;
    }

    /** Zeigt eine Fehlermeldung an; ohne Text wird sie ausgeblendet. */
    function showError(message) {
        errorText.textContent = message || "";
        errorText.hidden = !message;
    }

    form.addEventListener("submit", async event => {
        event.preventDefault();
        showError("");

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        if (!email || !password) {
            showError("Bitte E-Mail-Adresse und Passwort eingeben.");
            return;
        }

        const button = form.querySelector("button[type='submit']");
        button.disabled = true;
        try {
            const user = await Api.login(email, password);
            if (user.role === "ADMIN") {
                // ?modus=api: der Admin-Bereich nutzt dann das echte Backend statt der Demo-Daten
                window.location.href = "/pages/admin.html?modus=api";
            } else {
                window.location.href = "/";
            }
        } catch (error) {
            showError(error.message);
        } finally {
            button.disabled = false;
        }
    });
});
