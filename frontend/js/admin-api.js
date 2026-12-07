/*
 * admin-api.js – Datenzugriff für den Admin-Bereich
 *
 * @author Nazar Chuprii
 *
 * Alle Seiten des Admin-Bereichs holen ihre Daten NUR über das Objekt "AdminApi".
 * So muss beim Anschluss an das Backend nur diese Datei angepasst werden,
 * nicht die Seite selbst (js/pages/admin.js).
 *
 * ---------------------------------------------------------------------------
 * Zwei Modi
 * ---------------------------------------------------------------------------
 *   "demo" – Beispieldaten aus admin-demo-data.js, läuft OHNE Backend.
 *            Änderungen bleiben bis zum Schließen des Browser-Tabs erhalten.
 *            Die Regeln (eigene Rolle nicht änderbar, letzter Admin bleibt …)
 *            sind dort genauso umgesetzt, wie sie später im Backend gelten.
 *   "api"  – echte Anfragen an das Backend über Api.request() aus api.js.
 *
 * Umschalten: nur die Konstante ADMIN_API_MODE unten ändern.
 *
 * ---------------------------------------------------------------------------
 * Warum nicht direkt in api.js?
 * ---------------------------------------------------------------------------
 * Die Endpunkte /api/admin/... gibt es im Backend noch nicht. Der Test
 * ApiJsContractTest prüft, dass jeder Aufruf in api.js einen echten Endpunkt hat,
 * und würde sonst fehlschlagen. Sobald die Endpunkte existieren, werden die
 * Funktionen aus dem Abschnitt "api" nach api.js verschoben (Anleitung: frontend/ADMIN.md).
 *
 * ---------------------------------------------------------------------------
 * Fehler
 * ---------------------------------------------------------------------------
 * Wie in api.js wirft jede Funktion bei einem Fehler ein Error-Objekt mit
 *   error.message – verständliche Meldung auf Deutsch
 *   error.status  – HTTP-Statuscode (z. B. 400, 403, 409), 0 = Backend nicht erreichbar
 *
 * ---------------------------------------------------------------------------
 * Datenformate (Vertrag mit dem Backend)
 * ---------------------------------------------------------------------------
 * Datumswerte sind ISO-Zeichenketten, z. B. "2026-12-04T10:15:00Z".
 * Aufzählungswerte (Rolle, Status …) sind englische Großbuchstaben wie im Backend;
 * die deutschen Texte dafür stehen in js/pages/admin.js (LABELS).
 *
 * @typedef {Object} AdminUser
 * @property {number} id
 * @property {string} name
 * @property {string} email
 * @property {"USER"|"ADMIN"} role
 * @property {"ACTIVE"|"LOCKED"} status
 * @property {string} createdAt
 * @property {string|null} lastLoginAt
 * @property {number} planCount        Anzahl der Pläne (nur die Zahl, keine Inhalte – NFA-21)
 *
 * @typedef {Object} AdminStats
 * @property {"7"|"30"|"12m"} range
 * @property {{labels: string[], values: number[]}} newUsers   Neue Benutzer je Tag bzw. Monat
 * @property {number} newUsersTotal       Summe im Zeitraum
 * @property {number} newUsersPrevious    Summe im Zeitraum davor (für den Trend; 0 = kein Vergleich)
 * @property {number} usersTotal
 * @property {number} adminsTotal
 * @property {number} newPlans
 * @property {number} newPlansPrevious
 * @property {number} ratingAverage       Ø Feedback-Bewertung (0 wenn kein Feedback)
 * @property {number} ratingCount
 * @property {{label: string, value: number}[]} funnel         Wo hören Benutzer auf?
 * @property {{industry: string, label: string, count: number}[]} plansByIndustry
 *
 * @typedef {Object} SupportMessage
 * @property {"USER"|"ADMIN"} author
 * @property {string} text
 * @property {string} createdAt
 *
 * @typedef {Object} SupportTicket
 * @property {number} id
 * @property {string} subject
 * @property {"ACCOUNT"|"TECHNICAL"|"USAGE"|"PRIVACY"} category
 * @property {"HIGH"|"MEDIUM"|"LOW"} priority
 * @property {"OPEN"|"IN_PROGRESS"|"DONE"} status
 * @property {string} createdAt
 * @property {{name: string, email: string}} requester   Nutzer oder Gast aus dem Kontaktformular
 * @property {SupportMessage[]} messages
 *
 * @typedef {Object} FeedbackEntry
 * @property {number} id
 * @property {string} userName
 * @property {number} stars              1 bis 5
 * @property {string} comment
 * @property {"BUTTON"|"PLAN_COMPLETED"|"FINANCE_PAGE"} source
 * @property {"NEW"|"READ"|"DONE"} status
 * @property {string} createdAt
 *
 * @typedef {Object} AdminIndustry
 * @property {string} value              z. B. "GASTRONOMIE" (wie Industry im Backend)
 * @property {string} label              Anzeigename
 * @property {string[]} hints            Gründungshinweise, ein Punkt pro Eintrag (FA-12)
 * @property {number} planCount
 *
 * @typedef {Object} ChapterHelp
 * @property {"BUSINESS_IDEA"|"MARKET_ANALYSIS"|"MARKETING"|"TEAM"|"FINANCE"} type
 * @property {string} title
 * @property {string} help
 * @property {string} example
 *
 * @typedef {Object} AuditEntry
 * @property {number} id
 * @property {string} createdAt
 * @property {string} adminName
 * @property {"USERS"|"ROLES"|"SUPPORT"|"FEEDBACK"|"CONTENT"} area
 * @property {string} action             kurze Beschreibung ohne sensible Daten (NFA-22)
 */

