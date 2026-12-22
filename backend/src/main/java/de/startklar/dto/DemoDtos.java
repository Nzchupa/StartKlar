package de.startklar.dto;

import de.startklar.model.Role;

/** JSON-Daten der Demo-Zugänge. */
public final class DemoDtos {

    private DemoDtos() {}

    /**
     * Ein Demo-Zugang für die Login-Seite.
     * @param name Anzeigename
     * @param email E-Mail-Adresse
     * @param password Klartext-Passwort, nur für Demo-Konten
     * @param role Rolle
     * @param locked true, wenn das Konto gesperrt ist
     */
    public record DemoAccount(String name, String email, String password, Role role, boolean locked) {}
}
