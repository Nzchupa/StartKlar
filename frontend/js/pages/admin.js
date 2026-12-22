/*
 * admin.js – Logik der Seite pages/admin.html (Admin-Bereich)
 *
 * @author Nazar Chuprii
 *
 * Aufgaben dieser Datei:
 *   1. Prüfen, ob ein Admin angemeldet ist (sonst Weiterleitung) – NFA-20
 *   2. Zwischen den Bereichen umschalten (Adresse #statistiken, #benutzer, …)
 *   3. Daten über AdminApi laden, anzeigen und Aktionen ausführen
 *
 * Wichtig:
 *   - Daten NUR über AdminApi (js/admin-api.js), nie fetch() direkt.
 *   - Alle Texte, die aus Daten stammen, werden mit escapeHtml() eingefügt (Schutz vor HTML-Einschleusung).
 *   - Die Regeln (eigenes Konto, letzter Admin) prüft das Backend bzw. der Demo-Modus.
 *     Die Seite sperrt die Knöpfe zusätzlich nur, damit es übersichtlicher ist.
 */

(() => {

    // ===================================================================
    // Konstanten
    // ===================================================================

    /** Deutsche Texte für die Werte aus dem Backend (Aufzählungen). */
    const LABELS = {
        role: { USER: "Nutzer", ADMIN: "Admin" },
        userStatus: { ACTIVE: "Aktiv", LOCKED: "Gesperrt" },
        ticketStatus: { OPEN: "Offen", IN_PROGRESS: "In Bearbeitung", DONE: "Erledigt" },
        priority: { HIGH: "Hoch", MEDIUM: "Mittel", LOW: "Niedrig" },
        category: { ACCOUNT: "Konto", TECHNICAL: "Technisches Problem", USAGE: "Frage zur Nutzung", PRIVACY: "Datenschutz" },
        feedbackStatus: { NEW: "Neu", READ: "Gelesen", DONE: "Umgesetzt" },
        feedbackSource: { BUTTON: "Feedback-Button", PLAN_COMPLETED: "Nach Plan-Abschluss", FINANCE_PAGE: "Finanzen-Seite" },
        auditArea: { USERS: "Benutzer", ROLES: "Rollen", SUPPORT: "Support", FEEDBACK: "Feedback", CONTENT: "Inhalte" }
    };

    /** Farbe der Statusmarken: Wert -> CSS-Modifier (siehe .admin-pill--… in admin.css). */
    const PILL_COLORS = {
        ACTIVE: "green", LOCKED: "red", USER: "blue", ADMIN: "amber",
        OPEN: "red", IN_PROGRESS: "amber", DONE: "green",
        HIGH: "red", MEDIUM: "amber", LOW: "grey",
        NEW: "blue", READ: "grey"
    };

    /** Alle Bereiche der Seite; der erste ist der Startbereich. */
    const VIEWS = ["statistiken", "benutzer", "support", "feedback", "inhalte", "protokoll"];

    /** Zeit in ms, die nach der letzten Tasteneingabe in einem Suchfeld gewartet wird. */
    const SEARCH_DELAY = 300;

    // ===================================================================
    // Zustand der Seite
    // ===================================================================

    const state = {
        currentUser: null,      // angemeldetes Admin-Konto
        activeView: null,       // sichtbarer Bereich
        statsRange: "30",       // Zeitraum der Statistik
        ticketStatus: "OPEN",   // gewählter Reiter im Support
        selectedTicketId: null, // geöffnete Anfrage
        feedback: [],           // alle Rückmeldungen (gefiltert wird auf der Seite)
        industries: [],         // Branchen mit Hinweisen
        selectedIndustry: null, // gewählte Branche (value)
        chapters: []            // Hilfetexte der Kapitel
    };

    // ===================================================================
    // Kleine Hilfsfunktionen
    // ===================================================================

    const $ = selector => document.querySelector(selector);

    /** Ersetzt Sonderzeichen, damit Texte aus Daten nicht als HTML ausgeführt werden. */
    function escapeHtml(value) {
        return String(value ?? "").replace(/[&<>"']/g, char =>
            ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
    }

    /** "2026-12-04T10:15:00Z" -> "04.12.2026" */
    function formatDate(iso) {
        return iso ? new Date(iso).toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" }) : "–";
    }

    /** "2026-12-04T10:15:00Z" -> "04.12.2026, 11:15" */
    function formatDateTime(iso) {
        return iso ? new Date(iso).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "–";
    }

    /** Zahl im deutschen Format mit einer Nachkommastelle: 3.8 -> "3,8" */
    function formatDecimal(value) {
        return value.toLocaleString("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    }

    /** Anfangsbuchstaben für den Avatar: "Nazar Chuprii" -> "NC" */
    function initials(name) {
        return String(name || "?").split(/\s+/).filter(Boolean).map(part => part[0]).join("").slice(0, 2).toUpperCase();
    }

    /** Farbige Statusmarke, z. B. pill("ACTIVE", LABELS.userStatus) */
    function pill(value, labels) {
        const color = PILL_COLORS[value] || "grey";
        return `<span class="admin-pill admin-pill--${color}">${escapeHtml(labels[value] || value)}</span>`;
    }

    /** Sterne-Anzeige mit Text für Screenreader. */
    function stars(count) {
        const full = Math.round(count);
        return `<span class="admin-stars" aria-label="${full} von 5 Sternen">${"★".repeat(full)}<span class="admin-stars__off">${"★".repeat(5 - full)}</span></span>`;
    }

    /** Führt eine Funktion erst aus, wenn eine Weile keine Eingabe mehr kam (für Suchfelder). */
    function debounce(fn, delay) {
        let timer;
        return (...args) => {
            clearTimeout(timer);
            timer = setTimeout(() => fn(...args), delay);
        };
    }

    /**
     * Setzt die Breite aller Balken innerhalb eines Elements.
     * Die Prozentwerte stehen im HTML als data-width, weil style="…" im HTML nicht erlaubt ist.
     */
    function applyBarWidths(container) {
        container.querySelectorAll("[data-width]").forEach(bar => {
            bar.style.width = Math.max(0, Math.min(100, Number(bar.dataset.width))) + "%";
        });
    }

    /** Zeigt "Wird geladen …" in einem Bereich. */
    function showLoading(container) {
        container.innerHTML = `<p class="admin-empty">Wird geladen …</p>`;
    }

    /** Zeigt eine Fehlermeldung mit Knopf "Erneut versuchen" (NFA-09). */
    function showError(container, error, retry) {
        container.innerHTML = `
            <div class="admin-error" role="alert">
                <p>${escapeHtml(error.message || "Unbekannter Fehler.")}</p>
                <button type="button" class="admin-btn admin-btn--secondary">Erneut versuchen</button>
            </div>`;
        container.querySelector("button").addEventListener("click", retry);
    }

    // ===================================================================
    // Rückmeldung (Toast) und Dialog
    // ===================================================================

    /** Kurze Meldung unten rechts. type = "success" oder "error". */
    function toast(message, type = "success") {
        const element = $("#admin-toast");
        element.textContent = message;
        element.className = "admin-toast admin-toast--" + type + " admin-toast--visible";
        clearTimeout(element.hideTimer);
        element.hideTimer = setTimeout(() => element.classList.remove("admin-toast--visible"), 3000);
    }

    /**
     * Öffnet den gemeinsamen Dialog und wartet auf die Entscheidung.
     * @param {Object} options
     * @param {string} options.title
     * @param {string} options.html          Inhalt (bereits mit escapeHtml abgesichert!)
     * @param {string} options.confirmLabel  Text des Bestätigungsknopfs
     * @param {boolean} [options.danger]     roter Knopf für gefährliche Aktionen
     * @param {Function} [options.isValid]   Knopf ist nur aktiv, wenn die Funktion true liefert
     * @returns {Promise<boolean>} true = bestätigt
     */
    function openDialog({ title, html, confirmLabel, danger = false, isValid }) {
        const dialog = $("#admin-dialog");
        const okButton = $("#dialog-ok");
        const content = $("#dialog-content");

        $("#dialog-title").textContent = title;
        content.innerHTML = html;
        okButton.textContent = confirmLabel;
        okButton.className = "admin-btn " + (danger ? "admin-btn--danger-solid" : "admin-btn--primary");

        const check = () => { okButton.disabled = isValid ? !isValid() : false; };
        content.oninput = check;
        content.onchange = check;
        check();

        return new Promise(resolve => {
            dialog.returnValue = "";
            dialog.onclose = () => resolve(dialog.returnValue === "ok");
            dialog.showModal();
            // Fokus auf das erste Eingabefeld oder den Abbrechen-Knopf
            const firstInput = content.querySelector("input, select, textarea");
            (firstInput || dialog.querySelector("button[value='cancel']")).focus();
        });
    }

    // ===================================================================
    // Start: Anmeldung prüfen (NFA-20)
    // ===================================================================

    async function init() {
        try {
            const user = await AdminApi.getCurrentUser();
            if (!user || user.role !== "ADMIN") {
                if (AdminApi.isDemo()) {
                    window.location.replace("/pages/admin-demo-login.html");
                } else if (user) {
                    // Angemeldet, aber ohne Admin-Rechte
                    window.location.replace("/pages/unternehmen.html");
                } else {
                    window.location.replace("/pages/auth/login.html?weiter="
                        + encodeURIComponent("/pages/admin.html?modus=api"));
                }
                return;
            }
            state.currentUser = user;
        } catch (error) {
            $("#admin-gate").innerHTML = `<p class="admin-error" role="alert">${escapeHtml(error.message)}</p>`;
            return;
        }

        // Konto im Header anzeigen
        $("#account-name").textContent = state.currentUser.name;
        $("#account-avatar").textContent = initials(state.currentUser.name);

        // Demo-Hinweis mit Knopf "Beispieldaten laden / entfernen"
        if (AdminApi.isDemo()) {
            $("#demo-banner").hidden = false;
            $("#demo-data-button").addEventListener("click", toggleSampleData);
            updateDemoBanner();
        }

        $("#logout-button").addEventListener("click", logout);
        $("#admin-gate").hidden = true;
        $("#admin-layout").hidden = false;

        setupStatistics();
        setupUsers();
        setupSupport();
        setupFeedback();
        setupContent();
        setupAudit();

        window.addEventListener("hashchange", showViewFromHash);
        showViewFromHash();
        updateNavCounts();
    }

    async function logout() {
        try {
            await AdminApi.logout();
        } finally {
            window.location.href = "/";
        }
    }

    // ===================================================================
    // Nur im Demo-Modus: Beispieldaten laden oder entfernen
    // (ohne Backend; im echten Betrieb gibt es diesen Knopf nicht)
    // ===================================================================

    /** Passt Text und Knopf der Demo-Leiste an den aktuellen Zustand an. */
    function updateDemoBanner() {
        const loaded = AdminDemo.hasSampleData();
        $("#demo-banner-text").textContent = loaded
            ? "Beispieldaten sind geladen. Änderungen bleiben bis zum Schließen des Tabs erhalten."
            : "Der Admin-Bereich ist noch leer. Lade Beispieldaten, um alle Funktionen auszuprobieren.";
        $("#demo-data-button").textContent = loaded ? "Beispieldaten entfernen" : "Beispieldaten laden";
        $("#demo-data-button").className = "admin-btn " + (loaded ? "admin-btn--secondary" : "admin-btn--primary");
    }

    /** Lädt die Beispieldaten bzw. entfernt sie wieder und zeigt den aktuellen Bereich neu an. */
    function toggleSampleData() {
        if (AdminDemo.hasSampleData()) {
            AdminDemo.removeSampleData();
            toast("Beispieldaten wurden entfernt.");
        } else {
            AdminDemo.loadSampleData();
            toast("Beispieldaten wurden geladen.");
        }
        updateDemoBanner();
        updateNavCounts();
        loadView(state.activeView);
    }

    // ===================================================================
    // Navigation zwischen den Bereichen
    // ===================================================================

    /** Liest den Bereich aus der Adresse (#benutzer) und zeigt ihn an. */
    function showViewFromHash() {
        const requested = window.location.hash.replace("#", "");
        const view = VIEWS.includes(requested) ? requested : VIEWS[0];
        if (view === state.activeView) {
            return;
        }
        state.activeView = view;

        VIEWS.forEach(name => {
            $("#view-" + name).hidden = name !== view;
        });
        document.querySelectorAll(".admin-nav a").forEach(link => {
            if (link.dataset.view === view) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });
        loadView(view);
    }

    /** Lädt die Daten des sichtbaren Bereichs neu. */
    function loadView(view) {
        const loaders = {
            statistiken: loadStatistics,
            benutzer: loadUsers,
            support: loadTickets,
            feedback: loadFeedback,
            inhalte: loadContent,
            protokoll: loadAudit
        };
        loaders[view]();
    }

    /** Zahlen an "Support" und "Feedback" im Menü: offene Anfragen und neues Feedback. */
    async function updateNavCounts() {
        try {
            const [openTickets, feedback] = await Promise.all([
                AdminApi.getSupportTickets("OPEN"),
                AdminApi.getFeedback()
            ]);
            setCount("#count-support", openTickets.length);
            setCount("#count-feedback", feedback.filter(f => f.status === "NEW").length);
        } catch (error) {
            // Zahlen sind nur ein Hinweis – bei Fehlern einfach ausblenden
            setCount("#count-support", 0);
            setCount("#count-feedback", 0);
        }
    }

    function setCount(selector, count) {
        const element = $(selector);
        element.textContent = count;
        element.hidden = count === 0;
        element.setAttribute("aria-label", count + " neu");
    }

    // ===================================================================
    // Statistiken (FA-28)
    // ===================================================================

    function setupStatistics() {
        document.querySelectorAll(".admin-segmented button").forEach(button => {
            button.addEventListener("click", () => {
                state.statsRange = button.dataset.range;
                document.querySelectorAll(".admin-segmented button").forEach(b =>
                    b.setAttribute("aria-pressed", String(b === button)));
                loadStatistics();
            });
        });
    }

    async function loadStatistics() {
        const container = $("#stats-content");
        showLoading(container);
        try {
            const stats = await AdminApi.getStats(state.statsRange);
            renderStatistics(container, stats);
        } catch (error) {
            showError(container, error, loadStatistics);
        }
    }

    /** Trend gegenüber dem Vorzeitraum, z. B. "▲ 12 % zum Vorzeitraum". */
    function trend(current, previous) {
        if (!previous) {
            return `<span class="admin-trend">kein Vergleich</span>`;
        }
        const percent = Math.round((current - previous) / previous * 100);
        const up = percent >= 0;
        return `<span class="admin-trend admin-trend--${up ? "up" : "down"}">${up ? "▲" : "▼"} ${Math.abs(percent)} % zum Vorzeitraum</span>`;
    }

    function renderStatistics(container, stats) {
        const rangeText = { "7": "pro Tag, letzte 7 Tage", "30": "pro Tag, letzte 30 Tage", "12m": "pro Monat, letzte 12 Monate" }[stats.range];
        const firstStep = stats.funnel.length ? stats.funnel[0].value : 0;
        const maxIndustry = Math.max(1, ...stats.plansByIndustry.map(i => i.count));

        container.innerHTML = `
            <div class="admin-kpis">
                <div class="admin-kpi"><span>Neue Benutzer</span><strong>${stats.newUsersTotal}</strong>${trend(stats.newUsersTotal, stats.newUsersPrevious)}</div>
                <div class="admin-kpi"><span>Benutzer gesamt</span><strong>${stats.usersTotal}</strong><span class="admin-trend">davon ${stats.adminsTotal} Admins</span></div>
                <div class="admin-kpi"><span>Neue Businesspläne</span><strong>${stats.newPlans}</strong>${trend(stats.newPlans, stats.newPlansPrevious)}</div>
                <div class="admin-kpi"><span>Ø Bewertung</span><strong>${stats.ratingCount ? formatDecimal(stats.ratingAverage) + " ★" : "–"}</strong><span class="admin-trend">${stats.ratingCount} Bewertungen</span></div>
            </div>

            <div class="admin-card">
                <h2>Neue Benutzer <span class="admin-muted admin-small">(${rangeText})</span></h2>
                <div class="admin-chart" id="stats-chart"></div>
            </div>

            <div class="admin-split">
                <div class="admin-card">
                    <h2>Wo hören Benutzer auf?</h2>
                    <div class="admin-bars">
                        ${stats.funnel.map((step, index) => {
                            const previous = index ? stats.funnel[index - 1].value : 0;
                            const drop = previous ? Math.round((1 - step.value / previous) * 100) : 0;
                            return `
                            <div class="admin-bar-row">
                                <span>${escapeHtml(step.label)}${index && previous ? `<small class="admin-drop">− ${drop} % brechen hier ab</small>` : ""}</span>
                                <span class="admin-bar"><span class="admin-bar__fill" data-width="${firstStep ? step.value / firstStep * 100 : 0}"></span></span>
                                <strong>${step.value}</strong>
                            </div>`;
                        }).join("")}
                    </div>
                </div>
                <div class="admin-card">
                    <h2>Pläne nach Branche</h2>
                    <div class="admin-bars">
                        ${stats.plansByIndustry.map(item => `
                            <div class="admin-bar-row">
                                <span>${escapeHtml(item.label)}</span>
                                <span class="admin-bar admin-bar--thin"><span class="admin-bar__fill" data-width="${item.count / maxIndustry * 100}"></span></span>
                                <strong>${item.count}</strong>
                            </div>`).join("")}
                    </div>
                </div>
            </div>`;

        applyBarWidths(container);
        renderBarChart($("#stats-chart"), stats.newUsers.labels, stats.newUsers.values);
    }

    /**
     * Zeichnet ein einfaches Balkendiagramm als SVG (ohne externe Bibliothek).
     * Farben kommen aus admin.css (.admin-chart__bar), nicht aus festen Werten.
     */
    function renderBarChart(container, labels, values) {
        const SVG = "http://www.w3.org/2000/svg";
        const width = 800, height = 230, left = 34, bottom = 26, top = 10;
        const max = Math.max(1, ...values);
        const step = Math.max(1, Math.ceil(max / 4));
        const topValue = Math.ceil(max / step) * step;
        const barSpace = (width - left) / values.length;
        const y = value => height - bottom - value / topValue * (height - bottom - top);

        const svg = document.createElementNS(SVG, "svg");
        svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
        svg.setAttribute("role", "img");
        svg.setAttribute("aria-label", "Neue Benutzer: " + labels.map((l, i) => `${l} ${values[i]}`).join(", "));

        const add = (name, attributes, text) => {
            const element = document.createElementNS(SVG, name);
            Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
            if (text !== undefined) {
                element.textContent = text;
            }
            svg.appendChild(element);
            return element;
        };

        // Hilfslinien mit Beschriftung
        for (let value = 0; value <= topValue; value += step) {
            add("line", { x1: left, x2: width, y1: y(value), y2: y(value), class: "admin-chart__grid" });
            add("text", { x: left - 6, y: y(value) + 4, "text-anchor": "end", class: "admin-chart__label" }, value);
        }
        // Balken; bei vielen Balken nur jede fünfte Beschriftung
        values.forEach((value, index) => {
            const x = left + index * barSpace + barSpace * 0.18;
            const barWidth = barSpace * 0.64;
            const bar = add("rect", { x, y: y(value), width: barWidth, height: Math.max(0, height - bottom - y(value)), rx: 3, class: "admin-chart__bar" });
            const title = document.createElementNS(SVG, "title");
            title.textContent = `${labels[index]}: ${value} neue Benutzer`;
            bar.appendChild(title);
            if (values.length <= 12 || index % 5 === 0) {
                add("text", { x: x + barWidth / 2, y: height - 8, "text-anchor": "middle", class: "admin-chart__label" }, labels[index]);
            }
        });

        container.replaceChildren(svg);
    }

    // ===================================================================
    // Benutzer (FA-23, FA-24, FA-27)
    // ===================================================================

    function setupUsers() {
        $("#users-search").addEventListener("input", debounce(loadUsers, SEARCH_DELAY));
        $("#users-role").addEventListener("change", loadUsers);
        $("#users-status").addEventListener("change", loadUsers);

        // Ein Klick-Handler für alle Knöpfe der Tabelle (Event-Delegation)
        $("#users-content").addEventListener("click", event => {
            const button = event.target.closest("button[data-action]");
            if (button && !button.disabled) {
                handleUserAction(button.dataset.action, Number(button.dataset.id));
            }
        });
    }

    /** Zuletzt geladene Benutzerliste, damit Aktionen die Daten des Kontos kennen. */
    let loadedUsers = [];

    async function loadUsers() {
        const container = $("#users-content");
        showLoading(container);
        try {
            loadedUsers = await AdminApi.getUsers({
                search: $("#users-search").value.trim(),
                role: $("#users-role").value,
                status: $("#users-status").value
            });
            renderUsers(container, loadedUsers);
        } catch (error) {
            showError(container, error, loadUsers);
        }
    }

    function renderUsers(container, users) {
        if (!users.length) {
            container.innerHTML = `<p class="admin-empty">Keine Benutzer gefunden.</p>`;
            return;
        }
        const rows = users.map(user => {
            const self = user.id === state.currentUser.id;
            const disabled = self ? "disabled" : "";
            const lockButton = user.status === "ACTIVE"
                ? `<button type="button" class="admin-btn admin-btn--secondary" data-action="lock" data-id="${user.id}" ${disabled}>Sperren</button>`
                : `<button type="button" class="admin-btn admin-btn--secondary" data-action="unlock" data-id="${user.id}">Entsperren</button>`;
            return `
                <tr>
                    <td>
                        <div class="admin-user">
                            <span class="admin-avatar admin-avatar--small ${user.role === "ADMIN" ? "admin-avatar--admin" : ""}" aria-hidden="true">${escapeHtml(initials(user.name))}</span>
                            <div><strong>${escapeHtml(user.name)}${self ? " (Sie)" : ""}</strong><small>${escapeHtml(user.email)}</small><small>registriert am ${formatDate(user.createdAt)}</small></div>
                        </div>
                    </td>
                    <td>${pill(user.role, LABELS.role)}</td>
                    <td>${pill(user.status, LABELS.userStatus)}</td>
                    <td class="admin-hide-medium">${formatDate(user.lastLoginAt)}</td>
                    <td>${user.planCount}</td>
                    <td>
                        <div class="admin-actions">
                            <button type="button" class="admin-btn admin-btn--secondary" data-action="role" data-id="${user.id}" ${disabled}
                                aria-label="Rolle von ${escapeHtml(user.name)} ändern"
                                title="${self ? "Die eigene Rolle kann nicht geändert werden" : "Rolle ändern"}">Rolle</button>
                            ${lockButton}
                            <button type="button" class="admin-btn admin-btn--danger" data-action="delete" data-id="${user.id}" ${disabled}>Löschen</button>
                        </div>
                    </td>
                </tr>`;
        }).join("");

        container.innerHTML = `
            <div class="admin-table-wrap">
                <table class="admin-table">
                    <thead><tr>
                        <th scope="col">Benutzer</th><th scope="col">Rolle</th><th scope="col">Status</th>
                        <th scope="col" class="admin-hide-medium">Zuletzt aktiv</th>
                        <th scope="col">Pläne</th><th scope="col"><span class="admin-visually-hidden">Aktionen</span></th>
                    </tr></thead>
                    <tbody>${rows}</tbody>
                </table>
            </div>`;
    }

    async function handleUserAction(action, userId) {
        const user = loadedUsers.find(u => u.id === userId);
        if (!user) {
            return;
        }
        const who = `<p>${escapeHtml(user.name)} (${escapeHtml(user.email)})</p>`;

        try {
            if (action === "role") {
                // Rolle wählen (FA-27)
                const confirmed = await openDialog({
                    title: "Rolle ändern",
                    confirmLabel: "Rolle speichern",
                    html: `${who}
                        <fieldset class="admin-role-choice">
                            <legend class="admin-visually-hidden">Neue Rolle</legend>
                            <label><input type="radio" name="dialog-role" value="USER" ${user.role === "USER" ? "checked" : ""}>
                                <span><strong>Nutzer</strong><small>Erstellt eigene Businesspläne. Kein Zugriff auf den Admin-Bereich.</small></span></label>
                            <label><input type="radio" name="dialog-role" value="ADMIN" ${user.role === "ADMIN" ? "checked" : ""}>
                                <span><strong>Admin</strong><small>Verwaltet Benutzer, Support, Feedback und Inhalte. Sieht keine Inhalte von Plänen.</small></span></label>
                        </fieldset>
                        <p class="admin-info-box">Die Änderung gilt ab der nächsten Anmeldung und wird im Audit-Protokoll gespeichert.</p>`,
                    isValid: () => {
                        const selected = document.querySelector("input[name='dialog-role']:checked");
                        return Boolean(selected) && selected.value !== user.role;
                    }
                });
                if (confirmed) {
                    const newRole = document.querySelector("input[name='dialog-role']:checked").value;
                    await AdminApi.setUserRole(user.id, newRole);
                    toast(`${user.name} ist jetzt ${LABELS.role[newRole]}.`);
                }
            }

            if (action === "lock") {
                const confirmed = await openDialog({
                    title: "Konto sperren?",
                    confirmLabel: "Sperren",
                    danger: true,
                    html: `${who}<p>Das Konto kann sich danach nicht mehr anmelden. Die Daten bleiben erhalten.</p>`
                });
                if (confirmed) {
                    await AdminApi.setUserStatus(user.id, "LOCKED");
                    toast(`${user.name} wurde gesperrt.`);
                }
            }

            if (action === "unlock") {
                await AdminApi.setUserStatus(user.id, "ACTIVE");
                toast(`${user.name} wurde entsperrt.`);
            }

            if (action === "delete") {
                // Löschen nur nach Eingabe der E-Mail-Adresse (FA-24, NFA-23)
                const plans = user.planCount === 1 ? "sein Businessplan" : `alle ${user.planCount} Businesspläne`;
                const confirmed = await openDialog({
                    title: "Konto endgültig löschen?",
                    confirmLabel: "Endgültig löschen",
                    danger: true,
                    html: `${who}
                        <p class="admin-warning-box">Das Konto und ${user.planCount ? plans : "alle Daten"} werden dauerhaft gelöscht. Das kann nicht rückgängig gemacht werden.</p>
                        <label for="dialog-confirm-email">Zur Bestätigung die E-Mail-Adresse eingeben:</label>
                        <input type="text" id="dialog-confirm-email" autocomplete="off">`,
                    isValid: () => $("#dialog-confirm-email").value.trim().toLowerCase() === user.email.toLowerCase()
                });
                if (confirmed) {
                    await AdminApi.deleteUser(user.id);
                    toast(`${user.name} wurde gelöscht.`);
                }
            }
        } catch (error) {
            toast(error.message, "error");
        }
        loadUsers();
    }

    // ===================================================================
    // Support (FA-31, FA-32)
    // ===================================================================

    function setupSupport() {
        // Reiter Offen / In Bearbeitung / Erledigt
        document.querySelectorAll("#support-tabs button").forEach(tab => {
            tab.addEventListener("click", () => {
                state.ticketStatus = tab.dataset.status;
                state.selectedTicketId = null;
                document.querySelectorAll("#support-tabs button").forEach(t =>
                    t.setAttribute("aria-selected", String(t === tab)));
                loadTickets();
            });
        });

        // Auswahl einer Anfrage in der Liste
        $("#support-list").addEventListener("click", event => {
            const item = event.target.closest("button[data-ticket]");
            if (item) {
                state.selectedTicketId = Number(item.dataset.ticket);
                loadTickets();
            }
        });

        // Knöpfe in der Detailansicht
        $("#support-detail").addEventListener("click", event => {
            const button = event.target.closest("button[data-action]");
            if (button) {
                handleTicketAction(button.dataset.action);
            }
        });
    }

    async function loadTickets() {
        const list = $("#support-list");
        const detail = $("#support-detail");
        showLoading(list);
        try {
            // Alle Anfragen laden, damit die Zahlen an den Reitern stimmen
            const all = await AdminApi.getSupportTickets();
            Object.keys(LABELS.ticketStatus).forEach(status => {
                $("#tab-count-" + status).textContent = all.filter(t => t.status === status).length;
            });
            const tickets = all.filter(t => t.status === state.ticketStatus);
            if (!tickets.some(t => t.id === state.selectedTicketId)) {
                state.selectedTicketId = tickets.length ? tickets[0].id : null;
            }
            renderTicketList(list, tickets);
            renderTicketDetail(detail, all.find(t => t.id === state.selectedTicketId));
            setCount("#count-support", all.filter(t => t.status === "OPEN").length);
        } catch (error) {
            showError(list, error, loadTickets);
            detail.innerHTML = "";
        }
    }

    function renderTicketList(container, tickets) {
        if (!tickets.length) {
            container.innerHTML = `<p class="admin-empty">Keine Anfragen mit Status „${LABELS.ticketStatus[state.ticketStatus]}“.</p>`;
            return;
        }
        container.innerHTML = tickets.map(ticket => `
            <button type="button" class="admin-ticket" data-ticket="${ticket.id}" aria-pressed="${ticket.id === state.selectedTicketId}">
                <span class="admin-ticket__row"><strong>#${ticket.id} ${escapeHtml(ticket.subject)}</strong>${pill(ticket.priority, LABELS.priority)}</span>
                <span class="admin-ticket__row"><small>${escapeHtml(ticket.requester.name)} · ${escapeHtml(LABELS.category[ticket.category] || ticket.category)}</small><small>${formatDateTime(ticket.createdAt)}</small></span>
            </button>`).join("");
    }

    function renderTicketDetail(container, ticket) {
        if (!ticket) {
            container.innerHTML = `<p class="admin-empty">Keine Anfrage ausgewählt.</p>`;
            return;
        }
        const messages = ticket.messages.map(message => `
            <div class="admin-message ${message.author === "ADMIN" ? "admin-message--admin" : ""}">
                <div class="admin-message__head"><span>${message.author === "ADMIN" ? "Support-Team" : escapeHtml(ticket.requester.name)}</span><span>${formatDateTime(message.createdAt)}</span></div>
                <p>${escapeHtml(message.text)}</p>
            </div>`).join("");

        const statusOptions = Object.entries(LABELS.ticketStatus)
            .map(([value, label]) => `<option value="${value}" ${value === ticket.status ? "selected" : ""}>${label}</option>`).join("");

        const controls = ticket.status === "DONE"
            ? `<div class="admin-actions admin-actions--start"><button type="button" class="admin-btn admin-btn--secondary" data-action="reopen">Wieder öffnen</button></div>`
            : `<label for="ticket-reply">Antwort an ${escapeHtml(ticket.requester.name)}</label>
               <textarea id="ticket-reply" rows="4" maxlength="2000" placeholder="Antwort schreiben …"></textarea>
               <div class="admin-actions admin-actions--between">
                   <span class="admin-inline">
                       <label class="admin-visually-hidden" for="ticket-status">Status</label>
                       <select id="ticket-status">${statusOptions}</select>
                       <button type="button" class="admin-btn admin-btn--secondary" data-action="status">Status speichern</button>
                   </span>
                   <button type="button" class="admin-btn admin-btn--primary" data-action="reply">Antwort senden</button>
               </div>`;

        container.innerHTML = `
            <div class="admin-card__head"><h2>#${ticket.id} ${escapeHtml(ticket.subject)}</h2>${pill(ticket.status, LABELS.ticketStatus)}</div>
            <p class="admin-muted admin-small">${escapeHtml(ticket.requester.name)} &lt;${escapeHtml(ticket.requester.email)}&gt; · ${escapeHtml(LABELS.category[ticket.category] || ticket.category)} · Priorität: ${escapeHtml(LABELS.priority[ticket.priority] || ticket.priority)}</p>
            <div class="admin-thread">${messages}</div>
            ${controls}`;
    }

    async function handleTicketAction(action) {
        const id = state.selectedTicketId;
        try {
            if (action === "reply") {
                const text = $("#ticket-reply").value.trim();
                if (!text) {
                    toast("Bitte eine Antwort eingeben.", "error");
                    $("#ticket-reply").focus();
                    return;
                }
                await AdminApi.replyToTicket(id, text);
                toast("Antwort gesendet.");
            }
            if (action === "status") {
                await AdminApi.setTicketStatus(id, $("#ticket-status").value);
                toast("Status gespeichert.");
            }
            if (action === "reopen") {
                await AdminApi.setTicketStatus(id, "OPEN");
                toast("Anfrage wieder geöffnet.");
            }
        } catch (error) {
            toast(error.message, "error");
        }
        loadTickets();
    }

    // ===================================================================
    // Feedback (FA-29, FA-30)
    // ===================================================================

    function setupFeedback() {
        $("#feedback-status").addEventListener("change", renderFeedbackList);
        $("#feedback-stars").addEventListener("change", renderFeedbackList);

        // Status direkt in der Liste ändern
        $("#feedback-list").addEventListener("change", async event => {
            const select = event.target.closest("select[data-feedback]");
            if (!select) {
                return;
            }
            try {
                await AdminApi.setFeedbackStatus(Number(select.dataset.feedback), select.value);
                toast("Status gespeichert.");
            } catch (error) {
                toast(error.message, "error");
            }
            loadFeedback();
        });
    }

    async function loadFeedback() {
        const summary = $("#feedback-summary");
        const list = $("#feedback-list");
        showLoading(list);
        try {
            state.feedback = await AdminApi.getFeedback();
            renderFeedbackSummary(summary, state.feedback);
            renderFeedbackList();
            setCount("#count-feedback", state.feedback.filter(f => f.status === "NEW").length);
        } catch (error) {
            summary.innerHTML = "";
            showError(list, error, loadFeedback);
        }
    }

    /** Gesamtbewertung, Verteilung der Sterne und Herkunft – immer über alle Einträge. */
    function renderFeedbackSummary(container, entries) {
        if (!entries.length) {
            container.innerHTML = `<h2>Gesamtbewertung</h2><p class="admin-empty">Noch kein Feedback.</p>`;
            return;
        }
        const average = entries.reduce((sum, f) => sum + f.stars, 0) / entries.length;
        const distribution = [5, 4, 3, 2, 1].map(n => {
            const count = entries.filter(f => f.stars === n).length;
            return `<div class="admin-dist-row"><span>${n} ★</span><span class="admin-bar admin-bar--dist"><span class="admin-bar__fill admin-bar__fill--rating" data-width="${count / entries.length * 100}"></span></span><span>${count}</span></div>`;
        }).join("");
        const sources = Object.keys(LABELS.feedbackSource).map(source => {
            const count = entries.filter(f => f.source === source).length;
            return `<div class="admin-dist-row admin-dist-row--wide"><span>${LABELS.feedbackSource[source]}</span><span class="admin-bar admin-bar--dist"><span class="admin-bar__fill" data-width="${count / entries.length * 100}"></span></span><span>${count}</span></div>`;
        }).join("");

        container.innerHTML = `
            <h2>Gesamtbewertung</h2>
            <div class="admin-rating"><strong>${formatDecimal(average)}</strong><div>${stars(average)}<p class="admin-muted admin-small">${entries.length} Bewertungen</p></div></div>
            <div class="admin-dist">${distribution}</div>
            <h2 class="admin-spaced">Woher kommt das Feedback?</h2>
            <div class="admin-dist">${sources}</div>`;
        applyBarWidths(container);
    }

    /** Liste mit den gewählten Filtern (ohne neues Laden). */
    function renderFeedbackList() {
        const container = $("#feedback-list");
        const status = $("#feedback-status").value;
        const starFilter = $("#feedback-stars").value;
        const entries = state.feedback.filter(f =>
            (!status || f.status === status) && (!starFilter || f.stars === Number(starFilter)));

        if (!entries.length) {
            container.innerHTML = state.feedback.length
                ? `<p class="admin-empty">Kein Feedback mit diesem Filter.</p>`
                : `<p class="admin-empty">Noch kein Feedback vorhanden.</p>`;
            return;
        }
        container.innerHTML = entries.map(entry => {
            const options = Object.entries(LABELS.feedbackStatus)
                .map(([value, label]) => `<option value="${value}" ${value === entry.status ? "selected" : ""}>${label}</option>`).join("");
            return `
                <article class="admin-feedback">
                    <div class="admin-feedback__row">
                        ${stars(entry.stars)}
                        <span>
                            <label class="admin-visually-hidden" for="feedback-status-${entry.id}">Status</label>
                            <select id="feedback-status-${entry.id}" data-feedback="${entry.id}">${options}</select>
                        </span>
                    </div>
                    <p>${escapeHtml(entry.comment)}</p>
                    <div class="admin-feedback__row admin-muted admin-small">
                        <span>${escapeHtml(entry.userName)} · ${escapeHtml(LABELS.feedbackSource[entry.source] || entry.source)}</span>
                        <span>${formatDate(entry.createdAt)} ${pill(entry.status, LABELS.feedbackStatus)}</span>
                    </div>
                </article>`;
        }).join("");
    }

    // ===================================================================
    // Branchen & Hilfetexte (FA-12, FA-25)
    // ===================================================================

    function setupContent() {
        // Branche auswählen
        $("#industry-list").addEventListener("click", event => {
            const button = event.target.closest("button[data-industry]");
            if (button) {
                state.selectedIndustry = button.dataset.industry;
                renderIndustries();
            }
        });

        // Branche speichern
        $("#industry-form").addEventListener("submit", async event => {
            event.preventDefault();
            const label = $("#industry-label").value.trim();
            if (!label) {
                toast("Bitte einen Anzeigenamen eingeben.", "error");
                $("#industry-label").focus();
                return;
            }
            const hints = $("#industry-hints").value.split("\n").map(line => line.trim()).filter(Boolean);
            try {
                await AdminApi.updateIndustry(state.selectedIndustry, { label, hints });
                toast("Branche gespeichert.");
                await loadContent();
            } catch (error) {
                toast(error.message, "error");
            }
        });
        // "Verwerfen": gespeicherte Werte wieder einsetzen
        $("#industry-form").addEventListener("reset", event => {
            event.preventDefault();
            renderIndustries();
        });

        // Kapitel wechseln
        $("#chapter-type").addEventListener("change", fillChapterForm);

        // Hilfetext speichern
        $("#chapter-form").addEventListener("submit", async event => {
            event.preventDefault();
            const help = $("#chapter-help").value.trim();
            if (!help) {
                toast("Bitte einen Hilfetext eingeben.", "error");
                $("#chapter-help").focus();
                return;
            }
            try {
                await AdminApi.updateChapterHelp($("#chapter-type").value, { help, example: $("#chapter-example").value.trim() });
                toast("Hilfetext gespeichert.");
                await loadContent();
            } catch (error) {
                toast(error.message, "error");
            }
        });
        $("#chapter-form").addEventListener("reset", event => {
            event.preventDefault();
            fillChapterForm();
        });
    }

    async function loadContent() {
        const list = $("#industry-list");
        showLoading(list);
        try {
            const selectedChapter = $("#chapter-type").value;
            [state.industries, state.chapters] = await Promise.all([AdminApi.getIndustries(), AdminApi.getChapterHelp()]);
            if (!state.industries.some(i => i.value === state.selectedIndustry)) {
                state.selectedIndustry = state.industries.length ? state.industries[0].value : null;
            }
            renderIndustries();

            $("#chapter-type").innerHTML = state.chapters
                .map(c => `<option value="${escapeHtml(c.type)}">${escapeHtml(c.title)}</option>`).join("");
            if (selectedChapter) {
                $("#chapter-type").value = selectedChapter;
            }
            fillChapterForm();
        } catch (error) {
            showError(list, error, loadContent);
        }
    }

    function renderIndustries() {
        $("#industry-list").innerHTML = state.industries.map(industry => `
            <button type="button" data-industry="${escapeHtml(industry.value)}" aria-pressed="${industry.value === state.selectedIndustry}">
                ${escapeHtml(industry.label)} <small>${industry.planCount} ${industry.planCount === 1 ? "Plan" : "Pläne"}</small>
            </button>`).join("");

        const selected = state.industries.find(i => i.value === state.selectedIndustry);
        $("#industry-form").hidden = !selected;
        if (selected) {
            $("#industry-label").value = selected.label;
            $("#industry-hints").value = selected.hints.join("\n");
        }
    }

    function fillChapterForm() {
        const chapter = state.chapters.find(c => c.type === $("#chapter-type").value);
        $("#chapter-help").value = chapter ? chapter.help : "";
        $("#chapter-example").value = chapter ? chapter.example : "";
    }

    // ===================================================================
    // Audit-Protokoll (FA-33)
    // ===================================================================

    function setupAudit() {
        $("#audit-search").addEventListener("input", debounce(loadAudit, SEARCH_DELAY));
        $("#audit-area").addEventListener("change", loadAudit);
    }

    async function loadAudit() {
        const container = $("#audit-content");
        showLoading(container);
        try {
            const entries = await AdminApi.getAuditLog({
                search: $("#audit-search").value.trim(),
                area: $("#audit-area").value
            });
            if (!entries.length) {
                container.innerHTML = `<p class="admin-empty">Keine Einträge gefunden.</p>`;
                return;
            }
            container.innerHTML = `
                <div class="admin-table-wrap">
                    <table class="admin-table">
                        <thead><tr><th scope="col">Zeitpunkt</th><th scope="col">Admin</th><th scope="col">Bereich</th><th scope="col">Aktion</th></tr></thead>
                        <tbody>${entries.map(entry => `
                            <tr>
                                <td class="admin-nowrap">${formatDateTime(entry.createdAt)}</td>
                                <td>${escapeHtml(entry.adminName)}</td>
                                <td>${pill(entry.area, LABELS.auditArea)}</td>
                                <td>${escapeHtml(entry.action)}</td>
                            </tr>`).join("")}
                        </tbody>
                    </table>
                </div>`;
        } catch (error) {
            showError(container, error, loadAudit);
        }
    }

    // ===================================================================
    // Los geht's
    // ===================================================================

    document.addEventListener("DOMContentLoaded", init);
})();
