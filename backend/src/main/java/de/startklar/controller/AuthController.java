package de.startklar.controller;

import de.startklar.model.User;
import de.startklar.repository.UserRepository;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    public static final String USER_ID = "USER_ID";

    public record RegisterRequest(String name, String email, String password) {}
    public record LoginRequest(String email, String password) {}
    public record UpdateProfileRequest(String name, String email, String avatar) {}
    public record ChangePasswordRequest(String currentPassword, String newPassword) {}

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public AuthController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest req, HttpSession session) {
        if (req.name() == null || req.name().isBlank()
                || req.email() == null || req.email().isBlank() || !req.email().contains("@")
                || req.password() == null || req.password().length() < 6) {
            return ResponseEntity.badRequest().body(Map.of("message", "Ungültige Registrierungsdaten"));
        }

        String normalizedEmail = req.email().trim().toLowerCase();
        if (userRepository.existsByEmail(normalizedEmail) || userRepository.existsByEmail(req.email().trim())) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("message", "E-Mail ist bereits registriert"));
        }

        User user = new User();
        user.setName(req.name().trim());
        user.setEmail(normalizedEmail);
        user.setPasswordHash(passwordEncoder.encode(req.password()));
        user.setCreatedAt(LocalDateTime.now());
        user.setLastLoginAt(LocalDateTime.now());

        User savedUser = userRepository.save(user);
        session.setAttribute(USER_ID, savedUser.getId());

        return ResponseEntity.status(HttpStatus.CREATED).body(toUserMap(savedUser));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest req, HttpSession session) {
        String rawEmail = req.email();
        String password = req.password();

        if (rawEmail == null || rawEmail.isBlank() || password == null || password.isBlank()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("message", "E-Mail oder Passwort falsch"));
        }

        String normalizedEmail = rawEmail.trim().toLowerCase();
        Optional<User> userOpt = userRepository.findByEmail(normalizedEmail);
        if (userOpt.isEmpty()) {
            userOpt = userRepository.findByEmail(rawEmail.trim());
        }

        if (userOpt.isPresent()) {
            User user = userOpt.get();
            String storedPassword = user.getPasswordHash();
            boolean matches = storedPassword != null && (
                    storedPassword.equals(password) ||
                    (storedPassword.startsWith("$2") && passwordEncoder.matches(password, storedPassword))
            );

            if (matches) {
                if (user.getStatus() != null && !"ACTIVE".equalsIgnoreCase(user.getStatus().name())) {
                    return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("message", "Dieses Konto ist gesperrt."));
                }
                user.setLastLoginAt(LocalDateTime.now());
                userRepository.save(user);
                session.setAttribute(USER_ID, user.getId());
                return ResponseEntity.ok(toUserMap(user));
            }
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("message", "E-Mail oder Passwort falsch"));
    }

    @GetMapping("/me")
    public ResponseEntity<?> me(HttpSession session) {
        Object idObj = session.getAttribute(USER_ID);
        if (idObj == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("message", "Nicht angemeldet"));
        }
        Long userId = (Long) idObj;
        return userRepository.findById(userId)
                .<ResponseEntity<?>>map(user -> ResponseEntity.ok(toUserMap(user)))
                .orElseGet(() -> ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("message", "Benutzer nicht gefunden")));
    }

    @PutMapping("/profile")
    public ResponseEntity<?> updateProfile(@RequestBody UpdateProfileRequest req, HttpSession session) {
        Object idObj = session.getAttribute(USER_ID);
        if (idObj == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("message", "Nicht angemeldet"));
        }

        Optional<User> userOpt = userRepository.findById((Long) idObj);
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("message", "Benutzer nicht gefunden"));
        }

        if (req.name() == null || req.name().isBlank()
                || req.email() == null || req.email().isBlank() || !req.email().contains("@")) {
            return ResponseEntity.badRequest().body(Map.of("message", "Bitte gültigen Namen und E-Mail eingeben."));
        }

        User user = userOpt.get();
        String newEmail = req.email().trim().toLowerCase();

        if (!newEmail.equalsIgnoreCase(user.getEmail()) && userRepository.existsByEmail(newEmail)) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("message", "Diese E-Mail-Adresse wird bereits verwendet."));
        }

        user.setName(req.name().trim());
        user.setEmail(newEmail);

        if (req.avatar() != null) {
            user.setAvatar(req.avatar().isBlank() ? null : req.avatar());
        }

        User savedUser = userRepository.save(user);
        return ResponseEntity.ok(toUserMap(savedUser));
    }

    @PutMapping("/password")
    public ResponseEntity<?> changePassword(@RequestBody ChangePasswordRequest req, HttpSession session) {
        Object idObj = session.getAttribute(USER_ID);
        if (idObj == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("message", "Nicht angemeldet"));
        }

        Optional<User> userOpt = userRepository.findById((Long) idObj);
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("message", "Benutzer nicht gefunden"));
        }

        if (req.currentPassword() == null || req.currentPassword().isBlank()
                || req.newPassword() == null || req.newPassword().length() < 6) {
            return ResponseEntity.badRequest().body(Map.of("message", "Das neue Passwort muss mindestens 6 Zeichen lang sein."));
        }

        User user = userOpt.get();
        String storedPassword = user.getPasswordHash();
        boolean matches = storedPassword != null && (
                storedPassword.equals(req.currentPassword()) ||
                (storedPassword.startsWith("$2") && passwordEncoder.matches(req.currentPassword(), storedPassword))
        );

        if (!matches) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("message", "Aktuelles Passwort ist falsch."));
        }

        user.setPasswordHash(passwordEncoder.encode(req.newPassword()));
        userRepository.save(user);
        return ResponseEntity.ok(Map.of("message", "Passwort erfolgreich geändert."));
    }

    @DeleteMapping("/account")
    public ResponseEntity<?> deleteAccount(HttpSession session) {
        Object idObj = session.getAttribute(USER_ID);
        if (idObj == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("message", "Nicht angemeldet"));
        }

        Long userId = (Long) idObj;
        Optional<User> userOpt = userRepository.findById(userId);
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("message", "Benutzer nicht gefunden"));
        }

        User user = userOpt.get();
        if (user.getRole() != null && "ADMIN".equalsIgnoreCase(user.getRole().name())) {
            long adminCount = userRepository.findAll().stream()
                    .filter(u -> u.getRole() != null && "ADMIN".equalsIgnoreCase(u.getRole().name()))
                    .count();
            if (adminCount <= 1) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                        .body(Map.of("message", "Der letzte Administrator kann nicht gelöscht werden."));
            }
        }

        userRepository.deleteById(userId);
        session.invalidate();
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout(HttpSession session) {
        session.invalidate();
        return ResponseEntity.noContent().build();
    }

    private Map<String, Object> toUserMap(User user) {
        Map<String, Object> map = new LinkedHashMap<>();
        map.put("id", user.getId());
        map.put("name", user.getName() != null ? user.getName() : "");
        map.put("email", user.getEmail());
        map.put("avatar", user.getAvatar() != null ? user.getAvatar() : "");
        map.put("role", user.getRole() != null ? user.getRole().name() : "USER");
        map.put("status", user.getStatus() != null ? user.getStatus().name() : "ACTIVE");
        map.put("createdAt", user.getCreatedAt() != null ? user.getCreatedAt().toString() : null);
        map.put("lastLoginAt", user.getLastLoginAt() != null ? user.getLastLoginAt().toString() : null);
        return map;
    }
}