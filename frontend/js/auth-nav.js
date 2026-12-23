/*
 * auth-nav.js – Anmeldestatus für alle Seiten (nach api.js laden)
 *
 * Fragt einmal GET /api/auth/me und passt die Seite an:
 *   - Header: Gäste sehen "Registrieren" und "Login"; Angemeldete sehen "Mein Unternehmen",
 *     als Admin zusätzlich "Admin", den Avatar (Link zum Profil) und "Abmelden".
 *   - <div data-guest-only hidden>  bleibt nur für Gäste auf der Seite
 *   - <div data-user-only hidden>   bleibt nur für Angemeldete auf der Seite
 *   - <body data-login-required>    schickt Gäste zum Login und danach wieder zurück
 *
 * Das ist nur Komfort für die Oberfläche. Der echte Zugriffsschutz gehört ins Backend.
 */

const AuthNav = {

    /** Login-Adresse, die nach der Anmeldung zur aktuellen Seite zurückführt. */
    loginUrl() {
        const here = window.location.pathname + window.location.search;
        const canReturn = here.startsWith("/pages/") && !here.startsWith("/pages/auth/");
        return "/pages/auth/login.html" + (canReturn ? "?weiter=" + encodeURIComponent(here) : "");
    },

    /** Anfangsbuchstaben, z. B. "Anna Schmidt" → "AS". */
    initials(name) {
        const parts = (name || "").trim().split(/\s+/).filter(Boolean);
        if (parts.length === 0) {
            return "?";
        }
        const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
        return (parts[0][0] + last).toUpperCase();
    },

    link(text, href) {
        const element = document.createElement("a");
        element.href = href;
        element.textContent = text;
        if (window.location.pathname === href.split("?")[0]) {
            element.setAttribute("aria-current", "page");
        }
        return element;
    },

    avatar(user) {
        const element = this.link(this.initials(user.name), "/pages/profil.html");
        element.id = "header-avatar";
        element.className = "profile-avatar";
        element.setAttribute("aria-label", "Mein Profil");
        if ((user.avatar || "").startsWith("data:image/")) {
            const image = document.createElement("img");
            image.src = user.avatar;
            image.alt = "";
            element.replaceChildren(image);
        }
        return element;
    },

    logoutButton() {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "auth-nav__logout";
        button.textContent = "Abmelden";
        button.addEventListener("click", async () => {
            button.disabled = true;
            try {
                await Api.logout();
                window.location.href = "/";
            } catch (error) {
                button.disabled = false;
                button.textContent = "Abmelden fehlgeschlagen – erneut versuchen";
            }
        });
        return button;
    },

    /** Baut die rechte Seite des Headers neu auf. user = null bedeutet Gast. */
    renderHeader(user) {
        const container = document.querySelector(".site-header .container");
        if (!container) {
            return;
        }
        container.querySelectorAll(".auth-nav, .profile-avatar").forEach(old => old.remove());

        const nav = document.createElement("nav");
        nav.className = "auth-nav";
        nav.setAttribute("aria-label", "Benutzerkonto");
        if (user) {
            if (!container.querySelector(".main-nav a[href$='unternehmen.html']")) {
                nav.append(this.link("Mein Unternehmen", "/pages/unternehmen.html"));
            }
            if (user.role === "ADMIN") {
                nav.append(this.link("Admin", "/pages/admin.html?modus=api"));
            }
            nav.append(this.avatar(user), this.logoutButton());
        } else {
            nav.append(
                this.link("Registrieren", "/pages/auth/registrierung.html"),
                this.link("Login", this.loginUrl())
            );
        }
        container.append(nav);
    },

    /** Zeigt den passenden Bereich und entfernt den anderen ganz aus der Seite. */
    showContent(isLoggedIn) {
        const [show, remove] = isLoggedIn
            ? ["[data-user-only]", "[data-guest-only]"]
            : ["[data-guest-only]", "[data-user-only]"];
        document.querySelectorAll(remove).forEach(element => element.remove());
        document.querySelectorAll(show).forEach(element => { element.hidden = false; });
        document.querySelectorAll("[data-guest-only] a[href$='auth/login.html']")
            .forEach(link => { link.href = this.loginUrl(); });
    },

    /** Meldung, wenn der Anmeldestatus nicht geprüft werden konnte. */
    showProblem(message) {
        if (!document.querySelector("[data-user-only], [data-login-required]")) {
            return;
        }
        const text = document.createElement("p");
        text.className = "container notice notice--error";
        text.setAttribute("role", "alert");
        text.textContent = message;
        document.querySelector("main").prepend(text);
    },

    async start() {
        let user = null;
        try {
            user = await Api.getCurrentUser();
        } catch (error) {
            // 401 = Gast, 403 = Konto wurde inzwischen gesperrt
            if (error.status !== 401 && error.status !== 403) {
                this.showProblem(error.message);
                return;
            }
        }
        if (!user && document.body.hasAttribute("data-login-required")) {
            window.location.replace(this.loginUrl());
            return;
        }
        this.renderHeader(user);
        this.showContent(Boolean(user));
    }
};

AuthNav.start();
