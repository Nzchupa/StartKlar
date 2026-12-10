package de.startklar.controller;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import de.startklar.model.AuditArea;
import de.startklar.model.AuditLogEntry;
import de.startklar.model.Role;
import de.startklar.model.User;
import de.startklar.model.UserStatus;
import de.startklar.repository.AuditLogRepository;
import de.startklar.repository.UserRepository;
import java.util.UUID;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockHttpSession;
import org.springframework.test.web.servlet.MockMvc;

/**
 * Prüft die Admin-Schnittstelle /api/admin/...: Zugriffsschutz (NFA-20), Regeln für
 * eigenes Konto, Sperren, Rollen, Löschen, Audit-Protokoll und Statistik.
 *
 * <p>Konten werden direkt im Repository angelegt; die Anmeldung wird über eine
 * Test-Sitzung mit dem Attribut {@link AuthController#USER_ID} nachgestellt.</p>
 *
 * @author Nazar Chuprii
 */
@SpringBootTest
@AutoConfigureMockMvc
class AdminControllerTest {

    @Autowired MockMvc mvc;
    @Autowired UserRepository userRepository;
    @Autowired AuditLogRepository auditLogRepository;

    /** Legt ein Konto mit zufälliger E-Mail und der gewünschten Rolle an. */
    private User createUser(Role role) {
        User user = new User("Test " + role, UUID.randomUUID() + "@startklar.de", "kein-echter-hash");
        user.setRole(role);
        return userRepository.save(user);
    }

    /** Test-Sitzung, als wäre das Konto angemeldet. */
    private MockHttpSession loggedIn(User user) {
        MockHttpSession session = new MockHttpSession();
        session.setAttribute(AuthController.USER_ID, user.getId());
        return session;
    }

    /** Ohne Anmeldung: 401. */
    @Test
    void guestIsRejected() throws Exception {
        mvc.perform(get("/api/admin/users"))
            .andExpect(status().isUnauthorized())
            .andExpect(jsonPath("$.message").exists());
    }

    /** Angemeldet als Nutzer: 403. */
    @Test
    void normalUserIsRejected() throws Exception {
        User user = createUser(Role.USER);
        mvc.perform(get("/api/admin/users").session(loggedIn(user)))
            .andExpect(status().isForbidden())
            .andExpect(jsonPath("$.message").value("Dafür sind Admin-Rechte nötig."));
    }

    /** Gesperrter Admin: 403. */
    @Test
    void lockedAdminIsRejected() throws Exception {
        User admin = createUser(Role.ADMIN);
        admin.setStatus(UserStatus.LOCKED);
        userRepository.save(admin);
        mvc.perform(get("/api/admin/users").session(loggedIn(admin)))
            .andExpect(status().isForbidden());
    }

