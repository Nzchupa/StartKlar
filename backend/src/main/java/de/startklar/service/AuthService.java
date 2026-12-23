package de.startklar.service;

import de.startklar.exception.AuthException;
import de.startklar.exception.InvalidInputException;
import de.startklar.model.Role;
import de.startklar.model.User;
import de.startklar.model.UserStatus;
import de.startklar.repository.UserRepository;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import java.util.Locale;
import java.util.regex.Pattern;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

/** Regeln für Registrierung, Anmeldung und das eigene Konto. */
@Service
public class AuthService {

    private static final int MIN_PASSWORD_LENGTH = 8;
    /** bcrypt berücksichtigt höchstens 72 Bytes. */
    private static final int MAX_PASSWORD_BYTES = 72;
    private static final int MAX_NAME_LENGTH = 200;
    private static final int MAX_EMAIL_LENGTH = 255;
    /** Das Frontend verkleinert Bilder auf 200 px, das bleibt weit unter dieser Grenze. */
    private static final int MAX_AVATAR_LENGTH = 500_000;

    private static final Pattern EMAIL = Pattern.compile("[^\\s@]+@[^\\s@]+\\.[^\\s@]+");
    private static final Pattern AVATAR_PREFIX = Pattern.compile("data:image/(png|jpeg|gif|webp);base64,");
    private static final Pattern BASE64 = Pattern.compile("[A-Za-z0-9+/]++={0,2}");

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    /**
     * Erstellt den Authentifizierungsservice.
     * @param userRepository Benutzerkonten
     */
    public AuthService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // ------------------------------------------------------------------
    // Registrierung und Anmeldung
    // ------------------------------------------------------------------

    /**
     * Registriert einen neuen Benutzer mit der Rolle USER.
     * @param name Vor- und Nachname
     * @param email E-Mail-Adresse
     * @param password Klartext-Passwort, wird nur als Hash gespeichert
     * @return neues Konto
     */
    public User register(String name, String email, String password) {
        if (isBlank(name) || isBlank(email) || isBlank(password)) {
            throw new InvalidInputException("Bitte alle Felder ausfüllen.");
        }
        String validName = validName(name);
        String validEmail = validEmail(email);
        checkNewPassword(password);

        if (userRepository.existsByEmail(validEmail)) {
            throw emailTaken();
        }
        return saveWithUniqueEmail(new User(validName, validEmail, passwordEncoder.encode(password)));
    }

    /**
     * Prüft die Anmeldedaten eines Benutzers.
     * @param email E-Mail-Adresse
     * @param password Klartext-Passwort
     * @return angemeldetes Konto
     */
    public User login(String email, String password) {
        if (isBlank(email) || isBlank(password)) {
            throw new InvalidInputException("Bitte alle Felder ausfüllen.");
        }

        User user = userRepository.findByEmail(normalizeEmail(email))
                .orElseThrow(AuthService::wrongCredentials);
        if (!passwordMatches(password, user)) {
            throw wrongCredentials();
        }
        checkNotLocked(user);

        user.setLastLoginAt(LocalDateTime.now());
        return userRepository.save(user);
    }

    /**
     * Lädt den aktuell angemeldeten Benutzer.
     * @param userId ID aus der Sitzung oder null
     * @return aktives Konto
     */
    public User getCurrentUser(Long userId) {
        if (userId == null) {
            throw notLoggedIn();
        }
        User user = userRepository.findById(userId).orElseThrow(AuthService::notLoggedIn);
        checkNotLocked(user);
        return user;
    }

    // ------------------------------------------------------------------
    // Eigenes Konto
    // ------------------------------------------------------------------

    /**
     * Ändert Name, E-Mail und Profilbild.
     * @param userId ID aus der Sitzung
     * @param name neuer Name
     * @param email neue E-Mail-Adresse
     * @param avatar neues Bild als Data-URL, leer = entfernen, null = nicht ändern
     * @return aktualisiertes Konto
     */
    public User updateProfile(Long userId, String name, String email, String avatar) {
        User user = getCurrentUser(userId);
        if (isBlank(name) || isBlank(email)) {
            throw new InvalidInputException("Name und E-Mail-Adresse sind Pflichtfelder.");
        }
        String validName = validName(name);
        String validEmail = validEmail(email);
        if (!validEmail.equals(user.getEmail()) && userRepository.existsByEmail(validEmail)) {
            throw emailTaken();
        }

        user.setName(validName);
        user.setEmail(validEmail);
        if (avatar != null) {
            user.setAvatar(avatar.isBlank() ? null : validAvatar(avatar));
        }
        return saveWithUniqueEmail(user);
    }

