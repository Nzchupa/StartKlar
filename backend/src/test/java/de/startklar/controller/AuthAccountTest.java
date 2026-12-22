package de.startklar.controller;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import de.startklar.model.Role;
import de.startklar.model.User;
import de.startklar.repository.UserRepository;
import de.startklar.service.AuthService;
import java.util.UUID;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockHttpSession;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.ResultActions;
import org.springframework.test.web.servlet.request.MockHttpServletRequestBuilder;
import org.springframework.transaction.annotation.Transactional;

/** Prüft Passwortregeln und das eigene Konto (Profil, Passwort, Löschen). Jeder Test wird zurückgerollt. */
@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class AuthAccountTest {

    private static final String PASSWORD = "Test1234!";

    @Autowired MockMvc mvc;
    @Autowired UserRepository userRepository;
    @Autowired AuthService authService;

    private User user;
    private MockHttpSession session;

    @BeforeEach
    void createAccount() {
        user = authService.register("Test Nutzer", UUID.randomUUID() + "@startklar.de", PASSWORD);
        session = new MockHttpSession();
        session.setAttribute(AuthController.USER_ID, user.getId());
    }

    private ResultActions send(MockHttpServletRequestBuilder request, String json) throws Exception {
        return mvc.perform(request.session(session).contentType(MediaType.APPLICATION_JSON).content(json));
    }

    private ResultActions login(String password) throws Exception {
        return send(post("/api/auth/login"),
                "{\"email\":\"%s\",\"password\":\"%s\"}".formatted(user.getEmail(), password));
    }

    /** Der Hash aus der Datenbank darf kein gültiges Passwort sein. */
    @Test
    void hashIsNotAPassword() throws Exception {
        login(user.getPasswordHash()).andExpect(status().isUnauthorized());
        send(put("/api/auth/password"), "{\"currentPassword\":\"%s\",\"newPassword\":\"Neu12345!\"}"
                .formatted(user.getPasswordHash())).andExpect(status().isBadRequest());
        login(PASSWORD).andExpect(status().isOk());
    }

    @Test
    void registrationNeedsEightCharacters() throws Exception {
        send(post("/api/auth/register"), "{\"name\":\"Kurz\",\"email\":\"%s@startklar.de\",\"password\":\"Kurz123\"}"
                .formatted(UUID.randomUUID()))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("Das Passwort muss mindestens 8 Zeichen enthalten."));
    }

    /** Nach der Registrierung meldet man sich separat an. */
    @Test
    void registrationDoesNotLogIn() throws Exception {
        MockHttpSession guest = new MockHttpSession();
        mvc.perform(post("/api/auth/register").session(guest).contentType(MediaType.APPLICATION_JSON)
                .content("{\"name\":\"Neu\",\"email\":\"%s@startklar.de\",\"password\":\"Test1234!\"}"
                        .formatted(UUID.randomUUID()))).andExpect(status().isCreated());
        mvc.perform(get("/api/auth/me").session(guest)).andExpect(status().isUnauthorized());
    }

    @Test
    void changePassword() throws Exception {
        send(put("/api/auth/password"), "{\"currentPassword\":\"falsch123\",\"newPassword\":\"Neu12345!\"}")
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("Aktuelles Passwort ist falsch."));
        send(put("/api/auth/password"), "{\"currentPassword\":\"Test1234!\",\"newPassword\":\"kurz\"}")
                .andExpect(status().isBadRequest());
        send(put("/api/auth/password"), "{\"currentPassword\":\"Test1234!\",\"newPassword\":\"Neu12345!\"}")
                .andExpect(status().isOk());
        login(PASSWORD).andExpect(status().isUnauthorized());
        login("Neu12345!").andExpect(status().isOk());
    }

    @Test
    void updateProfile() throws Exception {
        send(put("/api/auth/profile"),
                "{\"name\":\"Neuer Name\",\"email\":\"%s\",\"avatar\":\"data:image/jpeg;base64,AAAA\"}"
                        .formatted(user.getEmail().toUpperCase()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Neuer Name"))
                .andExpect(jsonPath("$.email").value(user.getEmail()))
                .andExpect(jsonPath("$.avatar").value("data:image/jpeg;base64,AAAA"));
        send(put("/api/auth/profile"), "{\"name\":\"Neuer Name\",\"email\":\"demo@startklar.de\",\"avatar\":\"\"}")
                .andExpect(status().isConflict());
    }

    /** Als Profilbild sind nur Bilddaten erlaubt, kein HTML. */
    @Test
    void avatarMustBeAnImage() throws Exception {
        send(put("/api/auth/profile"),
                "{\"name\":\"X\",\"email\":\"%s\",\"avatar\":\"data:image/png;base64,A' onerror='alert(1)\"}"
                        .formatted(user.getEmail()))
                .andExpect(status().isBadRequest());
    }

    @Test
    void deleteAccount() throws Exception {
        mvc.perform(delete("/api/auth/account").session(session)).andExpect(status().isNoContent());
        login(PASSWORD).andExpect(status().isUnauthorized());
    }

    @Test
    void lastAdminCannotDeleteAccount() throws Exception {
        userRepository.findAll().forEach(u -> u.setRole(Role.USER));
        user.setRole(Role.ADMIN);
        userRepository.saveAndFlush(user);
        mvc.perform(delete("/api/auth/account").session(session))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("Der letzte Administrator kann nicht gelöscht werden."));
    }

    @Test
    void profileNeedsLogin() throws Exception {
        mvc.perform(put("/api/auth/profile").contentType(MediaType.APPLICATION_JSON).content("{}"))
                .andExpect(status().isUnauthorized());
        mvc.perform(delete("/api/auth/account")).andExpect(status().isUnauthorized());
    }
}