/** Modus des Admin-Bereichs: "demo" (ohne Backend) oder "api" (echtes Backend). */
const ADMIN_API_MODE = "demo";

const AdminApi = {

    mode: ADMIN_API_MODE,

    /** true, wenn mit Beispieldaten gearbeitet wird. */
    isDemo() {
        return this.mode === "demo";
    },

    // ---------------------------------------------------------------
    // Anmeldung
    // ---------------------------------------------------------------

    /**
     * Liefert das angemeldete Konto oder null, wenn niemand angemeldet ist.
     * Backend: GET /api/auth/me (401 = nicht angemeldet)
     * @returns {Promise<AdminUser|null>}
     */
    async getCurrentUser() {
        if (this.isDemo()) {
            return this.demo(() => AdminDemo.currentUser());
        }
        try {
            return await Api.request("GET", "/auth/me");
        } catch (error) {
            if (error.status === 401) {
                return null;
            }
            throw error;
        }
    },

    /**
     * Meldet das aktuelle Konto ab.
     * Backend: POST /api/auth/logout
     */
    async logout() {
        if (this.isDemo()) {
            return this.demo(() => AdminDemo.logout());
        }
        return Api.request("POST", "/auth/logout");
    },

    // ---------------------------------------------------------------
    // Statistiken (FA-28)
    // ---------------------------------------------------------------

    /**
     * Zusammengefasste Zahlen für einen Zeitraum.
     * Backend: GET /api/admin/stats?range=7|30|12m
     * @param {"7"|"30"|"12m"} range
     * @returns {Promise<AdminStats>}
     */
    async getStats(range) {
        if (this.isDemo()) {
            return this.demo(() => AdminDemo.stats(range));
        }
        return Api.request("GET", "/admin/stats" + this.query({ range }));
    },

    // ---------------------------------------------------------------
    // Benutzer (FA-23, FA-24, FA-27)
    // ---------------------------------------------------------------

    /**
     * Konten mit optionaler Suche und Filtern.
     * Backend: GET /api/admin/users?search=&role=&status=
     * @param {{search?: string, role?: string, status?: string}} [filter]
     * @returns {Promise<AdminUser[]>}
     */
    async getUsers(filter = {}) {
        if (this.isDemo()) {
            return this.demo(() => AdminDemo.users(filter));
        }
        return Api.request("GET", "/admin/users" + this.query(filter));
    },

    /**
     * Konto sperren oder entsperren.
     * Backend: PUT /api/admin/users/{id}/status  {"status": "LOCKED"}
     * @param {number} userId
     * @param {"ACTIVE"|"LOCKED"} status
     * @returns {Promise<AdminUser>}
     */
    async setUserStatus(userId, status) {
        if (this.isDemo()) {
            return this.demo(() => AdminDemo.setUserStatus(userId, status));
        }
        return Api.request("PUT", `/admin/users/${Api.id(userId)}/status`, { status });
    },

    /**
     * Rolle eines Kontos ändern.
     * Backend: PUT /api/admin/users/{id}/role  {"role": "ADMIN"}
     * Fehler 400: eigene Rolle · 409: letzter Admin
     * @param {number} userId
     * @param {"USER"|"ADMIN"} role
     * @returns {Promise<AdminUser>}
     */
    async setUserRole(userId, role) {
        if (this.isDemo()) {
            return this.demo(() => AdminDemo.setUserRole(userId, role));
        }
        return Api.request("PUT", `/admin/users/${Api.id(userId)}/role`, { role });
    },

    /**
     * Konto mit allen Plänen endgültig löschen.
     * Backend: DELETE /api/admin/users/{id}  (Antwort 204 ohne Inhalt)
     * @param {number} userId
     */
    async deleteUser(userId) {
        if (this.isDemo()) {
            return this.demo(() => AdminDemo.deleteUser(userId));
        }
        return Api.request("DELETE", `/admin/users/${Api.id(userId)}`);
    },

    // ---------------------------------------------------------------
    // Support (FA-31, FA-32)
    // ---------------------------------------------------------------

    /**
     * Supportanfragen, optional nach Status gefiltert.
     * Backend: GET /api/admin/support?status=OPEN
     * @param {string} [status]
     * @returns {Promise<SupportTicket[]>}
     */
    async getSupportTickets(status) {
        if (this.isDemo()) {
            return this.demo(() => AdminDemo.tickets(status));
        }
        return Api.request("GET", "/admin/support" + this.query({ status }));
    },

    /**
     * Antwort auf eine Anfrage senden. Eine offene Anfrage wechselt dabei auf "IN_PROGRESS".
     * Backend: POST /api/admin/support/{id}/reply  {"text": "..."}
     * @param {number} ticketId
     * @param {string} text
     * @returns {Promise<SupportTicket>}
     */
    async replyToTicket(ticketId, text) {
        if (this.isDemo()) {
            return this.demo(() => AdminDemo.replyToTicket(ticketId, text));
        }
        return Api.request("POST", `/admin/support/${Api.id(ticketId)}/reply`, { text });
    },

    /**
     * Status einer Anfrage ändern.
     * Backend: PUT /api/admin/support/{id}/status  {"status": "DONE"}
     * @param {number} ticketId
     * @param {"OPEN"|"IN_PROGRESS"|"DONE"} status
     * @returns {Promise<SupportTicket>}
     */
    async setTicketStatus(ticketId, status) {
        if (this.isDemo()) {
            return this.demo(() => AdminDemo.setTicketStatus(ticketId, status));
        }
        return Api.request("PUT", `/admin/support/${Api.id(ticketId)}/status`, { status });
    },

    // ---------------------------------------------------------------
    // Feedback (FA-29, FA-30)
    // ---------------------------------------------------------------

    /**
     * Alle Rückmeldungen. Gefiltert wird auf der Seite, damit die
     * Gesamtbewertung immer über alle Einträge berechnet wird.
     * Backend: GET /api/admin/feedback
     * @returns {Promise<FeedbackEntry[]>}
     */
    async getFeedback() {
        if (this.isDemo()) {
            return this.demo(() => AdminDemo.feedback());
        }
        return Api.request("GET", "/admin/feedback");
    },

    /**
     * Status einer Rückmeldung ändern.
     * Backend: PUT /api/admin/feedback/{id}/status  {"status": "READ"}
     * @param {number} feedbackId
     * @param {"NEW"|"READ"|"DONE"} status
     * @returns {Promise<FeedbackEntry>}
     */
    async setFeedbackStatus(feedbackId, status) {
        if (this.isDemo()) {
            return this.demo(() => AdminDemo.setFeedbackStatus(feedbackId, status));
        }
        return Api.request("PUT", `/admin/feedback/${Api.id(feedbackId)}/status`, { status });
    },

    // ---------------------------------------------------------------
    // Inhalte: Branchen und Hilfetexte (FA-12, FA-25)
    // ---------------------------------------------------------------

    /**
     * Branchen mit Gründungshinweisen.
     * Backend: GET /api/admin/industries
     * @returns {Promise<AdminIndustry[]>}
     */
    async getIndustries() {
        if (this.isDemo()) {
            return this.demo(() => AdminDemo.industries());
        }
        return Api.request("GET", "/admin/industries");
    },

    /**
     * Anzeigename und Hinweise einer Branche speichern.
     * Backend: PUT /api/admin/industries/{value}  {"label": "...", "hints": ["..."]}
     * @param {string} value  z. B. "GASTRONOMIE"
     * @param {{label: string, hints: string[]}} data
     * @returns {Promise<AdminIndustry>}
     */
    async updateIndustry(value, data) {
        if (this.isDemo()) {
            return this.demo(() => AdminDemo.updateIndustry(value, data));
        }
        return Api.request("PUT", `/admin/industries/${Api.id(value)}`, data);
    },

    /**
     * Hilfetext und Beispiel der fünf Kapitel.
     * Backend: GET /api/admin/chapters
     * @returns {Promise<ChapterHelp[]>}
     */
    async getChapterHelp() {
        if (this.isDemo()) {
            return this.demo(() => AdminDemo.chapters());
        }
        return Api.request("GET", "/admin/chapters");
    },

    /**
     * Hilfetext und Beispiel eines Kapitels speichern.
     * Backend: PUT /api/admin/chapters/{type}  {"help": "...", "example": "..."}
     * @param {string} type  z. B. "MARKETING"
     * @param {{help: string, example: string}} data
     * @returns {Promise<ChapterHelp>}
     */
    async updateChapterHelp(type, data) {
        if (this.isDemo()) {
            return this.demo(() => AdminDemo.updateChapter(type, data));
        }
        return Api.request("PUT", `/admin/chapters/${Api.id(type)}`, data);
    },

    // ---------------------------------------------------------------
    // Audit-Protokoll (FA-33)
    // ---------------------------------------------------------------

    /**
     * Protokoll aller Admin-Aktionen, neueste zuerst.
     * Backend: GET /api/admin/audit?search=&area=
     * @param {{search?: string, area?: string}} [filter]
     * @returns {Promise<AuditEntry[]>}
     */
    async getAuditLog(filter = {}) {
        if (this.isDemo()) {
            return this.demo(() => AdminDemo.audit(filter));
        }
        return Api.request("GET", "/admin/audit" + this.query(filter));
    },

    // ---------------------------------------------------------------
    // Hilfsfunktionen
    // ---------------------------------------------------------------

    /**
     * Baut aus einem Objekt einen Query-String; leere Werte werden weggelassen.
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
     * Führt eine Demo-Funktion aus und verhält sich dabei wie eine Netzwerkanfrage:
     * kurze Wartezeit, Rückgabe als Kopie (damit die Seite die Demo-Daten nicht
     * versehentlich direkt verändert) und Fehler im gleichen Format wie api.js.
     * @param {Function} action
     */
    async demo(action) {
        await new Promise(resolve => setTimeout(resolve, 150));
        const result = action();
        return result === undefined ? null : JSON.parse(JSON.stringify(result));
    }
};
