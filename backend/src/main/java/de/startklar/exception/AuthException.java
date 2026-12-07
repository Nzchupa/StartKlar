package de.startklar.exception;

import org.springframework.http.HttpStatus;

/** Fehler bei der Authentifizierung. */
public class AuthException extends RuntimeException {

    private final HttpStatus status;

    /**
     * Erstellt einen Authentifizierungsfehler.
     * @param message Fehlermeldung
     * @param status HTTP-Status
     */
    public AuthException(String message, HttpStatus status) {
        super(message);
        this.status = status;
    }

    /**
     * Liefert den HTTP-Status.
     * @return HTTP-Status
     */
    public HttpStatus getStatus() {
        return status;
    }
}