package de.startklar.controller;

import de.startklar.dto.AuthDtos.*;
import de.startklar.model.User;
import de.startklar.service.AuthService;
import de.startklar.exception.AuthException;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

/** REST-Endpunkte zur Authentifizierung. */
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    /** Name des Session-Attributs mit der ID des angemeldeten Kontos (wird auch vom AdminController gelesen). */
    public static final String USER_ID = "userId";

    private final AuthService service;

    /** Erstellt den Authentifizierungscontroller. */
    public AuthController(AuthService service) {
        this.service = service;
    }

    /** Registriert einen neuen Benutzer. */
    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public UserResponse register(@RequestBody RegisterRequest r) {

        User user = service.register(
                r.name(), r.email(), r.password());

        return toResponse(user);
    }

    /** Meldet einen Benutzer an. */
    @PostMapping("/login")
    public UserResponse login(
            @RequestBody LoginRequest r,
            HttpServletRequest request) {

        User user = service.login(
                r.email(), r.password());

        HttpSession oldSession = request.getSession(false);

        if (oldSession != null) {
            oldSession.invalidate();
        }

        HttpSession session = request.getSession(true);
        session.setAttribute(USER_ID, user.getId());

        return toResponse(user);
    }

    /** Beendet die aktuelle Sitzung. */
    @PostMapping("/logout")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void logout(HttpServletRequest request) {

        HttpSession session = request.getSession(false);

        if (session != null) {
            session.invalidate();
        }
    }

    /** Liefert den aktuell angemeldeten Benutzer. */
    @GetMapping("/me")
    public UserResponse me(HttpServletRequest request) {

        HttpSession session = request.getSession(false);

        if (session == null
                || session.getAttribute(USER_ID) == null) {
            throw new AuthException(
                    "Nicht angemeldet.",
                    HttpStatus.UNAUTHORIZED);
        }

        Long userId = (Long) session.getAttribute(USER_ID);

        try {
            User user = service.getCurrentUser(userId);
            return toResponse(user);

        } catch (AuthException e) {

            if (e.getStatus() == HttpStatus.FORBIDDEN) {
                session.invalidate();
            }

            throw e;
        }
    }

    /** Erstellt Benutzerdaten ohne Passwort. */
    private UserResponse toResponse(User user) {
        return new UserResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getRole());
    }
}