package de.startklar.service;

import de.startklar.dto.AdminDtos.AuditEntryResponse;
import de.startklar.model.AuditArea;
import de.startklar.model.AuditLogEntry;
import de.startklar.repository.AuditLogRepository;
import java.util.List;
import java.util.Locale;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Schreibt und liest das Audit-Protokoll (FA-33).
 *
 * <p>Jede erfolgreiche Admin-Aktion ruft {@link #log(String, AuditArea, String)} auf.
 * Einträge werden nie geändert oder gelöscht.</p>
 *
 * @author Nazar Chuprii
 */
@Service
@Transactional
public class AuditService {

    private final AuditLogRepository repository;

    /**
     * Erstellt den Service.
     * @param repository Speicher für Protokolleinträge
     */
    public AuditService(AuditLogRepository repository) {
        this.repository = repository;
    }

    /**
     * Speichert einen neuen Eintrag. Zu lange Beschreibungen werden gekürzt.
     * @param adminName Name des Admins oder "System"
     * @param area Bereich
     * @param action kurze Beschreibung ohne sensible Daten (NFA-22)
     */
    public void log(String adminName, AuditArea area, String action) {
        String text = action.length() > AuditLogEntry.MAX_ACTION_LENGTH
                ? action.substring(0, AuditLogEntry.MAX_ACTION_LENGTH)
                : action;
        repository.save(new AuditLogEntry(adminName, area, text));
    }

    /**
     * Einträge, neueste zuerst, optional gefiltert.
     * @param search Suchtext in Aktion oder Admin-Name (darf leer sein)
     * @param area Bereich oder null für alle
     * @return passende Einträge
     */
    @Transactional(readOnly = true)
    public List<AuditEntryResponse> entries(String search, AuditArea area) {
        String query = search == null ? "" : search.trim().toLowerCase(Locale.ROOT);
        return repository.findAllByOrderByCreatedAtDescIdDesc().stream()
                .filter(e -> area == null || e.getArea() == area)
                .filter(e -> query.isEmpty()
                        || (e.getAction() + " " + e.getAdminName()).toLowerCase(Locale.ROOT).contains(query))
                .map(e -> new AuditEntryResponse(e.getId(), e.getCreatedAt(), e.getAdminName(), e.getArea(), e.getAction()))
                .toList();
    }
}