    /**
     * Ändert das Passwort. Das aktuelle Passwort muss stimmen.
     * @param userId ID aus der Sitzung
     * @param currentPassword aktuelles Passwort
     * @param newPassword neues Passwort
     */
    public void changePassword(Long userId, String currentPassword, String newPassword) {
        User user = getCurrentUser(userId);
        if (isBlank(currentPassword) || isBlank(newPassword)) {
            throw new InvalidInputException("Bitte alle Felder ausfüllen.");
        }
        if (!passwordMatches(currentPassword, user)) {
            throw new InvalidInputException("Aktuelles Passwort ist falsch.");
        }
        checkNewPassword(newPassword);

        user.setPasswordHash(passwordEncoder.encode(newPassword));
        userRepository.save(user);
    }

    /**
     * Löscht das eigene Konto. Der letzte Admin kann sich nicht löschen.
     * @param userId ID aus der Sitzung
     */
    public void deleteAccount(Long userId) {
        User user = getCurrentUser(userId);
        if (user.getRole() == Role.ADMIN && userRepository.countByRole(Role.ADMIN) <= 1) {
            throw new InvalidInputException("Der letzte Administrator kann nicht gelöscht werden.");
        }
        userRepository.delete(user);
    }

    // ------------------------------------------------------------------
    // Prüfungen
    // ------------------------------------------------------------------

    private static boolean isBlank(String value) {
        return value == null || value.isBlank();
    }

    private static String normalizeEmail(String email) {
        return email.trim().toLowerCase(Locale.ROOT);
    }

    private static String validName(String name) {
        String trimmed = name.trim();
        if (trimmed.length() > MAX_NAME_LENGTH) {
            throw new InvalidInputException("Der Name ist zu lang.");
        }
        return trimmed;
    }

    private static String validEmail(String email) {
        String normalized = normalizeEmail(email);
        if (normalized.length() > MAX_EMAIL_LENGTH || !EMAIL.matcher(normalized).matches()) {
            throw new InvalidInputException("Ungültige E-Mail-Adresse.");
        }
        return normalized;
    }

    private static void checkNewPassword(String password) {
        if (password.length() < MIN_PASSWORD_LENGTH) {
            throw new InvalidInputException("Das Passwort muss mindestens 8 Zeichen enthalten.");
        }
        if (isTooLong(password)) {
            throw new InvalidInputException("Das Passwort ist zu lang.");
        }
    }

    private static boolean isTooLong(String password) {
        return password.getBytes(StandardCharsets.UTF_8).length > MAX_PASSWORD_BYTES;
    }

    /** Vergleicht nur über bcrypt. Der gespeicherte Hash selbst ist kein gültiges Passwort. */
    private boolean passwordMatches(String password, User user) {
        return !isTooLong(password) && passwordEncoder.matches(password, user.getPasswordHash());
    }

    /** Erlaubt nur echte Bilddaten, damit kein HTML in die Seite gelangen kann. */
    private static String validAvatar(String avatar) {
        var prefix = AVATAR_PREFIX.matcher(avatar);
        if (avatar.length() > MAX_AVATAR_LENGTH || !prefix.lookingAt()
                || !BASE64.matcher(avatar.substring(prefix.end())).matches()) {
            throw new InvalidInputException("Das Profilbild ist ungültig oder zu groß.");
        }
        return avatar;
    }

    private static void checkNotLocked(User user) {
        if (user.getStatus() == UserStatus.LOCKED) {
            throw new AuthException("Dieses Konto ist gesperrt.", HttpStatus.FORBIDDEN);
        }
    }

    /** Speichert und meldet auch dann 409, wenn die E-Mail gleichzeitig vergeben wurde. */
    private User saveWithUniqueEmail(User user) {
        try {
            return userRepository.saveAndFlush(user);
        } catch (DataIntegrityViolationException e) {
            if (userRepository.existsByEmail(user.getEmail())) {
                throw emailTaken();
            }
            throw e;
        }
    }

    private static AuthException wrongCredentials() {
        return new AuthException("E-Mail oder Passwort falsch", HttpStatus.UNAUTHORIZED);
    }

    private static AuthException notLoggedIn() {
        return new AuthException("Nicht angemeldet.", HttpStatus.UNAUTHORIZED);
    }

    private static AuthException emailTaken() {
        return new AuthException("E-Mail ist bereits registriert", HttpStatus.CONFLICT);
    }
}
