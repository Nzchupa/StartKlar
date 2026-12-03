/*
 * api.js – alle Anfragen an das Backend
 *
 * Nur in dieser Datei wird fetch() aufgerufen. Andere Skripte benutzen die Funktionen
 * aus dem Objekt "Api", z. B.:
 *     const plans = await Api.getPlans();
 *     const plan  = await Api.createPlan("Café", "GASTRONOMIE");
 *
 * Alle Pfade und Datenformate stammen aus backend/MVP-API.md.
 * Ändert sich eine Adresse im Backend, muss nur diese Datei angepasst werden.
 *
 * Fehler: Jede Funktion wirft bei einem Fehler ein Error-Objekt.
 *   error.message – verständliche Meldung (vom Backend oder „Backend nicht erreichbar“)
 *   error.status  – HTTP-Statuscode (z. B. 400, 404), 0 wenn das Backend nicht antwortet
 * Deshalb Aufrufe immer in try/catch einpacken und error.message anzeigen.
 *
 * Wichtig: Alle schreibenden Funktionen für einen Plan (Kapitel, Mitarbeiter, Kosten,
 * Umsatz) geben den vollständigen, aktualisierten Plan zurück. Summen immer aus
 * plan.finances übernehmen, nicht selbst rechnen.
 */

const Api = {

    /** Alle Backend-Adressen beginnen mit /api */
    baseUrl: "/api",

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
     * Liefert alle Branchen für das Auswahlfeld beim Anlegen eines Plans.
     * @returns {Promise<Array<{value: string, label: string}>>}
     *          z. B. [{value: "GASTRONOMIE", label: "Gastronomie"}, ...]
     */
    async getIndustries() {
        return this.request("GET", "/industries");
    },

    // ---------------------------------------------------------------
    // Businesspläne
    // ---------------------------------------------------------------

    /**
     * Liefert alle Businesspläne.
     * @returns {Promise<Array<object>>} Liste von Plänen
     */
    async getPlans() {
        return this.request("GET", "/plans");
    },

    /**
     * Liefert einen Businessplan mit Kapiteln, Mitarbeitern, Kosten und Finanzen.
     * @param {number} planId
     * @returns {Promise<object>} Plan
     */
    async getPlan(planId) {
        return this.request("GET", `/plans/${this.id(planId)}`);
    },

    /**
     * Legt einen neuen Businessplan an.
     * @param {string} name      Name des Vorhabens, z. B. "Café"
     * @param {string} industry  Wert aus getIndustries(), z. B. "GASTRONOMIE"
     * @returns {Promise<object>} neu angelegter Plan (mit id)
     */
    async createPlan(name, industry) {
        return this.request("POST", "/plans", { name, industry });
    },

    // ---------------------------------------------------------------
    // Kapitel
    // ---------------------------------------------------------------

    /**
     * Liefert immer alle fünf Kapitel eines Plans mit Hilfetext und Beispiel.
     * Reihenfolge: BUSINESS_IDEA, MARKET_ANALYSIS, MARKETING, TEAM, FINANCE
     * @param {number} planId
     * @returns {Promise<Array<{type: string, title: string, help: string, example: string, content: string, completed: boolean}>>}
     */
    async getChapters(planId) {
        return this.request("GET", `/plans/${this.id(planId)}/chapters`);
    },

    /**
     * Speichert den Text eines Kapitels.
     * @param {number}  planId
     * @param {string}  type       z. B. "BUSINESS_IDEA"
     * @param {string}  content    eingegebener Text
     * @param {boolean} completed  true, wenn das Kapitel fertig ist
     * @returns {Promise<object>} aktualisierter Plan
     */
    async saveChapter(planId, type, content, completed) {
        return this.request("PUT", `/plans/${this.id(planId)}/chapters/${this.id(type)}`,
            { content, completed: Boolean(completed) });
    },

    /**
     * Merkt sich das zuletzt geöffnete Kapitel.
     * Beim Kapitelwechsel zuerst saveChapter(), danach saveLastChapter() aufrufen.
     * Beim Öffnen eines Plans plan.lastChapter auswerten.
     * @param {number} planId
     * @param {string} type  z. B. "TEAM"
     * @returns {Promise<object>} aktualisierter Plan
     */
    async saveLastChapter(planId, type) {
        return this.request("PUT", `/plans/${this.id(planId)}/last-chapter`, { type });
    },

    // ---------------------------------------------------------------
    // Mitarbeiter (Gehalt in EUR pro Monat)
    // ---------------------------------------------------------------

    /**
     * @param {number} planId
     * @returns {Promise<Array<{id: string, position: string, salary: number}>>}
     */
    async getEmployees(planId) {
        return this.request("GET", `/plans/${this.id(planId)}/employees`);
    },

    /**
     * @param {number} planId
     * @param {string} position  z. B. "Verkauf"
     * @param {number} salary    Monatsgehalt in EUR
     * @returns {Promise<object>} aktualisierter Plan
     */
    async addEmployee(planId, position, salary) {
        return this.request("POST", `/plans/${this.id(planId)}/employees`, { position, salary });
    },

    /**
     * @param {number} planId
     * @param {string} employeeId  id aus der Antwort übernehmen, nie selbst raten
     * @param {string} position
     * @param {number} salary
     * @returns {Promise<object>} aktualisierter Plan
     */
    async updateEmployee(planId, employeeId, position, salary) {
        return this.request("PUT", `/plans/${this.id(planId)}/employees/${this.id(employeeId)}`,
            { position, salary });
    },

    /**
     * @param {number} planId
     * @param {string} employeeId
     * @returns {Promise<object>} aktualisierter Plan
     */
    async deleteEmployee(planId, employeeId) {
        return this.request("DELETE", `/plans/${this.id(planId)}/employees/${this.id(employeeId)}`);
    },

    // ---------------------------------------------------------------
    // Sonstige Kosten (EUR pro Monat)
    // ---------------------------------------------------------------

    /**
     * @param {number} planId
     * @returns {Promise<Array<{id: string, name: string, amount: number}>>}
     */
    async getCosts(planId) {
        return this.request("GET", `/plans/${this.id(planId)}/costs`);
    },

    /**
     * @param {number} planId
     * @param {string} name    z. B. "Miete"
     * @param {number} amount  Betrag pro Monat in EUR
     * @returns {Promise<object>} aktualisierter Plan
     */
    async addCost(planId, name, amount) {
        return this.request("POST", `/plans/${this.id(planId)}/costs`, { name, amount });
    },

    /**
     * @param {number} planId
     * @param {string} costId  id aus der Antwort übernehmen, nie selbst raten
     * @param {string} name
     * @param {number} amount
     * @returns {Promise<object>} aktualisierter Plan
     */
    async updateCost(planId, costId, name, amount) {
        return this.request("PUT", `/plans/${this.id(planId)}/costs/${this.id(costId)}`, { name, amount });
    },

    /**
     * @param {number} planId
     * @param {string} costId
     * @returns {Promise<object>} aktualisierter Plan
     */
    async deleteCost(planId, costId) {
        return this.request("DELETE", `/plans/${this.id(planId)}/costs/${this.id(costId)}`);
    },

    // ---------------------------------------------------------------
    // Umsatz und Finanzen (EUR pro Monat)
    // ---------------------------------------------------------------

    /**
     * Speichert den monatlichen Umsatz.
     * @param {number} planId
     * @param {number} revenue  Umsatz pro Monat in EUR
     * @returns {Promise<object>} aktualisierter Plan
     */
    async saveRevenue(planId, revenue) {
        return this.request("PUT", `/plans/${this.id(planId)}/revenue`, { revenue });
    },

    /**
     * Liefert die Finanzübersicht (Gewinn positiv, Verlust negativ).
     * @param {number} planId
     * @returns {Promise<{revenue: number, employeeCosts: number, otherCosts: number, totalCosts: number, profit: number}>}
     */
    async getFinances(planId) {
        return this.request("GET", `/plans/${this.id(planId)}/finances`);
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
     * Schickt eine Anfrage und gibt die Antwort als Objekt zurück.
     * Wirft einen Fehler mit verständlicher Meldung, wenn das Backend nicht antwortet
     * oder einen Fehler meldet (Format {"message": "..."}).
     *
     * @param {string} method  "GET", "POST", "PUT" oder "DELETE"
     * @param {string} path    Pfad ohne /api, z. B. "/plans"
     * @param {object} [body]  Daten, die als JSON gesendet werden
     */
    async request(method, path, body) {
        const options = { method, headers: { "Accept": "application/json" } };
        if (body !== undefined) {
            options.headers["Content-Type"] = "application/json";
            options.body = JSON.stringify(body);
        }

        let response;
        try {
            response = await fetch(this.baseUrl + path, options);
        } catch (networkError) {
            const error = new Error("Backend nicht erreichbar. Bitte später erneut versuchen.");
            error.status = 0;
            throw error;
        }

        // Antwort lesen; leere Antworten (z. B. 204) ergeben null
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
