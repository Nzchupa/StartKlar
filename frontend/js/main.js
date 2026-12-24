
/*
 * main.js – gemeinsamer Code für alle Seiten
 *
 * Wird auf jeder Seite nach api.js geladen.
 * Seitenspezifischer Code gehört in js/pages/.
 */

/**
 * Zeigt den Verbindungsstatus des Backends im Footer.
 */
async function showBackendStatus() {
    const element = document.getElementById("backend-status");

    if (!element) return;

    try {
        await Api.getStatus();

        element.textContent = "Backend verbunden";
        element.classList.add("backend-status--ok");
        element.classList.remove("backend-status--error");

    } catch (error) {
        element.textContent = "Backend nicht erreichbar";
        element.classList.add("backend-status--error");
        element.classList.remove("backend-status--ok");
    }
}

/**
 * Liefert den angemeldeten Benutzer.
 * Bei HTTP 401 wird null zurückgegeben.
 */
async function getLoggedInUser() {
    try {
        return await Api.getCurrentUser();

    } catch (error) {
        if (error.status === 401) {
            return null;
        }

        throw error;
    }
}

/**
 * Steuert die Login- und Registrieren-Links.
 * Gäste sehen die Links, angemeldete Benutzer nicht.
 */
async function updateAuthNavigation() {
    const authNav = document.querySelector(".auth-nav");

    if (!authNav) return;

    try {
        const user = await getLoggedInUser();
        authNav.hidden = Boolean(user);

    } catch (error) {
        console.error("Login-Status konnte nicht geprüft werden:", error);
    }
}

/**
 * Schützt Seiten, die eine Anmeldung benötigen.
 * Der ursprüngliche HTML-Inhalt bleibt erhalten.
 */
async function protectPage() {
    const requiresAuth =
        document.body.dataset.authRequired === "true";

    if (!requiresAuth) return;

    const main = document.querySelector("main");

    if (!main) return;

    try {
        const user = await getLoggedInUser();

        if (user) return;

        Array.from(main.children).forEach(element => {
            element.hidden = true;
        });

        const notice = document.createElement("div");
        notice.className = "login-required-notice";
        notice.setAttribute("role", "alert");

        notice.innerHTML = `
            <h2>Bitte zuerst anmelden</h2>
            <p>
                Du musst angemeldet sein,
                um diese Seite zu nutzen.
            </p>
            <a href="${document.body.dataset.loginUrl || 'auth/login.html'}">
                Jetzt anmelden
            </a>
        `;

        main.appendChild(notice);

    } catch (error) {
        console.error("Login-Prüfung fehlgeschlagen:", error);
            Array.from(main.children).forEach(element => {
        element.hidden = true;
    });

        const notice = document.createElement("div");
        notice.className = "login-required-notice";
        notice.setAttribute("role", "alert");

        notice.textContent =
            "Der Anmeldestatus konnte nicht überprüft werden. Bitte versuche es später erneut.";

        main.prepend(notice);
    }
}

/**
 * Initialisiert die gemeinsamen Funktionen.
 */
async function initializeMain() {
    showBackendStatus();
    await updateAuthNavigation();
    await protectPage();
}

initializeMain();
