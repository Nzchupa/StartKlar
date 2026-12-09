package de.startklar.model;

/**
 * Bereich einer Admin-Aktion im Audit-Protokoll (FA-33).
 *
 * @author Nazar Chuprii
 */
public enum AuditArea {
    /** Konten sperren, entsperren, löschen */
    USERS,
    /** Rollen ändern */
    ROLES,
    /** Supportanfragen */
    SUPPORT,
    /** Feedback */
    FEEDBACK,
    /** Branchen und Hilfetexte */
    CONTENT
}
