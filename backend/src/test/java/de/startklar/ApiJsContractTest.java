package de.startklar;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.junit.jupiter.api.Assertions.fail;

import java.io.IOException;
import java.lang.reflect.Field;
import java.lang.reflect.Modifier;
import java.lang.reflect.RecordComponent;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.TreeMap;
import java.util.TreeSet;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.ApplicationContext;
import org.springframework.core.MethodParameter;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.method.HandlerMethod;
import org.springframework.web.servlet.mvc.method.annotation.RequestMappingHandlerMapping;

/**
 * Prüft, ob Frontend ({@code frontend/js/api.js}) und Backend zusammenpassen.
 *
 * <p>Der Test startet Spring, liest die echten Endpunkte aller Controller aus und
 * vergleicht sie mit den Aufrufen {@code this.request("METHODE", "pfad", { felder })}
 * in {@code api.js}. Geprüft wird:</p>
 * <ol>
 *   <li>Jeder Aufruf in api.js hat einen passenden Endpunkt im Backend (Methode + Pfad).</li>
 *   <li>Jeder Endpunkt unter {@code /api} hat eine Funktion in api.js.</li>
 *   <li>Die JSON-Feldnamen, die api.js sendet, sind genau die Felder der Request-DTOs.</li>
 * </ol>
 *
 * <p>Schlägt der Test fehl, steht in der Meldung, welcher Endpunkt oder welches Feld
 * nicht passt. Dann api.js oder den Controller anpassen – am besten im selben Pull Request.
 * Pfadvariablen werden nur nach Position verglichen ({@code {id}} = {@code ${planId}}).</p>
 */
@SpringBootTest
class ApiJsContractTest {

    /** Aufruf in api.js: this.request("METHODE", "pfad" oder `pfad`, optional { felder }) */
    private static final Pattern REQUEST_CALL = Pattern.compile(
            "this\\.request\\(\\s*\"(GET|POST|PUT|PATCH|DELETE)\"\\s*,\\s*(?:`([^`]*)`|\"([^\"]*)\")"
                    + "\\s*(?:,\\s*\\{([^{}]*)\\})?");

    /** baseUrl: "/api" in api.js */
    private static final Pattern BASE_URL = Pattern.compile("baseUrl\\s*:\\s*\"([^\"]*)\"");

    /** Mögliche Orte von api.js, je nachdem ob aus "backend" oder dem Hauptordner gestartet wird. */
    private static final List<Path> API_JS_CANDIDATES = List.of(
            Path.of("..", "frontend", "js", "api.js"),
            Path.of("frontend", "js", "api.js"));

    @Autowired
    private ApplicationContext context;

    /** Endpunkte im Backend -> erwartete JSON-Felder (null = kein Request-Body). */
    private Map<Endpoint, Set<String>> backend;

    /** Aufrufe in api.js -> gesendete JSON-Felder (null = kein Request-Body). */
    private Map<Endpoint, Set<String>> frontend;

    @BeforeEach
    void readBothSides() throws IOException {
        backend = readBackendEndpoints();
        frontend = readApiJsCalls();
        assertFalse(backend.isEmpty(), "Keine Endpunkte unter /api im Backend gefunden.");
        assertFalse(frontend.isEmpty(), "Keine Aufrufe this.request(...) in api.js gefunden.");
    }

    @Test
    void everyCallInApiJsExistsInBackend() {
        List<String> missing = new ArrayList<>();
        for (Endpoint call : frontend.keySet()) {
            if (!backend.containsKey(call)) {
                missing.add(call.toString());
            }
        }
        if (!missing.isEmpty()) {
            fail("api.js ruft Endpunkte auf, die es im Backend nicht gibt:\n  " + String.join("\n  ", missing)
                    + "\nVorhandene Endpunkte:\n  " + joinKeys(backend));
        }
    }

    @Test
    void everyBackendEndpointHasFunctionInApiJs() {
        List<String> missing = new ArrayList<>();
        for (Endpoint endpoint : backend.keySet()) {
            if (!frontend.containsKey(endpoint)) {
                missing.add(endpoint.toString());
            }
        }
        if (!missing.isEmpty()) {
            fail("Für diese Backend-Endpunkte fehlt eine Funktion in api.js:\n  " + String.join("\n  ", missing));
        }
    }

    @Test
    void requestBodyFieldNamesMatch() {
        List<String> problems = new ArrayList<>();
        frontend.forEach((endpoint, sent) -> {
            if (!backend.containsKey(endpoint)) {
                return; // meldet everyCallInApiJsExistsInBackend
            }
            Set<String> expected = backend.get(endpoint);
            if (!Objects.equals(expected, sent)) {
                problems.add(endpoint + "\n      Backend erwartet: " + describe(expected)
                        + "\n      api.js sendet:    " + describe(sent));
            }
        });
        if (!problems.isEmpty()) {
            fail("JSON-Felder zwischen api.js und Backend stimmen nicht überein:\n  " + String.join("\n  ", problems));
        }
    }

