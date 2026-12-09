/*
 * admin-demo-data.js – Beispieldaten und Regeln für den Demo-Modus des Admin-Bereichs
 *
 * @author Nazar Chuprii
 *
 * Diese Datei ersetzt vorübergehend das Backend, damit der Admin-Bereich ohne
 * Anmeldung (Issue #71) und ohne Admin-Endpunkte entwickelt und gezeigt werden kann.
 *
 * - Der Admin-Bereich startet LEER: nur das eigene Admin-Konto, die fünf Branchen
 *   und die Hilfetexte der Kapitel (das sind Grunddaten der Anwendung, keine Testdaten).
 * - Über "Beispieldaten laden" werden Benutzer, Statistikwerte, Supportanfragen,
 *   Feedback und Protokolleinträge zum Testen eingefügt; "Beispieldaten entfernen"
 *   stellt den leeren Zustand wieder her.
 * - Die Daten liegen in sessionStorage: Änderungen bleiben bis zum Schließen
 *   des Browser-Tabs erhalten.
 * - Die Regeln (eigene Rolle/eigenes Konto, letzter Admin, Pflichtfelder) sind hier
 *   genauso umgesetzt, wie sie später im Backend gelten müssen (Benutzerrollen.md, Abschnitt 6).
 * - Fehler werden im gleichen Format wie in api.js geworfen (error.message, error.status).
 *
 * Sobald das Backend fertig ist, wird diese Datei gelöscht (siehe frontend/ADMIN.md).
 */

