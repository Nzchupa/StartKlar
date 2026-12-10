package de.startklar.repository;

import de.startklar.model.AuditLogEntry;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

/**
 * Speichert und lädt Einträge des Audit-Protokolls.
 *
 * @author Nazar Chuprii
 */
public interface AuditLogRepository extends JpaRepository<AuditLogEntry, Long> {

    /**
     * Alle Einträge, neueste zuerst.
     * @return Einträge
     */
    List<AuditLogEntry> findAllByOrderByCreatedAtDescIdDesc();
}
