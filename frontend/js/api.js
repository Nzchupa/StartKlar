/*
 * api.js – alle Anfragen an das Backend
 *
 * Nur in dieser Datei wird fetch() aufgerufen. Andere Skripte benutzen die Funktionen
 * aus dem Objekt "Api", z. B.:
 *     const status = await Api.getStatus();
 * Ändert sich eine Adresse im Backend, muss nur diese Datei angepasst werden.
 *
 * Neue Funktion hinzufügen: nach dem Muster von getStatus() unten,
 * und den Endpunkt in backend/README.md nachschlagen.
 */

const Api = {

    /** Alle Backend-Adressen beginnen mit /api */
    baseUrl: "/api",

    /**
     * Fragt den Status des Backends ab.
     * @returns {Promise<{status: string, application: string}>}
     */
    async getStatus() {
        return this.request("/status");
    },

    /**
     * Hilfsfunktion: schickt eine Anfrage und gibt die Antwort als Objekt zurück.
     * Wirft einen Fehler, wenn das Backend nicht antwortet oder einen Fehler meldet.
     *
     * @param {string} path     Pfad ohne /api, z. B. "/status"
     * @param {object} options  optionale fetch-Optionen (method, body, ...)
     */
    async request(path, options = {}) {
        const response = await fetch(this.baseUrl + path, {
            headers: { "Content-Type": "application/json" },
            ...options
        });
// === Pläne (الخطط) ===

  /**
   * Lädt alle Pläne.
   */
  async getPlaene() {
    return this.request("/plaene");
  },

  /**
   * Lädt einen einzelnen Plan anhand der ID.
   */
  async getPlan(id) {
    return this.request(`/plaene/${id}`);
  },

  /**
   * Erstellt einen neuen Plan.
   */
  async createPlan(data) {
    return this.request("/plaene", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  /**
   * Aktualisiert einen bestehenden Plan.
   */
  async updatePlan(id, data) {
    return this.request(`/plaene/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  },

  /**
   * Löscht einen Plan.
   */
  async deletePlan(id) {
    return this.request(`/plaene/${id}`, {
      method: "DELETE",
    });
  },

  // === Kapital (رأس المال) ===

  /**
   * Lädt das Kapital für einen Plan.
   */
  async getKapital(planId) {
    return this.request(`/plaene/${planId}/kapital`);
  },

  /**
   * Speichert oder aktualisiert das Kapital für einen Plan.
   */
  async saveKapital(planId, data) {
    return this.request(`/plaene/${planId}/kapital`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  },

  // === Mitarbeiter (الموظفين) ===

  /**
   * Lädt alle Mitarbeiter für einen Plan.
   */
  async getMitarbeiter(planId) {
    return this.request(`/plaene/${planId}/mitarbeiter`);
  },

  /**
   * Fügt einen neuen Mitarbeiter zu einem Plan hinzu.
   */
  async createMitarbeiter(planId, data) {
    return this.request(`/plaene/${planId}/mitarbeiter`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  /**
   * Aktualisiert die Daten eines Mitarbeiters.
   */
  async updateMitarbeiter(planId, mitarbeiterId, data) {
    return this.request(`/plaene/${planId}/mitarbeiter/${mitarbeiterId}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  },

  /**
   * Löscht einen Mitarbeiter aus einem Plan.
   */
  async deleteMitarbeiter(planId, mitarbeiterId) {
    return this.request(`/plaene/${planId}/mitarbeiter/${mitarbeiterId}`, {
      method: "DELETE",
    });
  },

  // === Kosten (التكاليف) ===

  /**
   * Lädt alle Kosten für einen Plan.
   */
  async getKosten(planId) {
    return this.request(`/plaene/${planId}/kosten`);
  },

  /**
   * Erstellt einen neuen Kosteneintrag für einen Plan.
   */
  async createKosten(planId, data) {
    return this.request(`/plaene/${planId}/kosten`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  /**
   * Aktualisiert einen bestehenden Kosteneintrag.
   */
  async updateKosten(planId, kostenId, data) {
    return this.request(`/plaene/${planId}/kosten/${kostenId}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  },

  /**
   * Löscht einen Kosteneintrag.
   */
  async deleteKosten(planId, kostenId) {
    return this.request(`/plaene/${planId}/kosten/${kostenId}`, {
      method: "DELETE",
    });
  }

        if (!response.ok) {
            throw new Error("Anfrage fehlgeschlagen: " + response.status);
        }
        return response.json();
    }
};
