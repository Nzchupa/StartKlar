package de.startklar.controller;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import de.startklar.dto.DemoDtos.DemoAccount;
import de.startklar.repository.UserRepository;
import de.startklar.service.DemoAccountService;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

/** Prüft die Demo-Zugänge im ein- und ausgeschalteten Zustand. */
class DemoControllerTest {

    @Nested
    @SpringBootTest
    @AutoConfigureMockMvc
    class Enabled {

        @Autowired MockMvc mvc;
        @Autowired DemoAccountService service;

        /** Mit jedem angezeigten Zugang kommt man wirklich hinein, nur mit dem gesperrten nicht. */
        @Test
        void everyDemoAccountBehavesAsShown() throws Exception {
            mvc.perform(get("/api/demo/accounts")).andExpect(status().isOk())
                    .andExpect(jsonPath("$.length()").value(service.accounts().size()));
            for (DemoAccount account : service.accounts()) {
                var result = mvc.perform(post("/api/auth/login").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"%s\",\"password\":\"%s\"}"
                                .formatted(account.email(), account.password())));
                if (account.locked()) {
                    result.andExpect(status().isForbidden());
                } else {
                    result.andExpect(status().isOk())
                            .andExpect(jsonPath("$.role").value(account.role().name()));
                }
            }
        }

        /** Ein zweiter Start legt nichts doppelt an. */
        @Test
        void secondStartChangesNothing(@Autowired UserRepository users) {
            long before = users.count();
            service.run();
            assertEquals(before, users.count());
        }
    }

    @Nested
    @SpringBootTest(properties = {
        "startklar.demo.enabled=false",
        "spring.datasource.url=jdbc:h2:mem:startklar-ohne-demo;DB_CLOSE_DELAY=-1"
    })
    @AutoConfigureMockMvc
    class Disabled {

        @Autowired MockMvc mvc;

        @Test
        void noEndpointAndNoAccounts(@Autowired UserRepository users) throws Exception {
            mvc.perform(get("/api/demo/accounts")).andExpect(status().isNotFound());
            assertFalse(users.existsByEmail("admin@startklar.de"));
        }
    }
}
