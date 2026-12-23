/*
 * registrierung.js – neues Konto anlegen auf der Seite pages/auth/registrierung.html
 *
 * Legt das Konto über das Backend an (Api.register → POST /api/auth/register) und leitet
 * danach zum Login weiter. Fehlermeldungen des Backends stehen im Formular (NFA-09).
 */

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("register-form");
    const errorText = document.getElementById("register-error");

    /** Zeigt eine Fehlermeldung an; ohne Text wird sie ausgeblendet. */
    function showError(message) {
        errorText.textContent = message || "";
        errorText.hidden = !message;
    }

    form.addEventListener("submit", async event => {
        event.preventDefault();
        showError("");

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        if (!name || !email || !password) {
            showError("Bitte alle Felder ausfüllen.");
            return;
        }

        const button = form.querySelector("button[type='submit']");
        button.disabled = true;
        try {
            const user = await Api.register(name, email, password);
            try {
                // Der Login füllt damit die E-Mail-Adresse aus
                sessionStorage.setItem("startklar-registered-email", user.email);
            } catch (storageError) {
                // sessionStorage gesperrt: E-Mail muss neu eingegeben werden
            }
            window.location.href = "/pages/auth/login.html";
        } catch (error) {
            showError(error.message);
        } finally {
            button.disabled = false;
        }
    });
});
