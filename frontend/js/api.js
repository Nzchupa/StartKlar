/*
 * api.js – alle Anfragen an das Backend
 *
 * Nur in dieser Datei wird fetch() aufgerufen.
 * Andere Skripte benutzen die Funktionen aus dem Objekt "Api".
 *
 * Alle Pfade und Datenformate stammen aus backend/MVP-API.md.
 *
 * Fehler:
 * error.message – verständliche Fehlermeldung
 * error.status – HTTP-Statuscode
 */

const Api = {

    /** Alle Backend-Adressen beginnen mit /api */
    baseUrl: "/api",

    // ---------------------------------------------------------------
    // Authentifizierung
    // ---------------------------------------------------------------

    /** Registriert einen neuen Benutzer. */
    async register(name, email, password) {
        return this.request("POST", "/auth/register",
            { name, email, password });
    },

    /** Meldet einen Benutzer an. */
    async login(email, password) {
        return this.request("POST", "/auth/login",
            { email, password });
    },

    /** Meldet den aktuellen Benutzer ab. */
    async logout() {
        return this.request("POST", "/auth/logout");
    },

    /** Liefert den aktuell angemeldeten Benutzer. */
    async getCurrentUser() {
        return this.request("GET", "/auth/me");
    },

    /** Aktualisiert Profildaten und Avatar des aktuellen Benutzers. */
    async updateProfile(name, email, avatar) {
        return this.request("PUT", "/auth/profile",
            { name, email, avatar });
    },

    /** Ändert das Passwort des aktuellen Benutzers. */
    async changePassword(currentPassword, newPassword) {
        return this.request("PUT", "/auth/password",
            { currentPassword, newPassword });
    },

    /** Löscht das Konto des aktuellen Benutzers endgültig. */
    async deleteAccount() {
        return this.request("DELETE", "/auth/account");
    },

    /**
     * Liefert die Demo-Zugänge für die Login-Seite.
     * Ist der Demo-Modus im Backend ausgeschaltet, kommt Fehler 404.
     * @returns {Promise<Array<{name: string, email: string, password: string, role: string, locked: boolean}>>}
     */
    async getDemoAccounts() {
        return this.request("GET", "/demo/accounts");
    },

    // ---------------------------------------------------------------
    // Status und Stammdaten
    // ---------------------------------------------------------------

    /**
     * Fragt den Status des Backends ab.
     * @returns {Promise<{status: string, application: string}>}
     */
    async getStatus() {
        return this.request("GET", "/status");
    },

    /**
     * Liefert alle Branchen.
     * @returns {Promise<Array<{value: string, label: string}>>}
     */
    async getIndustries() {
        return this.request("GET", "/industries");
    },

    // ---------------------------------------------------------------
    // Businesspläne
    // ---------------------------------------------------------------

    /** Liefert alle Businesspläne. */
    async getPlans() {
        return this.request("GET", "/plans");
    },

    /**
     * Liefert einen Businessplan.
     * @param {number} planId
     */
    async getPlan(planId) {
        return this.request("GET", `/plans/${this.id(planId)}`);
    },

    /**
     * Legt einen neuen Businessplan an.
     * @param {string} name
     * @param {string} industry
     */
    async createPlan(name, industry) {
        return this.request("POST", "/plans", { name, industry });
    },

    // ---------------------------------------------------------------
    // Kapitel
    // ---------------------------------------------------------------

    /**
     * Liefert alle fünf Kapitel eines Plans.
     * @param {number} planId
     */
    async getChapters(planId) {
        return this.request("GET", `/plans/${this.id(planId)}/chapters`);
    },

    /**
     * Speichert den Text eines Kapitels.
     * @param {number} planId
     * @param {string} type
     * @param {string} content
     * @param {boolean} completed
     */
    async saveChapter(planId, type, content, completed) {
        return this.request("PUT",
            `/plans/${this.id(planId)}/chapters/${this.id(type)}`,
            { content, completed: Boolean(completed) });
    },

    /**
     * Merkt sich das zuletzt geöffnete Kapitel.
     * @param {number} planId
     * @param {string} type
     */
    async saveLastChapter(planId, type) {
        return this.request("PUT",
            `/plans/${this.id(planId)}/last-chapter`, { type });
    },

    // ---------------------------------------------------------------
    // Mitarbeiter (Gehalt in EUR pro Monat)
    // ---------------------------------------------------------------

    /** Liefert alle Mitarbeiter eines Plans. */
    async getEmployees(planId) {
        return this.request("GET",
            `/plans/${this.id(planId)}/employees`);
    },

    /** Fügt einen Mitarbeiter hinzu. */
    async addEmployee(planId, position, salary) {
        return this.request("POST",
            `/plans/${this.id(planId)}/employees`,
            { position, salary });
    },

    /** Ändert einen Mitarbeiter. */
    async updateEmployee(planId, employeeId, position, salary) {
        return this.request("PUT",
            `/plans/${this.id(planId)}/employees/${this.id(employeeId)}`,
            { position, salary });
    },

    /** Löscht einen Mitarbeiter. */
    async deleteEmployee(planId, employeeId) {
        return this.request("DELETE",
            `/plans/${this.id(planId)}/employees/${this.id(employeeId)}`);
    },

    // ---------------------------------------------------------------
    // Sonstige Kosten (EUR pro Monat)
    // ---------------------------------------------------------------

    /** Liefert alle Kostenpositionen. */
    async getCosts(planId) {
        return this.request("GET",
            `/plans/${this.id(planId)}/costs`);
    },

    /** Fügt eine Kostenposition hinzu. */
    async addCost(planId, name, amount) {
        return this.request("POST",
            `/plans/${this.id(planId)}/costs`,
            { name, amount });
    },

    /** Ändert eine Kostenposition. */
    async updateCost(planId, costId, name, amount) {
        return this.request("PUT",
            `/plans/${this.id(planId)}/costs/${this.id(costId)}`,
            { name, amount });
    },

    /** Löscht eine Kostenposition. */
    async deleteCost(planId, costId) {
        return this.request("DELETE",
            `/plans/${this.id(planId)}/costs/${this.id(costId)}`);
    },

    // ---------------------------------------------------------------
    // Umsatz und Finanzen (EUR pro Monat)
    // ---------------------------------------------------------------

    /** Speichert den monatlichen Umsatz. */
    async saveRevenue(planId, revenue) {
        return this.request("PUT",
            `/plans/${this.id(planId)}/revenue`, { revenue });
    },

    /** Liefert die Finanzübersicht. */
    async getFinances(planId) {
        return this.request("GET",
            `/plans/${this.id(planId)}/finances`);
    },

    // ---------------------------------------------------------------
    // Admin-Bereich (@author Nazar Chuprii) – nur für Admins (NFA-20)
    // Formate der Antworten: siehe Typen in admin-api.js und frontend/ADMIN.md
    // ---------------------------------------------------------------

    /**
     * Konten mit optionaler Suche und Filtern.
     * @param {{search?: string, role?: string, status?: string}} [filter]
     */
    async getAdminUsers(filter = {}) {
        return this.request("GET", "/admin/users" + this.query(filter));
    },

    /** Konto sperren ("LOCKED") oder entsperren ("ACTIVE"). */
    async setAdminUserStatus(userId, status) {
        return this.request("PUT",
            `/admin/users/${this.id(userId)}/status`, { status });
    },

    /** Rolle eines Kontos ändern ("USER" oder "ADMIN"). */
    async setAdminUserRole(userId, role) {
        return this.request("PUT",
            `/admin/users/${this.id(userId)}/role`, { role });
    },

    /** Konto endgültig löschen (Antwort ohne Inhalt). */
    async deleteAdminUser(userId) {
        return this.request("DELETE",
            `/admin/users/${this.id(userId)}`);
    },

    /** Zusammengefasste Statistik; range = "7", "30" oder "12m". */
    async getAdminStats(range) {
        return this.request("GET", "/admin/stats" + this.query({ range }));
    },

    /**
     * Audit-Protokoll, neueste Einträge zuerst.
     * @param {{search?: string, area?: string}} [filter]
     */
    async getAdminAudit(filter = {}) {
        return this.request("GET", "/admin/audit" + this.query(filter));
    },

    // ---------------------------------------------------------------
    // Hilfsfunktionen
    // ---------------------------------------------------------------

    /**
     * Macht eine ID oder einen Kapiteltyp sicher für die Adresse.
     * @param {string|number} value
     */
    id(value) {
        return encodeURIComponent(String(value));
    },

    /**
     * Baut einen Query-String; leere Werte werden weggelassen.
     * { search: "lena", role: "" }  ->  "?search=lena"
     * @param {Object<string, string|undefined>} params
     */
    query(params) {
        const parts = Object.entries(params)
            .filter(([, value]) => value !== undefined && value !== null && value !== "")
            .map(([key, value]) => encodeURIComponent(key) + "=" + encodeURIComponent(value));
        return parts.length ? "?" + parts.join("&") : "";
    },

    /**
     * Schickt eine Anfrage und gibt die Antwort als Objekt zurück.
     *
     * @param {string} method
     * @param {string} path
     * @param {object} [body]
     */
    async request(method, path, body) {

        const options = {
            method,
            headers: { "Accept": "application/json" }
        };

        if (body !== undefined) {
            options.headers["Content-Type"] = "application/json";
            options.body = JSON.stringify(body);
        }

        let response;

        try {
            response = await fetch(this.baseUrl + path, options);
        } catch (networkError) {
            const error = new Error(
                "Backend nicht erreichbar. Bitte später erneut versuchen."
            );
            error.status = 0;
            throw error;
        }

        const text = await response.text();
        let data = null;

        if (text) {
            try {
                data = JSON.parse(text);
            } catch (parseError) {
                data = null;
            }
        }

        if (!response.ok) {
            const message = (data && data.message)
                ? data.message
                : "Anfrage fehlgeschlagen (Fehler " + response.status + ").";

            const error = new Error(message);
            error.status = response.status;
            throw error;
        }

        return data;
    }
};