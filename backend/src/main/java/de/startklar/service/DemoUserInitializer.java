package de.startklar.service;

import de.startklar.repository.UserRepository;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

/** Erstellt beim Anwendungsstart einen Demo-Benutzer. */
@Component
public class DemoUserInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final AuthService authService;

    /** Erstellt den Demo-Benutzer-Initializer. */
    public DemoUserInitializer(
            UserRepository userRepository,
            AuthService authService) {

        this.userRepository = userRepository;
        this.authService = authService;
    }

    /** Legt den Demo-Benutzer an, falls er noch nicht existiert. */
    @Override
    public void run(String... args) {

        String email = "demo@startklar.de";

        if (!userRepository.existsByEmail(email)) {

            authService.register(
                    "Demo User",
                    email,
                    "Demo1234!");
        }
    }
}