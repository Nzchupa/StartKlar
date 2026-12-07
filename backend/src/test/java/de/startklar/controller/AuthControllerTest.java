package de.startklar.controller;

import de.startklar.model.User;
import de.startklar.model.UserStatus;
import de.startklar.repository.UserRepository;

import java.util.UUID;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockHttpSession;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/** Prüft die REST-Schnittstelle der Authentifizierung. */
@SpringBootTest
@AutoConfigureMockMvc
class AuthControllerTest {

    @Autowired MockMvc mvc;
    @Autowired UserRepository userRepository;

    /** Prüft die Registrierung eines neuen Benutzers. */
    @Test
    void registerUser() throws Exception {

        String email = UUID.randomUUID() + "@startklar.de";

        mvc.perform(post("/api/auth/register")
            .contentType(MediaType.APPLICATION_JSON)
            .content("""
                {
                    "name": "Test User",
                    "email": "%s",
                    "password": "Test1234!"
                }
                """.formatted(email)))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.id").exists())
            .andExpect(jsonPath("$.name").value("Test User"))
            .andExpect(jsonPath("$.email").value(email))
            .andExpect(jsonPath("$.role").value("USER"))
            .andExpect(jsonPath("$.password").doesNotExist())
            .andExpect(jsonPath("$.passwordHash").doesNotExist());
    }

    /** Prüft eine bereits registrierte E-Mail-Adresse. */
    @Test
    void duplicateEmail() throws Exception {

        String email = UUID.randomUUID() + "@startklar.de";

        String body = """
            {
                "name": "Test User",
                "email": "%s",
                "password": "Test1234!"
            }
            """.formatted(email);

        mvc.perform(post("/api/auth/register")
            .contentType(MediaType.APPLICATION_JSON)
            .content(body))
            .andExpect(status().isCreated());

        mvc.perform(post("/api/auth/register")
            .contentType(MediaType.APPLICATION_JSON)
            .content(body))
            .andExpect(status().isConflict())
            .andExpect(jsonPath("$.message")
                .value("E-Mail ist bereits registriert"));
    }

    /** Prüft die Anmeldung mit korrektem Passwort. */
    @Test
    void loginSuccess() throws Exception {

        mvc.perform(post("/api/auth/login")
            .contentType(MediaType.APPLICATION_JSON)
            .content("""
                {
                    "email": "demo@startklar.de",
                    "password": "Demo1234!"
                }
                """))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.email")
                .value("demo@startklar.de"))
            .andExpect(jsonPath("$.role").value("USER"))
            .andExpect(jsonPath("$.password").doesNotExist())
            .andExpect(jsonPath("$.passwordHash").doesNotExist());
    }

    /** Prüft die Anmeldung mit falschem Passwort. */
    @Test
    void loginWrongPassword() throws Exception {

        mvc.perform(post("/api/auth/login")
            .contentType(MediaType.APPLICATION_JSON)
            .content("""
                {
                    "email": "demo@startklar.de",
                    "password": "WrongPassword"
                }
                """))
            .andExpect(status().isUnauthorized())
            .andExpect(jsonPath("$.message")
                .value("E-Mail oder Passwort falsch"));
    }

    /** Prüft den Zugriff ohne Anmeldung. */
    @Test
    void currentUserWithoutLogin() throws Exception {

        mvc.perform(get("/api/auth/me"))
            .andExpect(status().isUnauthorized());
    }

    /** Prüft die Sitzung und die Abmeldung. */
    @Test
    void sessionAndLogout() throws Exception {

        MockHttpSession session = (MockHttpSession)
            mvc.perform(post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                        "email": "demo@startklar.de",
                        "password": "Demo1234!"
                    }
                    """))
                .andExpect(status().isOk())
                .andReturn()
                .getRequest()
                .getSession(false);

        mvc.perform(get("/api/auth/me").session(session))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.email")
                .value("demo@startklar.de"));

        mvc.perform(post("/api/auth/logout").session(session))
            .andExpect(status().isNoContent());

        mvc.perform(get("/api/auth/me"))
            .andExpect(status().isUnauthorized());
    }

    /** Prüft ungültige Registrierungsdaten. */
    @Test
    void invalidRegistration() throws Exception {

        mvc.perform(post("/api/auth/register")
            .contentType(MediaType.APPLICATION_JSON)
            .content("""
                {
                    "name": "",
                    "email": "invalid",
                    "password": "123"
                }
                """))
            .andExpect(status().isBadRequest())
            .andExpect(jsonPath("$.message").exists());
    }

    /** Prüft die Anmeldung eines gesperrten Benutzers. */
    @Test
    void loginLockedUser() throws Exception {

        String email = UUID.randomUUID() + "@startklar.de";

        mvc.perform(post("/api/auth/register")
            .contentType(MediaType.APPLICATION_JSON)
            .content("""
                {
                    "name": "Locked User",
                    "email": "%s",
                    "password": "Test1234!"
                }
                """.formatted(email)))
            .andExpect(status().isCreated());

        User user = userRepository.findByEmail(email)
            .orElseThrow();

        user.setStatus(UserStatus.LOCKED);
        userRepository.saveAndFlush(user);

        mvc.perform(post("/api/auth/login")
            .contentType(MediaType.APPLICATION_JSON)
            .content("""
                {
                    "email": "%s",
                    "password": "Test1234!"
                }
                """.formatted(email)))
            .andExpect(status().isForbidden())
            .andExpect(jsonPath("$.message")
                .value("Dieses Konto ist gesperrt."));
    }
}