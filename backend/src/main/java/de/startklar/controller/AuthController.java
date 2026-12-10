package de.startklar.controller;

import de.startklar.model.User;
import de.startklar.repository.UserRepository;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    public static final String USER_ID = "USER_ID";

    private final UserRepository userRepository;

    public AuthController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user, HttpSession session) {
        if (user.getEmail() == null || user.getPassword() == null || user.getEmail().isBlank() || user.getPassword().isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("message", "E-Mail und Passwort erforderlich"));
        }
        if (userRepository.existsByEmail(user.getEmail())) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("message", "E-Mail existiert bereits"));
        }
        User savedUser = userRepository.save(user);
        session.setAttribute(USER_ID, savedUser.getId());
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                "id", savedUser.getId(),
                "name", savedUser.getName() != null ? savedUser.getName() : "",
                "email", savedUser.getEmail(),
                "role", savedUser.getRole() != null ? savedUser.getRole().name() : "USER",
                "status", savedUser.getStatus() != null ? savedUser.getStatus().name() : "ACTIVE"
        ));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials, HttpSession session) {
        String email = credentials.get("email");
        String password = credentials.get("password");

        Optional<User> userOpt = userRepository.findByEmail(email);
        if (userOpt.isPresent() && userOpt.get().getPassword().equals(password)) {
            User user = userOpt.get();
            session.setAttribute(USER_ID, user.getId());
            return ResponseEntity.ok(Map.of(
                    "id", user.getId(),
                    "name", user.getName() != null ? user.getName() : "",
                    "email", user.getEmail(),
                    "role", user.getRole() != null ? user.getRole().name() : "USER",
                    "status", user.getStatus() != null ? user.getStatus().name() : "ACTIVE"
            ));
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("message", "Ungültige Anmeldedaten"));
    }

    @GetMapping("/me")
    public ResponseEntity<?> me(HttpSession session) {
        Object idObj = session.getAttribute(USER_ID);
        if (idObj == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("message", "Nicht angemeldet"));
        }
        Long userId = (Long) idObj;
        return userRepository.findById(userId)
                .<ResponseEntity<?>>map(user -> ResponseEntity.ok(Map.of(
                        "id", user.getId(),
                        "name", user.getName() != null ? user.getName() : "",
                        "email", user.getEmail(),
                        "role", user.getRole() != null ? user.getRole().name() : "USER",
                        "status", user.getStatus() != null ? user.getStatus().name() : "ACTIVE"
                )))
                .orElseGet(() -> ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("message", "Benutzer nicht gefunden")));
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpSession session) {
        session.invalidate();
        return ResponseEntity.ok(Map.of("message", "Logout erfolgreich"));
    }
}