package de.startklar.dto;

import de.startklar.model.AuditArea;
import de.startklar.model.Role;
import de.startklar.model.UserStatus;
import java.time.LocalDateTime;
import java.util.List;

/**
 * JSON-Daten der Admin-Schnittstelle /api/admin/... (keine Geschäftslogik).
 *
 * <p>Die Feldnamen sind mit dem Frontend abgestimmt (Typen in frontend/js/admin-api.js,
 * Übersicht in frontend/ADMIN.md). Passwörter oder Planinhalte kommen hier nie vor (NFA-21).</p>
 *
 * @author Nazar Chuprii
 */
public final class AdminDtos {

    private AdminDtos() {}

    /**
     * Konto in der Benutzerverwaltung.
     * @param id ID
     * @param name Name
     * @param email E-Mail-Adresse
     * @param role Rolle
     * @param status Status (aktiv/gesperrt)
     * @param createdAt Zeitpunkt der Registrierung
     * @param lastLoginAt letzte Anmeldung oder null
     * @param planCount Anzahl der Pläne (nur die Zahl)
     */
    public record AdminUserResponse(Long id, String name, String email, Role role, UserStatus status,
                                    LocalDateTime createdAt, LocalDateTime lastLoginAt, long planCount) {}

    /**
     * Anfrage zum Sperren oder Entsperren.
     * @param status neuer Status
     */
    public record StatusRequest(UserStatus status) {}

    /**
     * Anfrage zum Ändern der Rolle.
     * @param role neue Rolle
     */
    public record RoleRequest(Role role) {}

    /**
     * Eintrag im Audit-Protokoll.
     * @param id ID
     * @param createdAt Zeitpunkt
     * @param adminName Name des Admins
     * @param area Bereich
     * @param action Beschreibung
     */
    public record AuditEntryResponse(Long id, LocalDateTime createdAt, String adminName, AuditArea area, String action) {}

    /**
     * Neue Benutzer je Tag bzw. Monat für das Diagramm.
     * @param labels Beschriftungen der Balken
     * @param values Anzahl je Balken
     */
    public record NewUsers(List<String> labels, List<Long> values) {}

    /**
     * Ein Schritt in der Auswertung „Wo hören Benutzer auf?“.
     * @param label Bezeichnung
     * @param value Anzahl
     */
    public record FunnelStep(String label, long value) {}

    /**
     * Anzahl der Pläne einer Branche.
     * @param industry Wert der Branche (z. B. GASTRONOMIE)
     * @param label Anzeigename
     * @param count Anzahl
     */
    public record IndustryCount(String industry, String label, long count) {}

    /**
     * Zusammengefasste Statistik für einen Zeitraum (FA-28).
     * @param range Zeitraum: "7", "30" oder "12m"
     * @param newUsers neue Benutzer je Tag bzw. Monat
     * @param newUsersTotal neue Benutzer im Zeitraum
     * @param newUsersPrevious neue Benutzer im Zeitraum davor
     * @param usersTotal Benutzer gesamt
     * @param adminsTotal davon Admins
     * @param newPlans Pläne (vorerst Gesamtzahl, da Pläne noch kein Erstellungsdatum haben)
     * @param newPlansPrevious Vergleichswert (vorerst 0 = kein Vergleich)
     * @param ratingAverage Ø Feedback-Bewertung (vorerst 0, Feedback folgt)
     * @param ratingCount Anzahl Bewertungen (vorerst 0)
     * @param funnel Auswertung der Pläne
     * @param plansByIndustry Pläne je Branche
     */
    public record StatsResponse(String range, NewUsers newUsers, long newUsersTotal, long newUsersPrevious,
                                long usersTotal, long adminsTotal, long newPlans, long newPlansPrevious,
                                double ratingAverage, long ratingCount, List<FunnelStep> funnel,
                                List<IndustryCount> plansByIndustry) {}
}
