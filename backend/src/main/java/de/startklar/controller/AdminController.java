package de.startklar.controller;

import de.startklar.dto.AdminDtos.*;
import de.startklar.model.AuditArea;
import de.startklar.model.Role;
import de.startklar.model.User;
import de.startklar.model.UserStatus;
import de.startklar.service.AdminService;
import de.startklar.service.AuditService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

/**
 * REST-Endpunkte des Admin-Bereichs.
 *
 * <p>Jeder Endpunkt prüft zuerst, ob ein aktiver Admin angemeldet ist (NFA-20):
 * ohne Anmeldung 401, angemeldet ohne Admin-Rolle oder gesperrt 403.
 * Fehlertexte kommen über den GlobalExceptionHandler als {@code {"message": "..."}}.</p>
 *
 * <p>Noch nicht umgesetzt (folgt): Support, Feedback, Branchen und Hilfetexte.
 * Übersicht aller geplanten Endpunkte: frontend/ADMIN.md.</p>
 *
 * @author Nazar Chuprii
 */
@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AdminService adminService;
    private final AuditService auditService;

    /**
     * Erstellt den Controller.
     * @param adminService Logik des Admin-Bereichs
     * @param auditService Audit-Protokoll
     */
    public AdminController(AdminService adminService, AuditService auditService) {
        this.adminService = adminService;
        this.auditService = auditService;
    }

    /**
     * Konten mit optionaler Suche und Filtern (FA-23).
     * @param search Suchtext in Name oder E-Mail
     * @param role Rolle (USER, ADMIN)
     * @param status Status (ACTIVE, LOCKED)
     * @param request für die Sitzung
     * @return Konten
     */
    @GetMapping("/users")
    public List<AdminUserResponse> users(@RequestParam(name = "search", required = false) String search,
                                         @RequestParam(name = "role", required = false) Role role,
                                         @RequestParam(name = "status", required = false) UserStatus status,
                                         HttpServletRequest request) {
        currentAdmin(request);
        return adminService.users(search, role, status);
    }

    /**
     * Konto sperren oder entsperren (FA-24).
     * @param id Konto
     * @param body neuer Status
     * @param request für die Sitzung
     * @return aktualisiertes Konto
     */
    @PutMapping("/users/{id}/status")
    public AdminUserResponse status(@PathVariable("id") Long id, @RequestBody StatusRequest body,
                                    HttpServletRequest request) {
        return adminService.setStatus(currentAdmin(request), id, body.status());
    }

    /**
     * Rolle eines Kontos ändern (FA-27).
     * @param id Konto
     * @param body neue Rolle
     * @param request für die Sitzung
     * @return aktualisiertes Konto
     */
    @PutMapping("/users/{id}/role")
    public AdminUserResponse role(@PathVariable("id") Long id, @RequestBody RoleRequest body,
                                  HttpServletRequest request) {
        return adminService.setRole(currentAdmin(request), id, body.role());
    }

    /**
     * Konto endgültig löschen (FA-24). Antwort 204 ohne Inhalt.
     * @param id Konto
     * @param request für die Sitzung
     */
    @DeleteMapping("/users/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable("id") Long id, HttpServletRequest request) {
        adminService.deleteUser(currentAdmin(request), id);
    }

    /**
     * Zusammengefasste Statistik (FA-28).
     * @param range Zeitraum: 7, 30 oder 12m
     * @param request für die Sitzung
     * @return Statistik
     */
    @GetMapping("/stats")
    public StatsResponse stats(@RequestParam(name = "range", defaultValue = "30") String range,
                               HttpServletRequest request) {
        currentAdmin(request);
        return adminService.stats(range);
    }

    /**
     * Audit-Protokoll, neueste Einträge zuerst (FA-33).
     * @param search Suchtext
     * @param area Bereich
     * @param request für die Sitzung
     * @return Einträge
     */
    @GetMapping("/audit")
    public List<AuditEntryResponse> audit(@RequestParam(name = "search", required = false) String search,
                                          @RequestParam(name = "area", required = false) AuditArea area,
                                          HttpServletRequest request) {
        currentAdmin(request);
        return auditService.entries(search, area);
    }

    /** Liest das angemeldete Konto aus der Sitzung und prüft die Admin-Rolle (NFA-20). */
    private User currentAdmin(HttpServletRequest request) {
        HttpSession session = request.getSession(false);
        Long userId = session == null ? null : (Long) session.getAttribute(AuthController.USER_ID);
        return adminService.requireAdmin(userId);
    }
}
