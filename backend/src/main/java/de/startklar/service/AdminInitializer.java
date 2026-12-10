package de.startklar.service;

import de.startklar.model.AuditArea;
import de.startklar.model.Role;
import de.startklar.model.User;
import de.startklar.repository.UserRepository;
import java.util.Locale;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

/**
 * Legt beim Start den ersten Admin an (Benutzerrollen.md, Abschnitt 4 und 6).
 *
 * <p>Die Zugangsdaten kommen aus Umgebungsvariablen und stehen nie im Repository:</p>
 * <pre>
 * STARTKLAR_ADMIN_EMAIL=admin@startklar.de
 * STARTKLAR_ADMIN_PASSWORD=...        (mindestens 8 Zeichen)
 * STARTKLAR_ADMIN_NAME=Administrator  (optional)
 * </pre>
 * <p>Ist keine E-Mail gesetzt, passiert nichts. Gibt es das Konto schon, wird es zum Admin gemacht.
 * Weitere Admins ernennt danach ein Admin über den Admin-Bereich (FA-27).</p>
 *
 * @author Nazar Chuprii
 */
@Component
public class AdminInitializer implements CommandLineRunner {

    private static final Logger LOG = LoggerFactory.getLogger(AdminInitializer.class);

    private final UserRepository userRepository;
    private final AuthService authService;
    private final AuditService auditService;
    private final String email;
    private final String password;
    private final String name;

    /**
     * Erstellt den Initializer.
     * @param userRepository Benutzerkonten
     * @param authService legt das Konto mit gehashtem Passwort an
     * @param auditService Audit-Protokoll
     * @param email E-Mail des ersten Admins (leer = nichts tun)
     * @param password Passwort des ersten Admins
     * @param name Anzeigename des ersten Admins
     */
    public AdminInitializer(UserRepository userRepository, AuthService authService, AuditService auditService,
                            @Value("${startklar.admin.email:}") String email,
                            @Value("${startklar.admin.password:}") String password,
                            @Value("${startklar.admin.name:Administrator}") String name) {
        this.userRepository = userRepository;
        this.authService = authService;
        this.auditService = auditService;
        this.email = email == null ? "" : email.trim().toLowerCase(Locale.ROOT);
        this.password = password == null ? "" : password;
        this.name = name == null || name.isBlank() ? "Administrator" : name.trim();
    }

    /**
     * Legt den ersten Admin an oder macht ein vorhandenes Konto zum Admin.
     * @param args Startargumente (nicht benutzt)
     */
    @Override
    public void run(String... args) {
        if (email.isEmpty()) {
            LOG.info("Kein erster Admin konfiguriert (STARTKLAR_ADMIN_EMAIL ist nicht gesetzt).");
            return;
        }

        User user = userRepository.findByEmail(email).orElse(null);
        if (user == null) {
            if (password.isEmpty()) {
                LOG.warn("STARTKLAR_ADMIN_PASSWORD fehlt – der erste Admin wurde nicht angelegt.");
                return;
            }
            user = authService.register(name, email, password);
        }

        if (user.getRole() != Role.ADMIN) {
            user.setRole(Role.ADMIN);
            userRepository.save(user);
            auditService.log("System", AuditArea.ROLES, email + ": als erster Admin festgelegt");
            LOG.info("Erster Admin bereit: {}", email);
        }
    }
}
