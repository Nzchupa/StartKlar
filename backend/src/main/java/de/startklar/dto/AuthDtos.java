package de.startklar.dto;

import de.startklar.model.Role;

/** JSON-Daten der Authentifizierung. */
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

    /** Benutzerdaten ohne Passwort. */
    public record UserResponse(
            Long id,
            String name,
            String email,
            Role role) {}
}