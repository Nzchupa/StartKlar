package de.startklar.controller;

import de.startklar.dto.AuthDtos.ChangePasswordRequest;
import de.startklar.dto.AuthDtos.LoginRequest;
import de.startklar.dto.AuthDtos.MessageResponse;
import de.startklar.dto.AuthDtos.RegisterRequest;
import de.startklar.dto.AuthDtos.UpdateProfileRequest;
import de.startklar.dto.AuthDtos.UserResponse;
import de.startklar.model.User;
import de.startklar.service.AuthService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

/**
 * REST-Endpunkte für Registrierung, Anmeldung und das eigene Konto.
 *
 * <p>Der Controller kümmert sich nur um HTTP und die Sitzung. Alle Regeln stehen im
 * {@link AuthService}; Fehler wandelt der GlobalExceptionHandler in JSON-Antworten um.</p>
 */
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    /** Name des Sitzungsattributs mit der ID des angemeldeten Kontos. */
    public static final String USER_ID = "USER_ID";

    private final AuthService authService;

    /**
     * Erstellt den Controller.
     * @param authService Geschäftslogik der Authentifizierung
     */
    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    /**
     * Legt ein Konto an. Danach muss man sich separat anmelden.
     * @param request Name, E-Mail und Passwort
     * @return neues Konto
     */
    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public UserResponse register(@RequestBody RegisterRequest request) {
        return UserResponse.from(authService.register(request.name(), request.email(), request.password()));
    }

    /**
     * Meldet einen Benutzer an und merkt sich das Konto in der Sitzung.
     * @param request E-Mail und Passwort
     * @param http aktuelle Anfrage
     * @return angemeldetes Konto
     */
    @PostMapping("/login")
    public UserResponse login(@RequestBody LoginRequest request, HttpServletRequest http) {
        User user = authService.login(request.email(), request.password());
        http.getSession(true);
        // Neue Sitzungs-ID nach der Anmeldung: eine vorher bekannte ID ist danach wertlos
        http.changeSessionId();
        http.getSession().setAttribute(USER_ID, user.getId());
        return UserResponse.from(user);
    }

    /**
     * Beendet die Sitzung.
     * @param session aktuelle Sitzung
     */
    @PostMapping("/logout")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void logout(HttpSession session) {
        session.invalidate();
    }

    /**
     * Liefert das angemeldete Konto.
     * @param session aktuelle Sitzung
     * @return eigenes Konto
     */
    @GetMapping("/me")
    public UserResponse me(HttpSession session) {
        return UserResponse.from(authService.getCurrentUser(userId(session)));
    }

    /**
     * Ändert Name, E-Mail und Profilbild des eigenen Kontos.
     * @param request neue Daten
     * @param session aktuelle Sitzung
     * @return aktualisiertes Konto
     */
    @PutMapping("/profile")
    public UserResponse updateProfile(@RequestBody UpdateProfileRequest request, HttpSession session) {
        return UserResponse.from(authService.updateProfile(
                userId(session), request.name(), request.email(), request.avatar()));
    }

    /**
     * Ändert das eigene Passwort.
     * @param request aktuelles und neues Passwort
     * @param session aktuelle Sitzung
     * @return Bestätigung
     */
    @PutMapping("/password")
    public MessageResponse changePassword(@RequestBody ChangePasswordRequest request, HttpSession session) {
        authService.changePassword(userId(session), request.currentPassword(), request.newPassword());
        return new MessageResponse("Passwort erfolgreich geändert.");
    }

    /**
     * Löscht das eigene Konto und beendet die Sitzung.
     * @param session aktuelle Sitzung
     */
    @DeleteMapping("/account")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteAccount(HttpSession session) {
        authService.deleteAccount(userId(session));
        session.invalidate();
    }

    private static Long userId(HttpSession session) {
        return (Long) session.getAttribute(USER_ID);
    }
}
