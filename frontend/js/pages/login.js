/*
 * login.js – Anmeldung auf der Seite pages/auth/login.html
 *
 * @author Nazar Chuprii
 *
 * Meldet über das Backend an (Api.login → POST /api/auth/login) und leitet danach weiter:
 *   - ?weiter=/pages/... (gesetzt von Seiten, die eine Anmeldung brauchen) → zurück zu dieser Seite
 *   - sonst Rolle ADMIN → Admin-Bereich, Rolle USER → "Mein Unternehmen"
 *
 * Fehlermeldungen des Backends werden im Formular angezeigt (NFA-09).
 * Demo-Zugänge kommen von GET /api/demo/accounts; ein Klick füllt das Formular aus.
 */

document.addEventListener("DOMContentLoaded", () => {
    const ADMIN_PAGE = "/pages/admin.html";
    const form = document.getElementById("login-form");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const errorText = document.getElementById("login-error");
    const notice = document.getElementById("login-notice");

    /** Zeigt eine Fehlermeldung an; ohne Text wird sie ausgeblendet. */
    function showError(message) {
        errorText.textContent = message || "";
        errorText.hidden = !message;
    }

    /** Zielseite nach der Anmeldung. Erlaubt sind nur eigene Seiten unter /pages/. */
    function targetPage(user) {
        const isAdmin = user.role === "ADMIN";
        const wanted = new URLSearchParams(window.location.search).get("weiter");
        if (wanted) {
            const url = new URL(wanted, window.location.origin);
            const allowed = url.origin === window.location.origin
                && url.pathname.startsWith("/pages/")
                && !url.pathname.startsWith("/pages/auth/")
                && (isAdmin || url.pathname !== ADMIN_PAGE);
            if (allowed) {
                return url.pathname + url.search + url.hash;
            }
        }
        // ?modus=api: der Admin-Bereich nutzt das echte Backend statt der Beispieldaten
        return isAdmin ? ADMIN_PAGE + "?modus=api" : "/pages/unternehmen.html";
    }

    /** Übernimmt die E-Mail-Adresse, wenn man gerade ein Konto angelegt hat. */
    function showRegistrationNotice() {
        try {
            const email = sessionStorage.getItem("startklar-registered-email");
            if (email) {
                sessionStorage.removeItem("startklar-registered-email");
                emailInput.value = email;
                notice.textContent = "Konto erstellt. Jetzt mit dem neuen Passwort anmelden.";
                notice.hidden = false;
            }
        } catch (storageError) {
            // sessionStorage gesperrt: dann ohne Hinweis
        }
    }

    /** Erstellt eine Zeile Text für eine Demo-Karte. */
    function line(className, text) {
        const element = document.createElement("span");
        element.className = className;
        element.textContent = text;
        return element;
    }

    /** Lädt die Demo-Zugänge. Ohne Demo-Modus (404) bleibt der Bereich verborgen. */
    async function loadDemoAccounts() {
        let accounts;
        try {
            accounts = await Api.getDemoAccounts();
        } catch (error) {
            return;
        }

        const list = document.getElementById("demo-account-list");
        accounts.forEach(account => {
            const role = account.role === "ADMIN" ? "Admin" : "Benutzer";
            const button = document.createElement("button");
            button.type = "button";
            button.className = "demo-account";
            button.setAttribute("aria-pressed", "false");
            button.append(
                line("demo-account__role", account.locked ? role + " (gesperrt)" : role),
                line("demo-account__name", account.name),
                line("demo-account__email", account.email)
            );
            button.addEventListener("click", () => {
                emailInput.value = account.email;
                passwordInput.value = account.password;
                showError("");
                list.querySelectorAll("button").forEach(other => {
                    other.setAttribute("aria-pressed", String(other === button));
                });
                form.querySelector("button[type='submit']").focus();
            });
            list.append(button);
        });
        document.getElementById("demo-accounts").hidden = accounts.length === 0;
    }

    form.addEventListener("submit", async event => {
        event.preventDefault();
        showError("");

        const email = emailInput.value.trim();
        const password = passwordInput.value;
        if (!email || !password) {
            showError("Bitte E-Mail-Adresse und Passwort eingeben.");
            return;
        }

        const button = form.querySelector("button[type='submit']");
        button.disabled = true;
        try {
            const user = await Api.login(email, password);
            window.location.href = targetPage(user);
        } catch (error) {
            showError(error.message);
        } finally {
            button.disabled = false;
        }
    });

    showRegistrationNotice();
    loadDemoAccounts();
});
