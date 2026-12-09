package de.startklar.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

/**
 * Ein Eintrag im Audit-Protokoll: welcher Admin wann was getan hat (FA-33).
 *
 * <p>Einträge werden nur angelegt, nie geändert – deshalb gibt es keine Setter.
 * In {@code action} stehen nur kurze Beschreibungen ohne Passwörter, Planinhalte
 * oder Nachrichtentexte (NFA-22).</p>
 *
 * @author Nazar Chuprii
 */
@Entity
@Table(name = "audit_log")
public class AuditLogEntry {

    /** Maximale Länge der Beschreibung. */
    public static final int MAX_ACTION_LENGTH = 500;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    /** Name des Admins (bleibt erhalten, auch wenn das Konto später gelöscht wird). */
    @Column(nullable = false, length = 200)
    private String adminName;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private AuditArea area;

    @Column(nullable = false, length = MAX_ACTION_LENGTH)
    private String action;

    /** Für JPA. */
    protected AuditLogEntry() {}

    /**
     * Erstellt einen neuen Protokolleintrag mit dem aktuellen Zeitpunkt.
     * @param adminName Name des handelnden Admins (oder "System")
     * @param area Bereich der Aktion
     * @param action kurze Beschreibung der Aktion
     */
    public AuditLogEntry(String adminName, AuditArea area, String action) {
        this.adminName = adminName;
        this.area = area;
        this.action = action;
    }

    /** @return ID */
    public Long getId() { return id; }

    /** @return Zeitpunkt der Aktion */
    public LocalDateTime getCreatedAt() { return createdAt; }

    /** @return Name des Admins */
    public String getAdminName() { return adminName; }

    /** @return Bereich */
    public AuditArea getArea() { return area; }

    /** @return Beschreibung */
    public String getAction() { return action; }
}
