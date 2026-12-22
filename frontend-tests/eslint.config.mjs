/*
 * ESLint-Konfiguration für das Frontend (reines HTML/CSS/JS ohne Build).
 *
 * Aufruf in frontend-tests/:  npm run lint:js
 * (läuft aus dem Projekt-Hauptordner – die Pfade unten beziehen sich darauf)
 *
 * Die Skripte werden als normale <script>-Dateien geladen und teilen sich globale Namen
 * (z. B. "Api" aus api.js). Diese Namen sind unten als globals eingetragen.
 * Neue globale Objekte bitte hier ergänzen, sonst meldet ESLint "is not defined".
 */

import js from "@eslint/js";
import globals from "globals";

const files = ["frontend/js/**/*.js"];

export default [
    {
        files,
        ...js.configs.recommended
    },
    {
        files,
        languageOptions: {
            ecmaVersion: 2022,
            sourceType: "script",
            globals: {
                ...globals.browser,
                // aus frontend/js/api.js
                Api: "readonly",
                // aus frontend/js/auth-nav.js
                AuthNav: "readonly",
                // aus frontend/js/admin-api.js und admin-demo-data.js
                AdminApi: "readonly",
                AdminDemo: "readonly",
                ADMIN_API_MODE: "readonly",
                resolveAdminMode: "readonly",
                // aus frontend/js/main.js
                showBackendStatus: "readonly"
            }
        },
        rules: {
            // Variablen und Funktionen, die nie benutzt werden (z. B. vergessene Reste).
            // Ausnahme: die gemeinsamen globalen Objekte oben – die nutzen andere Dateien.
            "no-unused-vars": ["error", {
                args: "none",
                caughtErrors: "none",
                varsIgnorePattern: "^(Api|AuthNav|AdminApi|AdminDemo|ADMIN_API_MODE|resolveAdminMode|showBackendStatus)$"
            }],
            // Die globalen Namen oben werden in ihrer eigenen Datei definiert – das ist gewollt.
            "no-redeclare": ["error", { builtinGlobals: false }],
            // Variable im inneren Block heißt genauso wie außen → leicht verwechselt
            "no-shadow": "warn",
            // Vergleich mit == statt ===
            "eqeqeq": ["error", "smart"],
            "no-var": "error",
            "prefer-const": "warn"
        }
    }
];