    // ---------------------------------------------------------------
    // Backend auslesen
    // ---------------------------------------------------------------

    private Map<Endpoint, Set<String>> readBackendEndpoints() {
        Map<Endpoint, Set<String>> result = new TreeMap<>(Endpoint.ORDER);
        for (RequestMappingHandlerMapping mapping : context.getBeansOfType(RequestMappingHandlerMapping.class).values()) {
            mapping.getHandlerMethods().forEach((info, handler) -> {
                Set<String> fields = requestBodyFields(handler);
                for (String pattern : info.getPatternValues()) {
                    if (!pattern.startsWith("/api")) {
                        continue;
                    }
                    for (RequestMethod method : info.getMethodsCondition().getMethods()) {
                        result.put(new Endpoint(method.name(), normalize(pattern)), fields);
                    }
                }
            });
        }
        return result;
    }

    /** Feldnamen des @RequestBody-Parameters (Record-Komponenten oder Felder), null wenn keiner. */
    private static Set<String> requestBodyFields(HandlerMethod handler) {
        for (MethodParameter parameter : handler.getMethodParameters()) {
            if (!parameter.hasParameterAnnotation(RequestBody.class)) {
                continue;
            }
            Class<?> type = parameter.getParameterType();
            Set<String> names = new TreeSet<>();
            if (type.isRecord()) {
                for (RecordComponent component : type.getRecordComponents()) {
                    names.add(component.getName());
                }
            } else {
                for (Field field : type.getDeclaredFields()) {
                    if (!Modifier.isStatic(field.getModifiers())) {
                        names.add(field.getName());
                    }
                }
            }
            return names;
        }
        return null;
    }

    // ---------------------------------------------------------------
    // api.js auslesen
    // ---------------------------------------------------------------

    private Map<Endpoint, Set<String>> readApiJsCalls() throws IOException {
        Path file = API_JS_CANDIDATES.stream().filter(Files::isRegularFile).findFirst()
                .orElseThrow(() -> new IllegalStateException("frontend/js/api.js nicht gefunden"));
        String source = Files.readString(file, StandardCharsets.UTF_8)
                .replaceAll("(?s)/\\*.*?\\*/", ""); // Kommentare /* ... */ ignorieren

        Matcher base = BASE_URL.matcher(source);
        assertTrue(base.find(), "baseUrl in api.js nicht gefunden");
        String baseUrl = base.group(1);

        Map<Endpoint, Set<String>> result = new TreeMap<>(Endpoint.ORDER);
        Matcher call = REQUEST_CALL.matcher(source);
        while (call.find()) {
            String path = call.group(2) != null ? call.group(2) : call.group(3);
            Set<String> fields = call.group(4) == null ? null : objectKeys(call.group(4));
            result.put(new Endpoint(call.group(1), normalize(baseUrl + path)), fields);
        }
        return result;
    }

    /** Schlüssel eines JS-Objekts: "{ name, amount: Number(x) }" -> [amount, name] */
    private static Set<String> objectKeys(String objectBody) {
        Set<String> keys = new TreeSet<>();
        for (String part : objectBody.split(",")) {
            String key = part.split(":")[0].trim().replace("\"", "").replace("'", "");
            if (!key.isEmpty()) {
                keys.add(key);
            }
        }
        return keys;
    }

    // ---------------------------------------------------------------
    // Hilfsfunktionen
    // ---------------------------------------------------------------

    /** Pfadvariablen vereinheitlichen: {id} und ${this.id(planId)} werden beide zu {}. */
    static String normalize(String path) {
        return path.replaceAll("\\$\\{[^}]*\\}", "{}").replaceAll("\\{[^}]*\\}", "{}");
    }

    private static String describe(Set<String> fields) {
        return fields == null ? "(kein JSON-Body)" : fields.toString();
    }

    private static String joinKeys(Map<Endpoint, Set<String>> map) {
        List<String> lines = new ArrayList<>();
        map.keySet().forEach(e -> lines.add(e.toString()));
        return String.join("\n  ", lines);
    }

    /** Ein Endpunkt: HTTP-Methode und Pfad mit vereinheitlichten Pfadvariablen. */
    private record Endpoint(String method, String path) {
        static final Comparator<Endpoint> ORDER =
                Comparator.comparing(Endpoint::path).thenComparing(Endpoint::method);

        @Override
        public String toString() {
            return method + " " + path;
        }
    }
}
