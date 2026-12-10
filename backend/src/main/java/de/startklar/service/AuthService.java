package de.startklar.service;

import de.startklar.model.User;
import de.startklar.model.UserStatus;
import de.startklar.repository.UserRepository;
import de.startklar.exception.AuthException;
import de.startklar.exception.InvalidInputException;

import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.dao.DataIntegrityViolationException;

import java.time.LocalDateTime;
import java.util.Locale;
import java.nio.charset.StandardCharsets;

/** Verwaltet Registrierung und Anmeldung. */
@Service
public class AuthService {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();

    /** Erstellt den Authentifizierungsservice. */
    public AuthService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    /** Registriert einen neuen Benutzer. */
    public User register(String name, String email, String password) {

        if (name == null || name.isBlank()
                || email == null || email.isBlank()
                || password == null || password.isBlank()) {
            throw new InvalidInputException(
                    "Bitte alle Felder ausfüllen.");
        }

        email = email.trim().toLowerCase(Locale.ROOT);

        if (!email.matches("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$")
                || email.length() > 255) {
            throw new InvalidInputException(
                    "Ungültige E-Mail-Adresse.");
        }

        if (name.trim().length() > 200) {
            throw new InvalidInputException(
                    "Der Name ist zu lang.");
        }

        if (password.length() < 8) {
            throw new InvalidInputException(
                    "Das Passwort muss mindestens 8 Zeichen enthalten.");
        }

        if (password.getBytes(StandardCharsets.UTF_8).length > 72) {
            throw new InvalidInputException(
                    "Das Passwort ist zu lang.");
        }

        if (userRepository.existsByEmail(email)) {
            throw new AuthException(
                    "E-Mail ist bereits registriert",
                    HttpStatus.CONFLICT);
        }

        String passwordHash = passwordEncoder.encode(password);

        User user = new User(name.trim(), email, passwordHash);

        try {
            return userRepository.saveAndFlush(user);
        } catch (DataIntegrityViolationException e) {
            if (userRepository.existsByEmail(email)) {
                throw new AuthException(
                        "E-Mail ist bereits registriert",
                        HttpStatus.CONFLICT);
            }
            throw e;
        }
    }

    /** Prüft die Anmeldedaten eines Benutzers. */
    public User login(String email, String password) {

        if (email == null || password == null
                || email.isBlank() || password.isBlank()) {
            throw new InvalidInputException(
                    "Bitte alle Felder ausfüllen.");
        }

        email = email.trim().toLowerCase(Locale.ROOT);

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new AuthException(
                        "E-Mail oder Passwort falsch",
                        HttpStatus.UNAUTHORIZED));

        if (password.getBytes(StandardCharsets.UTF_8).length > 72
                || !passwordEncoder.matches(
                        password, user.getPasswordHash())) {
            throw new AuthException(
                    "E-Mail oder Passwort falsch",
                    HttpStatus.UNAUTHORIZED);
        }

        if (user.getStatus() == UserStatus.LOCKED) {
            throw new AuthException(
                    "Dieses Konto ist gesperrt.",
                    HttpStatus.FORBIDDEN);
        }

        user.setLastLoginAt(LocalDateTime.now());

        return userRepository.save(user);
    }

    /** Lädt den aktuell angemeldeten Benutzer. */
    public User getCurrentUser(Long userId) {

        if (userId == null) {
            throw new AuthException(
                    "Nicht angemeldet.",
                    HttpStatus.UNAUTHORIZED);
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new AuthException(
                        "Nicht angemeldet.",
                        HttpStatus.UNAUTHORIZED));

        if (user.getStatus() == UserStatus.LOCKED) {
            throw new AuthException(
                    "Dieses Konto ist gesperrt.",
                    HttpStatus.FORBIDDEN);
        }

        return user;
    }
}