const AdminDemo = (() => {

    /** Schlüssel im sessionStorage. Die Version im Namen erlaubt später einen sauberen Neustart der Daten. */
    const STORAGE_KEY = "startklar.adminDemo.v2";
    const SESSION_KEY = "startklar.adminDemo.session";

    /** Falls sessionStorage gesperrt ist (z. B. privater Modus), werden die Daten nur im Speicher gehalten. */
    let memoryDb = null;
    let memorySession = null;

    const DAY = 24 * 60 * 60 * 1000;

    // ---------------------------------------------------------------
    // Startdaten
    // ---------------------------------------------------------------

    /** Datum relativ zu heute als ISO-Zeichenkette, z. B. daysAgo(3, 14) = vor 3 Tagen um 14 Uhr. */
    function daysAgo(days, hour = 10, minute = 0) {
        const date = new Date(Date.now() - days * DAY);
        date.setHours(hour, minute, 0, 0);
        return date.toISOString();
    }

    /**
     * Einfacher Zufallsgenerator mit festem Startwert: liefert bei jedem Start
     * dieselben "zufälligen" Werte, damit die Demo immer gleich aussieht.
     */
    function createRandom(seed) {
        let value = seed;
        return () => {
            value = (value * 1103515245 + 12345) % 2147483648;
            return value / 2147483648;
        };
    }

    /** Das eigene Admin-Konto, mit dem man sich in der Demo anmeldet. */
    function adminAccount() {
        return { id: 1, name: "Nazar Chuprii", email: "admin@startklar.de", role: "ADMIN", status: "ACTIVE", createdAt: daysAgo(40), lastLoginAt: null, planCount: 0 };
    }

    /**
     * Grunddaten der Anwendung: gibt es auch im echten System von Anfang an.
     * Anzeigenamen der Branchen wie im Backend (BusinessPlanService.industries),
     * Reihenfolge der Kapitel wie ChapterType im Backend.
     */
    function baseContent() {
        return {
            industries: [
                { value: "GASTRONOMIE", label: "Gastronomie", hints: ["Gaststättenerlaubnis beim Ordnungsamt", "Belehrung nach Infektionsschutzgesetz", "Hygienevorschriften (HACCP)"] },
                { value: "HANDWERK", label: "Handwerk", hints: ["Eintragung in die Handwerksrolle", "Meisterpflicht prüfen", "Betriebshaftpflicht abschließen"] },
                { value: "DIENSTLEISTUNG", label: "Dienstleistung", hints: ["Gewerbeanmeldung", "Betriebs- bzw. Berufshaftpflicht", "Allgemeine Geschäftsbedingungen erstellen"] },
                { value: "FREIBERUF", label: "Freiberuf", hints: ["Prüfen, ob ein freier Beruf vorliegt (keine Gewerbeanmeldung)", "Fragebogen zur steuerlichen Erfassung beim Finanzamt", "Berufshaftpflicht"] },
                { value: "ONLINE_HANDEL", label: "Online-Handel", hints: ["Gewerbeanmeldung", "Verpackungsregister (LUCID)", "Widerrufsrecht und Impressumspflicht im Onlineshop"] }
            ],
            chapters: [
                { type: "BUSINESS_IDEA", title: "Geschäftsidee", help: "Beschreibe kurz, was dein Unternehmen anbietet und welches Problem es für deine Kundinnen und Kunden löst.", example: "Ein mobiles Café, das an Wochentagen auf dem Campus frischen Kaffee und Snacks verkauft." },
                { type: "MARKET_ANALYSIS", title: "Markt- und Wettbewerbsanalyse", help: "Wer sind deine Kundinnen und Kunden, wie groß ist der Markt und wer bietet schon etwas Ähnliches an?", example: "Rund 6.000 Studierende; zwei Cafés in 500 m Entfernung, die erst ab 10 Uhr öffnen." },
                { type: "MARKETING", title: "Marketing", help: "Wie erfahren deine Kundinnen und Kunden von dir? Nenne Kanäle, Preise und Aktionen.", example: "Instagram, Flyer in der Mensa, Stempelkarte: der zehnte Kaffee ist gratis." },
                { type: "TEAM", title: "Team und Organisation", help: "Wer arbeitet im Unternehmen mit und wer ist wofür zuständig?", example: "Gründerin übernimmt Einkauf und Verkauf; eine Aushilfe an zwei Tagen pro Woche." },
                { type: "FINANCE", title: "Finanzplan", help: "Trage Umsatz, Personal- und sonstige Kosten pro Monat ein. StartKlar berechnet Gewinn oder Verlust.", example: "Umsatz 6.000 €, Personal 1.200 €, Miete und Waren 3.100 € → Gewinn 1.700 € pro Monat." }
            ]
        };
    }

    /** Leerer Start: nur das Admin-Konto und die Grunddaten. */
    function createEmpty() {
        const admin = adminAccount();
        return {
            hasSampleData: false,
            nextId: 100,
            registrations: [admin.createdAt],
            plans: [],
            users: [admin],
            tickets: [],
            feedback: [],
            ...baseContent(),
            audit: []
        };
    }

    /** Beispieldaten zum Testen ("Beispieldaten laden"). */
    function createSampleData() {
        const random = createRandom(42);

        // Registrierungen und angelegte Pläne der letzten 12 Monate (nur Zeitpunkte, für die Statistik).
        // Die Anwendung ist im Oktober gestartet, deshalb gibt es davor keine Werte.
        const registrations = [];
        const plans = [];
        const industries = ["GASTRONOMIE", "ONLINE_HANDEL", "DIENSTLEISTUNG", "FREIBERUF", "HANDWERK"];
        const industryWeights = [0.32, 0.22, 0.2, 0.15, 0.11];
        for (let day = 0; day < 75; day++) {
            const perDay = Math.floor(random() * 6) + (day < 30 ? 2 : 0);
            for (let i = 0; i < perDay; i++) {
                registrations.push(daysAgo(day, 8 + Math.floor(random() * 12)));
                if (random() < 0.78) {
                    let pick = random();
                    let index = 0;
                    while (pick > industryWeights[index] && index < industryWeights.length - 1) {
                        pick -= industryWeights[index];
                        index++;
                    }
                    plans.push({ industry: industries[index], createdAt: daysAgo(day, 12) });
                }
            }
        }

        return {
            hasSampleData: true,
            nextId: 100,
            registrations,
            plans,
            users: [
                adminAccount(),
                { id: 2, name: "Paula Krüger", email: "paula.krueger@startklar.de", role: "ADMIN", status: "ACTIVE", createdAt: daysAgo(35), lastLoginAt: daysAgo(2, 16), planCount: 0 },
                { id: 3, name: "Demo Nutzer", email: "demo@startklar.de", role: "USER", status: "ACTIVE", createdAt: daysAgo(4), lastLoginAt: daysAgo(0, 11), planCount: 2 },
                { id: 4, name: "Lena Hoffmann", email: "lena.hoffmann@mail.de", role: "USER", status: "ACTIVE", createdAt: daysAgo(19), lastLoginAt: daysAgo(1, 18), planCount: 1 },
                { id: 5, name: "Jonas Weber", email: "j.weber@web.de", role: "USER", status: "LOCKED", createdAt: daysAgo(16), lastLoginAt: daysAgo(14, 8), planCount: 3 },
                { id: 6, name: "Aylin Demir", email: "aylin.demir@gmx.de", role: "USER", status: "ACTIVE", createdAt: daysAgo(12), lastLoginAt: daysAgo(3, 20), planCount: 1 },
                { id: 7, name: "Max Müller", email: "max.mueller@hs-mittweida.de", role: "USER", status: "ACTIVE", createdAt: daysAgo(9), lastLoginAt: null, planCount: 0 },
                { id: 8, name: "Sofia Rossi", email: "sofia.rossi@outlook.de", role: "USER", status: "ACTIVE", createdAt: daysAgo(6), lastLoginAt: daysAgo(1, 10), planCount: 2 },
                { id: 9, name: "Tim Becker", email: "tim.becker@t-online.de", role: "USER", status: "ACTIVE", createdAt: daysAgo(3), lastLoginAt: daysAgo(1, 13), planCount: 1 },
                { id: 10, name: "Mira Schulz", email: "mira.schulz@posteo.de", role: "USER", status: "ACTIVE", createdAt: daysAgo(1), lastLoginAt: daysAgo(1, 15), planCount: 1 }
            ],
            tickets: [
                { id: 41, subject: "Passwort-Link kommt nicht an", category: "ACCOUNT", priority: "HIGH", status: "OPEN", createdAt: daysAgo(0, 9, 12),
                  requester: { name: "Aylin Demir", email: "aylin.demir@gmx.de" },
                  messages: [{ author: "USER", createdAt: daysAgo(0, 9, 12), text: "Hallo, ich habe mein Passwort vergessen und bekomme keine E-Mail zum Zurücksetzen. Im Spam-Ordner ist auch nichts." }] },
                { id: 40, subject: "Gewinn wird negativ angezeigt", category: "TECHNICAL", priority: "MEDIUM", status: "OPEN", createdAt: daysAgo(1, 18, 45),
                  requester: { name: "Sofia Rossi", email: "sofia.rossi@outlook.de" },
                  messages: [{ author: "USER", createdAt: daysAgo(1, 18, 45), text: "Bei mir steht beim Ergebnis −1.000 €, obwohl ich mehr Umsatz habe. Habe ich etwas falsch eingetragen?" }] },
                { id: 39, subject: "Was bedeutet Umsatzrendite?", category: "USAGE", priority: "LOW", status: "IN_PROGRESS", createdAt: daysAgo(1, 11, 3),
                  requester: { name: "Tim Becker", email: "tim.becker@t-online.de" },
                  messages: [
                      { author: "USER", createdAt: daysAgo(1, 11, 3), text: "Im Ergebnis steht Umsatzrendite 30 %. Was heißt das genau?" },
                      { author: "ADMIN", createdAt: daysAgo(1, 14, 20), text: "Hallo Tim, die Umsatzrendite zeigt, wie viel Prozent vom Umsatz als Gewinn übrig bleiben. Wir ergänzen das im Glossar." }
                  ] },
                { id: 38, subject: "Frage zur Gründung als Freiberuflerin", category: "USAGE", priority: "LOW", status: "OPEN", createdAt: daysAgo(2, 16, 30),
                  requester: { name: "Gast", email: "julia.k@beispiel.de" },
                  messages: [{ author: "USER", createdAt: daysAgo(2, 16, 30), text: "Kann ich StartKlar auch nutzen, wenn ich freiberuflich als Grafikdesignerin starten möchte?" }] },
                { id: 37, subject: "Meine Daten löschen (DSGVO)", category: "PRIVACY", priority: "HIGH", status: "DONE", createdAt: daysAgo(6, 8, 30),
                  requester: { name: "Jonas Weber", email: "j.weber@web.de" },
                  messages: [
                      { author: "USER", createdAt: daysAgo(6, 8, 30), text: "Bitte löschen Sie mein Konto und alle Daten." },
                      { author: "ADMIN", createdAt: daysAgo(6, 10, 5), text: "Sie können Ihr Konto jederzeit selbst im Profil unter „Konto löschen“ entfernen. Dabei werden alle Pläne gelöscht." }
                  ] }
            ],
            feedback: [
                { id: 1, userName: "Lena Hoffmann", stars: 5, source: "PLAN_COMPLETED", status: "NEW", createdAt: daysAgo(0, 10), comment: "Super verständlich! Die Beispiele bei jedem Kapitel haben mir sehr geholfen." },
                { id: 2, userName: "Sofia Rossi", stars: 3, source: "FINANCE_PAGE", status: "NEW", createdAt: daysAgo(1, 19), comment: "Die Finanzseite ist etwas unübersichtlich. Eine Grafik für Kosten und Umsatz wäre schön." },
                { id: 3, userName: "Tim Becker", stars: 4, source: "BUTTON", status: "READ", createdAt: daysAgo(1, 12), comment: "Gute Idee, aber ich hätte gern einen PDF-Export, um den Plan der Bank zu zeigen." },
                { id: 4, userName: "Aylin Demir", stars: 2, source: "BUTTON", status: "NEW", createdAt: daysAgo(2, 21), comment: "Auf dem Handy rutschen die Eingabefelder bei den Kosten aus dem Bildschirm." },
                { id: 5, userName: "Demo Nutzer", stars: 5, source: "PLAN_COMPLETED", status: "DONE", createdAt: daysAgo(4, 15), comment: "Die Fortschrittsanzeige ist sehr motivierend!" },
                { id: 6, userName: "Max Müller", stars: 4, source: "FINANCE_PAGE", status: "READ", createdAt: daysAgo(5, 9), comment: "Die Berechnung stimmt, aber Begriffe wie Annuität sollten erklärt werden." },
                { id: 7, userName: "Mira Schulz", stars: 1, source: "BUTTON", status: "NEW", createdAt: daysAgo(0, 16), comment: "Ich habe nicht gefunden, wo ich meinen Plan wieder öffnen kann." }
            ],
            ...baseContent(),
            audit: [
                { id: 6, createdAt: daysAgo(0, 9, 30), adminName: "System", area: "USERS", action: "Demo-Konto demo@startklar.de angelegt" },
                { id: 5, createdAt: daysAgo(1, 16, 40), adminName: "Paula Krüger", area: "CONTENT", action: "Hilfetext „Marketing“ geändert" },
                { id: 4, createdAt: daysAgo(1, 14, 20), adminName: "Nazar Chuprii", area: "SUPPORT", action: "Anfrage #39 beantwortet" },
                { id: 3, createdAt: daysAgo(6, 10, 5), adminName: "Nazar Chuprii", area: "SUPPORT", action: "Anfrage #37: In Bearbeitung → Erledigt" },
                { id: 2, createdAt: daysAgo(14, 9, 2), adminName: "Paula Krüger", area: "USERS", action: "Konto j.weber@web.de gesperrt" },
                { id: 1, createdAt: daysAgo(35, 12, 0), adminName: "Nazar Chuprii", area: "ROLES", action: "paula.krueger@startklar.de: Nutzer → Admin" }
            ]
        };
    }

    // ---------------------------------------------------------------
    // Speichern und Laden
    // ---------------------------------------------------------------

    function load() {
        try {
            const saved = sessionStorage.getItem(STORAGE_KEY);
            if (saved) {
                return JSON.parse(saved);
            }
        } catch (error) {
            // sessionStorage nicht verfügbar: weiter mit Daten im Speicher
        }
        if (!memoryDb) {
            memoryDb = createEmpty();
        }
        return memoryDb;
    }

    function save(db) {
        memoryDb = db;
        try {
            sessionStorage.setItem(STORAGE_KEY, JSON.stringify(db));
        } catch (error) {
            // nur im Speicher behalten
        }
    }

    function getSession() {
        try {
            return sessionStorage.getItem(SESSION_KEY);
        } catch (error) {
            return memorySession;
        }
    }

    function setSession(value) {
        memorySession = value;
        try {
            if (value === null) {
                sessionStorage.removeItem(SESSION_KEY);
            } else {
                sessionStorage.setItem(SESSION_KEY, value);
            }
        } catch (error) {
            // nur im Speicher behalten
        }
    }

    // ---------------------------------------------------------------
    // Hilfsfunktionen
    // ---------------------------------------------------------------

    /** Wirft einen Fehler im gleichen Format wie api.js. */
    function fail(status, message) {
        const error = new Error(message);
        error.status = status;
        throw error;
    }

    /** Liefert das angemeldete Admin-Konto oder wirft 401/403 – wie später das Backend für /api/admin/... */
    function requireAdmin(db) {
        const id = Number(getSession());
        const user = db.users.find(u => u.id === id);
        if (!user) {
            fail(401, "Bitte melde dich an.");
        }
        if (user.role !== "ADMIN" || user.status !== "ACTIVE") {
            fail(403, "Dafür sind Admin-Rechte nötig.");
        }
        return user;
    }

    function findOrFail(list, id, what) {
        const item = list.find(entry => entry.id === Number(id));
        if (!item) {
            fail(404, `${what} wurde nicht gefunden.`);
        }
        return item;
    }

    /** Neuer Eintrag im Audit-Protokoll (nur kurze Beschreibung, keine sensiblen Daten – NFA-22). */
    function log(db, admin, area, action) {
        db.audit.unshift({ id: db.nextId++, createdAt: new Date().toISOString(), adminName: admin.name, area, action });
    }

    const ROLE_TEXT = { USER: "Nutzer", ADMIN: "Admin" };
    const TICKET_STATUS_TEXT = { OPEN: "Offen", IN_PROGRESS: "In Bearbeitung", DONE: "Erledigt" };
    const FEEDBACK_STATUS_TEXT = { NEW: "Neu", READ: "Gelesen", DONE: "Umgesetzt" };

    /** Zählt Zeitpunkte, die zwischen "from" (inklusive) und "to" (exklusive) liegen. */
    function countBetween(dates, from, to) {
        return dates.filter(date => {
            const time = new Date(date).getTime();
            return time >= from && time < to;
        }).length;
    }

    /** Beginn des heutigen Tages (00:00 Uhr) in Millisekunden. */
    function startOfToday() {
        const date = new Date();
        date.setHours(0, 0, 0, 0);
        return date.getTime();
    }

    // ---------------------------------------------------------------
    // Öffentliche Funktionen (werden nur von admin-api.js aufgerufen)
    // ---------------------------------------------------------------

    return {

        /** Demo-Anmeldung als Admin "Nazar Chuprii" (Konto 1). */
        login() {
            const db = load();
            setSession("1");
            const admin = db.users.find(u => u.id === 1);
            admin.lastLoginAt = new Date().toISOString();
            save(db);
            return admin;
        },

        logout() {
            setSession(null);
        },

        /** true, wenn gerade Beispieldaten geladen sind. */
        hasSampleData() {
            return Boolean(load().hasSampleData);
        },

        /** Beispieldaten laden (ersetzt den aktuellen Stand; die Anmeldung bleibt bestehen). */
        loadSampleData() {
            const db = createSampleData();
            db.users.find(u => u.id === 1).lastLoginAt = new Date().toISOString();
            save(db);
        },

        /** Beispieldaten entfernen: zurück zum leeren Start (die Anmeldung bleibt bestehen). */
        removeSampleData() {
            const db = createEmpty();
            db.users[0].lastLoginAt = new Date().toISOString();
            save(db);
        },

        currentUser() {
            const id = Number(getSession());
            if (!id) {
                return null;
            }
            return load().users.find(u => u.id === id) || null;
        },

        // ---------------- Statistiken ----------------

        stats(range) {
            const db = load();
            requireAdmin(db);
            if (!["7", "30", "12m"].includes(range)) {
                fail(400, "Unbekannter Zeitraum.");
            }
            const today = startOfToday();
            const labels = [];
            const values = [];
            let from;
            let previousFrom;

            if (range === "12m") {
                // 12 Monate, ältester zuerst
                const now = new Date();
                for (let i = 11; i >= 0; i--) {
                    const start = new Date(now.getFullYear(), now.getMonth() - i, 1).getTime();
                    const end = new Date(now.getFullYear(), now.getMonth() - i + 1, 1).getTime();
                    labels.push(new Date(start).toLocaleDateString("de-DE", { month: "short" }));
                    values.push(countBetween(db.registrations, start, end));
                }
                from = new Date(now.getFullYear(), now.getMonth() - 11, 1).getTime();
                previousFrom = new Date(now.getFullYear(), now.getMonth() - 23, 1).getTime();
            } else {
                const days = Number(range);
                for (let i = days - 1; i >= 0; i--) {
                    const start = today - i * DAY;
                    labels.push(new Date(start).toLocaleDateString("de-DE", days === 7 ? { weekday: "short" } : { day: "2-digit", month: "2-digit" }));
                    values.push(countBetween(db.registrations, start, start + DAY));
                }
                from = today - (days - 1) * DAY;
                previousFrom = from - days * DAY;
            }

            const end = today + DAY;
            const planDates = db.plans.map(p => p.createdAt);
            const usersTotal = db.registrations.length;
            const withPlan = Math.min(usersTotal, db.plans.length);
            const ratings = db.feedback.map(f => f.stars);

            return {
                range,
                newUsers: { labels, values },
                newUsersTotal: countBetween(db.registrations, from, end),
                newUsersPrevious: countBetween(db.registrations, previousFrom, from),
                usersTotal,
                adminsTotal: db.users.filter(u => u.role === "ADMIN").length,
                newPlans: countBetween(planDates, from, end),
                newPlansPrevious: countBetween(planDates, previousFrom, from),
                ratingAverage: ratings.length ? ratings.reduce((a, b) => a + b, 0) / ratings.length : 0,
                ratingCount: ratings.length,
                funnel: [
                    { label: "Registriert", value: usersTotal },
                    { label: "Plan angelegt", value: withPlan },
                    { label: "Alle Kapitel ausgefüllt", value: Math.round(withPlan * 0.62) },
                    { label: "Finanzen eingetragen", value: Math.round(withPlan * 0.45) }
                ],
                plansByIndustry: db.industries
                    .map(i => ({ industry: i.value, label: i.label, count: db.plans.filter(p => p.industry === i.value).length }))
                    .sort((a, b) => b.count - a.count)
            };
        },

        // ---------------- Benutzer ----------------

        users(filter = {}) {
            const db = load();
            requireAdmin(db);
            const search = (filter.search || "").trim().toLowerCase();
            return db.users.filter(u =>
                (!search || u.name.toLowerCase().includes(search) || u.email.toLowerCase().includes(search)) &&
                (!filter.role || u.role === filter.role) &&
                (!filter.status || u.status === filter.status));
        },

        setUserStatus(userId, status) {
            const db = load();
            const admin = requireAdmin(db);
            const user = findOrFail(db.users, userId, "Das Konto");
            if (!["ACTIVE", "LOCKED"].includes(status)) {
                fail(400, "Unbekannter Status.");
            }
            if (user.id === admin.id) {
                fail(400, "Das eigene Konto kann nicht gesperrt werden.");
            }
            if (user.status !== status) {
                user.status = status;
                log(db, admin, "USERS", `Konto ${user.email} ${status === "LOCKED" ? "gesperrt" : "entsperrt"}`);
                save(db);
            }
            return user;
        },

        setUserRole(userId, role) {
            const db = load();
            const admin = requireAdmin(db);
            const user = findOrFail(db.users, userId, "Das Konto");
            if (!["USER", "ADMIN"].includes(role)) {
                fail(400, "Unbekannte Rolle.");
            }
            if (user.id === admin.id) {
                fail(400, "Die eigene Rolle kann nicht geändert werden.");
            }
            const admins = db.users.filter(u => u.role === "ADMIN").length;
            if (user.role === "ADMIN" && role === "USER" && admins <= 1) {
                fail(409, "Der letzte Admin kann nicht herabgestuft werden.");
            }
            if (user.role !== role) {
                log(db, admin, "ROLES", `${user.email}: ${ROLE_TEXT[user.role]} → ${ROLE_TEXT[role]}`);
                user.role = role;
                save(db);
            }
            return user;
        },

        deleteUser(userId) {
            const db = load();
            const admin = requireAdmin(db);
            const user = findOrFail(db.users, userId, "Das Konto");
            if (user.id === admin.id) {
                fail(400, "Das eigene Konto kann hier nicht gelöscht werden.");
            }
            if (user.role === "ADMIN" && db.users.filter(u => u.role === "ADMIN").length <= 1) {
                fail(409, "Der letzte Admin kann nicht gelöscht werden.");
            }
            db.users = db.users.filter(u => u.id !== user.id);
            // NFA-21: Feedback anonymisieren, Supportanfragen des Kontos löschen
            db.feedback.forEach(f => {
                if (f.userName === user.name) {
                    f.userName = "Gelöschtes Konto";
                }
            });
            db.tickets = db.tickets.filter(t => t.requester.email !== user.email);
            log(db, admin, "USERS", `Konto ${user.email} gelöscht`);
            save(db);
            return null;
        },

        // ---------------- Support ----------------

        tickets(status) {
            const db = load();
            requireAdmin(db);
            return db.tickets
                .filter(t => !status || t.status === status)
                .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        },

        replyToTicket(ticketId, text) {
            const db = load();
            const admin = requireAdmin(db);
            const ticket = findOrFail(db.tickets, ticketId, "Die Anfrage");
            const trimmed = (text || "").trim();
            if (!trimmed || trimmed.length > 2000) {
                fail(400, "Die Antwort muss zwischen 1 und 2000 Zeichen enthalten.");
            }
            if (ticket.status === "DONE") {
                fail(409, "Erledigte Anfragen bitte zuerst wieder öffnen.");
            }
            ticket.messages.push({ author: "ADMIN", text: trimmed, createdAt: new Date().toISOString() });
            if (ticket.status === "OPEN") {
                ticket.status = "IN_PROGRESS";
            }
            log(db, admin, "SUPPORT", `Anfrage #${ticket.id} beantwortet`);
            save(db);
            return ticket;
        },

        setTicketStatus(ticketId, status) {
            const db = load();
            const admin = requireAdmin(db);
            const ticket = findOrFail(db.tickets, ticketId, "Die Anfrage");
            if (!TICKET_STATUS_TEXT[status]) {
                fail(400, "Unbekannter Status.");
            }
            if (ticket.status !== status) {
                log(db, admin, "SUPPORT", `Anfrage #${ticket.id}: ${TICKET_STATUS_TEXT[ticket.status]} → ${TICKET_STATUS_TEXT[status]}`);
                ticket.status = status;
                save(db);
            }
            return ticket;
        },

        // ---------------- Feedback ----------------

        feedback() {
            const db = load();
            requireAdmin(db);
            return [...db.feedback].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        },

        setFeedbackStatus(feedbackId, status) {
            const db = load();
            const admin = requireAdmin(db);
            const entry = findOrFail(db.feedback, feedbackId, "Das Feedback");
            if (!FEEDBACK_STATUS_TEXT[status]) {
                fail(400, "Unbekannter Status.");
            }
            if (entry.status !== status) {
                log(db, admin, "FEEDBACK", `Feedback #${entry.id}: ${FEEDBACK_STATUS_TEXT[entry.status]} → ${FEEDBACK_STATUS_TEXT[status]}`);
                entry.status = status;
                save(db);
            }
            return entry;
        },

        // ---------------- Inhalte ----------------

        industries() {
            const db = load();
            requireAdmin(db);
            return db.industries.map(i => ({ ...i, planCount: db.plans.filter(p => p.industry === i.value).length }));
        },

        updateIndustry(value, data) {
            const db = load();
            const admin = requireAdmin(db);
            const industry = db.industries.find(i => i.value === value);
            if (!industry) {
                fail(404, "Die Branche wurde nicht gefunden.");
            }
            const label = (data.label || "").trim();
            if (!label || label.length > 60) {
                fail(400, "Der Anzeigename muss zwischen 1 und 60 Zeichen enthalten.");
            }
            industry.label = label;
            industry.hints = (data.hints || []).map(h => h.trim()).filter(Boolean);
            log(db, admin, "CONTENT", `Branche „${label}“ geändert`);
            save(db);
            return { ...industry, planCount: db.plans.filter(p => p.industry === value).length };
        },

        chapters() {
            const db = load();
            requireAdmin(db);
            return db.chapters;
        },

        updateChapter(type, data) {
            const db = load();
            const admin = requireAdmin(db);
            const chapter = db.chapters.find(c => c.type === type);
            if (!chapter) {
                fail(404, "Das Kapitel wurde nicht gefunden.");
            }
            const help = (data.help || "").trim();
            if (!help) {
                fail(400, "Bitte einen Hilfetext eingeben.");
            }
            chapter.help = help;
            chapter.example = (data.example || "").trim();
            log(db, admin, "CONTENT", `Hilfetext „${chapter.title}“ geändert`);
            save(db);
            return chapter;
        },

        // ---------------- Audit-Protokoll ----------------

        audit(filter = {}) {
            const db = load();
            requireAdmin(db);
            const search = (filter.search || "").trim().toLowerCase();
            return db.audit.filter(entry =>
                (!filter.area || entry.area === filter.area) &&
                (!search || (entry.action + " " + entry.adminName).toLowerCase().includes(search)));
        }
    };
})();
