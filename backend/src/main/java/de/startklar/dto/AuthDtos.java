package de.startklar.dto;

import de.startklar.model.Role;
import de.startklar.model.User;
import de.startklar.model.UserStatus;
import java.time.LocalDateTime;

/** JSON-Daten der Authentifizierung und des eigenen Profils. */
public final class AuthDtos {

    private AuthDtos() {}

    /** Anfrage zur Registrierung. */
    public record RegisterRequest(
            String name,
            String email,
            String password) {}

    /** Anfrage zur Anmeldung. */
    public record LoginRequest(
            String email,
            String password) {}

    /** Neue Profildaten. avatar: null = nicht ändern, leer = Bild entfernen. */
    public record UpdateProfileRequest(
            String name,
            String email,
            String avatar) {}

    /** Anfrage zum Ändern des eigenen Passworts. */
    public record ChangePasswordRequest(
            String currentPassword,
            String newPassword) {}

    /** Einfache Bestätigung. */
    public record MessageResponse(String message) {}

    /** Benutzerdaten ohne Passwort und ohne Passwort-Hash. */
    public record UserResponse(
            Long id,
            String name,
            String email,
            String avatar,
            Role role,
            UserStatus status,
            LocalDateTime createdAt,
            LocalDateTime lastLoginAt) {

        /**
         * Wandelt ein Konto in die API-Antwort um.
         * @param user Konto
         * @return Antwort ohne sensible Daten
         */
        public static UserResponse from(User user) {
            return new UserResponse(user.getId(), user.getName(), user.getEmail(),
                    user.getAvatar() == null ? "" : user.getAvatar(),
                    user.getRole(), user.getStatus(), user.getCreatedAt(), user.getLastLoginAt());
        }
    }
}
