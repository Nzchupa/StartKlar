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

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public AuthController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user, HttpSession session) {
        if (user.getName() == null || user.getName().isBlank()
                || user.getEmail() == null || user.getEmail().isBlank() || !user.getEmail().contains("@")
                || user.getPassword() == null || user.getPassword().length() < 6) {
            return ResponseEntity.badRequest().body(Map.of("message", "Ungültige Registrierungsdaten"));
        }

        String normalizedEmail = user.getEmail().trim().toLowerCase();
        if (userRepository.existsByEmail(normalizedEmail) || userRepository.existsByEmail(user.getEmail().trim())) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("message", "E-Mail ist bereits registriert"));
        }

        user.setEmail(normalizedEmail);
        user.setName(user.getName().trim());
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        if (user.getCreatedAt() == null) {
            user.setCreatedAt(LocalDateTime.now());
        }
        user.setLastLoginAt(LocalDateTime.now());

        User savedUser = userRepository.save(user);
        session.setAttribute(USER_ID, savedUser.getId());

        return ResponseEntity.status(HttpStatus.CREATED).body(toUserMap(savedUser));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials, HttpSession session) {
        String rawEmail = credentials.get("email");
        String password = credentials.get("password");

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
            String storedPassword = user.getPassword();
            boolean matches = storedPassword != null && (
                    storedPassword.equals(password) ||
                    (storedPassword.startsWith("$2") && passwordEncoder.matches(password, storedPassword))
            );

            if (matches) {
                if (user.getStatus() != null && !"ACTIVE".equalsIgnoreCase(user.getStatus().name())) {
                    return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("message", "Konto ist gesperrt"));
                }
                user.setLastLoginAt(LocalDateTime.now());
                userRepository.save(user);
                session.setAttribute(USER_ID, user.getId());
                return ResponseEntity.ok(toUserMap(user));
            }
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("message", "E-Mail oder Passwort falsch"));
    }

    @GetMapping({"/me", "/session"})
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

    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpSession session) {
        session.invalidate();
        return ResponseEntity.ok(Map.of("message", "Logout erfolgreich"));
    }

    private Map<String, Object> toUserMap(User user) {
        Map<String, Object> map = new LinkedHashMap<>();
        map.put("id", user.getId());
        map.put("name", user.getName() != null ? user.getName() : "");
        map.put("email", user.getEmail());
        map.put("role", user.getRole() != null ? user.getRole().name() : "USER");
        map.put("status", user.getStatus() != null ? user.getStatus().name() : "ACTIVE");
        map.put("createdAt", user.getCreatedAt() != null ? user.getCreatedAt().toString() : null);
        map.put("lastLoginAt", user.getLastLoginAt() != null ? user.getLastLoginAt().toString() : null);
        return map;
    }
}