    /** Admin sieht Konten, aber nie den Passwort-Hash. */
    @Test
    void adminSeesUsersWithoutPasswordHash() throws Exception {
        User admin = createUser(Role.ADMIN);
        mvc.perform(get("/api/admin/users").param("search", admin.getEmail()).session(loggedIn(admin)))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].email").value(admin.getEmail()))
            .andExpect(jsonPath("$[0].role").value("ADMIN"))
            .andExpect(jsonPath("$[0].status").value("ACTIVE"))
            .andExpect(jsonPath("$[0].passwordHash").doesNotExist());
    }

    /** Sperren und Entsperren eines anderen Kontos, mit Eintrag im Audit-Protokoll. */
    @Test
    void adminCanLockAndUnlockUser() throws Exception {
        User admin = createUser(Role.ADMIN);
        User user = createUser(Role.USER);

        mvc.perform(put("/api/admin/users/" + user.getId() + "/status").session(loggedIn(admin))
                .contentType(MediaType.APPLICATION_JSON).content("{\"status\":\"LOCKED\"}"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.status").value("LOCKED"));
        assertEquals(UserStatus.LOCKED, userRepository.findById(user.getId()).orElseThrow().getStatus());

        AuditLogEntry latest = auditLogRepository.findAllByOrderByCreatedAtDescIdDesc().get(0);
        assertEquals(AuditArea.USERS, latest.getArea());
        assertTrue(latest.getAction().contains(user.getEmail()));

        mvc.perform(put("/api/admin/users/" + user.getId() + "/status").session(loggedIn(admin))
                .contentType(MediaType.APPLICATION_JSON).content("{\"status\":\"ACTIVE\"}"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.status").value("ACTIVE"));
    }

    /** Das eigene Konto kann nicht gesperrt werden: 400. */
    @Test
    void adminCannotLockOwnAccount() throws Exception {
        User admin = createUser(Role.ADMIN);
        mvc.perform(put("/api/admin/users/" + admin.getId() + "/status").session(loggedIn(admin))
                .contentType(MediaType.APPLICATION_JSON).content("{\"status\":\"LOCKED\"}"))
            .andExpect(status().isBadRequest())
            .andExpect(jsonPath("$.message").value("Das eigene Konto kann nicht gesperrt werden."));
    }

    /** Ein Nutzer wird zum Admin; das Protokoll enthält die Änderung. */
    @Test
    void adminCanPromoteUser() throws Exception {
        User admin = createUser(Role.ADMIN);
        User user = createUser(Role.USER);

        mvc.perform(put("/api/admin/users/" + user.getId() + "/role").session(loggedIn(admin))
                .contentType(MediaType.APPLICATION_JSON).content("{\"role\":\"ADMIN\"}"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.role").value("ADMIN"));

        mvc.perform(get("/api/admin/audit").param("area", "ROLES").param("search", user.getEmail()).session(loggedIn(admin)))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].area").value("ROLES"))
            .andExpect(jsonPath("$[0].adminName").value(admin.getName()));
    }

    /** Die eigene Rolle kann nicht geändert werden: 400. */
    @Test
    void adminCannotChangeOwnRole() throws Exception {
        User admin = createUser(Role.ADMIN);
        mvc.perform(put("/api/admin/users/" + admin.getId() + "/role").session(loggedIn(admin))
                .contentType(MediaType.APPLICATION_JSON).content("{\"role\":\"USER\"}"))
            .andExpect(status().isBadRequest());
    }

    /** Unbekannte Rolle im JSON: 400. */
    @Test
    void unknownRoleIsRejected() throws Exception {
        User admin = createUser(Role.ADMIN);
        User user = createUser(Role.USER);
        mvc.perform(put("/api/admin/users/" + user.getId() + "/role").session(loggedIn(admin))
                .contentType(MediaType.APPLICATION_JSON).content("{\"role\":\"SUPERUSER\"}"))
            .andExpect(status().isBadRequest());
    }

    /** Konto löschen: 204, danach ist es weg; unbekanntes Konto: 404. */
    @Test
    void adminCanDeleteUser() throws Exception {
        User admin = createUser(Role.ADMIN);
        User user = createUser(Role.USER);

        mvc.perform(delete("/api/admin/users/" + user.getId()).session(loggedIn(admin)))
            .andExpect(status().isNoContent());
        assertTrue(userRepository.findById(user.getId()).isEmpty());

        mvc.perform(delete("/api/admin/users/" + user.getId()).session(loggedIn(admin)))
            .andExpect(status().isNotFound());
    }

    /** Das eigene Konto kann hier nicht gelöscht werden: 400. */
    @Test
    void adminCannotDeleteOwnAccount() throws Exception {
        User admin = createUser(Role.ADMIN);
        mvc.perform(delete("/api/admin/users/" + admin.getId()).session(loggedIn(admin)))
            .andExpect(status().isBadRequest());
    }

    /** Statistik: 30 Tage = 30 Balken, 12 Monate = 12 Balken, unbekannter Zeitraum = 400. */
    @Test
    void statsReturnSummary() throws Exception {
        User admin = createUser(Role.ADMIN);

        mvc.perform(get("/api/admin/stats").param("range", "30").session(loggedIn(admin)))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.range").value("30"))
            .andExpect(jsonPath("$.newUsers.labels.length()").value(30))
            .andExpect(jsonPath("$.newUsers.values.length()").value(30))
            .andExpect(jsonPath("$.usersTotal").isNumber())
            .andExpect(jsonPath("$.funnel").isArray())
            .andExpect(jsonPath("$.plansByIndustry.length()").value(5));

        mvc.perform(get("/api/admin/stats").param("range", "12m").session(loggedIn(admin)))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.newUsers.values.length()").value(12));

        mvc.perform(get("/api/admin/stats").param("range", "5").session(loggedIn(admin)))
            .andExpect(status().isBadRequest());
    }
}
