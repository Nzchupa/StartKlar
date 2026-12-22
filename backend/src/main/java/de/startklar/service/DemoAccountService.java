package de.startklar.service;

import de.startklar.dto.DemoDtos.DemoAccount;
import de.startklar.model.Role;
import de.startklar.model.User;
import de.startklar.model.UserStatus;
import de.startklar.repository.UserRepository;
import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Service;

/**
 * Legt beim Start die Demo-Konten für Entwicklung und Präsentation an.
 *
 * <p>Nur aktiv mit {@code startklar.demo.enabled=true}. Die Passwörter sind öffentlich bekannt.
 * Vor einem echten Einsatz den Wert auf {@code false} setzen und die Demo-Konten löschen.</p>
 */
@Service
@ConditionalOnProperty(name = "startklar.demo.enabled", havingValue = "true")
public class DemoAccountService implements CommandLineRunner {

    private static final Logger LOG = LoggerFactory.getLogger(DemoAccountService.class);

    private static final List<DemoAccount> ACCOUNTS = List.of(
            new DemoAccount("Demo Admin", "admin@startklar.de", "Admin1234!", Role.ADMIN, false),
            new DemoAccount("Demo User", "demo@startklar.de", "Demo1234!", Role.USER, false),
            new DemoAccount("Anna Schmidt", "anna.schmidt@startklar.de", "Anna1234!", Role.USER, false),
            new DemoAccount("Max Müller", "max.mueller@startklar.de", "Max12345!", Role.USER, false),
            new DemoAccount("Gesperrtes Konto", "gesperrt@startklar.de", "Gesperrt1!", Role.USER, true));

    private final UserRepository userRepository;
    private final AuthService authService;

    /**
     * Erstellt den Service.
     * @param userRepository Benutzerkonten
     * @param authService legt Konten mit gehashtem Passwort an
     */
    public DemoAccountService(UserRepository userRepository, AuthService authService) {
        this.userRepository = userRepository;
        this.authService = authService;
    }

    /**
     * Liefert die Demo-Zugänge.
     * @return Zugangsdaten
     */
    public List<DemoAccount> accounts() {
        return ACCOUNTS;
    }

    /**
     * Legt fehlende Demo-Konten an. Vorhandene Konten bleiben unverändert.
     * @param args Startargumente (nicht benutzt)
     */
    @Override
    public void run(String... args) {
        for (DemoAccount account : ACCOUNTS) {
            if (userRepository.existsByEmail(account.email())) {
                continue;
            }
            User user = authService.register(account.name(), account.email(), account.password());
            user.setRole(account.role());
            user.setStatus(account.locked() ? UserStatus.LOCKED : UserStatus.ACTIVE);
            userRepository.save(user);
        }
        LOG.warn("Demo-Konten sind aktiv (startklar.demo.enabled=true). Nur für lokale Nutzung!");
    }
}
