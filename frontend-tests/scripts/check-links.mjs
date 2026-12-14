/*
 * check-links.mjs – prüft alle lokalen Links in den HTML-Dateien des Frontends.
 *
 * Für jedes href/src in frontend/**.html wird geprüft, ob die Zieldatei existiert.
 * Externe Adressen (http, mailto, tel, data, javascript) und reine Anker (#...) werden übersprungen.
 * Absolute Pfade ("/css/base.css") beziehen sich auf den Ordner frontend/ (so liefert Spring ihn aus).
 *
 * Aufruf: node scripts/check-links.mjs   (Exit-Code 1, wenn ein Link ins Leere zeigt)
 */

import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join, dirname, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const frontendDir = resolve(dirname(fileURLToPath(import.meta.url)), "../../frontend");
const ATTRIBUTE = /\b(?:href|src)\s*=\s*["']([^"']*)["']/gi;
const SKIP = /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i; // http:, mailto:, data:, //cdn..., #anker

/** Alle .html-Dateien unterhalb von dir (ohne node_modules). */
function htmlFiles(dir) {
    return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
        const path = join(dir, entry.name);
        if (entry.isDirectory()) {
            return entry.name === "node_modules" ? [] : htmlFiles(path);
        }
        return entry.name.endsWith(".html") ? [path] : [];
    });
}

/** Löst einen Link auf eine Datei im Frontend-Ordner auf. */
function targetOf(file, link) {
    const path = decodeURIComponent(link.split(/[?#]/)[0]);
    if (path === "") {
        return file; // nur ?query oder #anker auf derselben Seite
    }
    let target = path.startsWith("/") ? join(frontendDir, path) : join(dirname(file), path);
    if (existsSync(target) && statSync(target).isDirectory()) {
        target = join(target, "index.html");
    }
    return target;
}

let broken = 0;
for (const file of htmlFiles(frontendDir)) {
    // HTML-Kommentare ausblenden (Zeilenumbrüche bleiben, damit die Zeilennummern stimmen)
    const text = readFileSync(file, "utf8").replace(/<!--[\s\S]*?-->/g, c => c.replace(/[^\n]/g, " "));
    const lines = text.split("\n");
    lines.forEach((line, index) => {
        for (const match of line.matchAll(ATTRIBUTE)) {
            const link = match[1].trim();
            if (link === "" || SKIP.test(link) || link.includes("${")) {
                continue;
            }
            if (!existsSync(targetOf(file, link))) {
                broken++;
                console.error(`${relative(frontendDir, file)}:${index + 1}  Link ins Leere: ${link}`);
            }
        }
    });
}

if (broken > 0) {
    console.error(`\n✖ ${broken} kaputte(r) Link(s) gefunden.`);
    process.exit(1);
}
console.log("✔ Alle lokalen Links zeigen auf vorhandene Dateien.");
