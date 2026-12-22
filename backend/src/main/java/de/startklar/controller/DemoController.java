package de.startklar.controller;

import de.startklar.dto.DemoDtos.DemoAccount;
import de.startklar.service.DemoAccountService;
import java.util.List;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

/** Liefert die Demo-Zugänge für die Login-Seite. Ohne Demo-Modus gibt es den Endpunkt nicht (404). */
@RestController
@ConditionalOnProperty(name = "startklar.demo.enabled", havingValue = "true")
public class DemoController {

    private final DemoAccountService demoAccountService;

    /**
     * Erstellt den Controller.
     * @param demoAccountService Demo-Zugänge
     */
    public DemoController(DemoAccountService demoAccountService) {
        this.demoAccountService = demoAccountService;
    }

    /**
     * Liefert alle Demo-Zugänge.
     * @return Zugangsdaten
     */
    @GetMapping("/api/demo/accounts")
    public List<DemoAccount> accounts() {
        return demoAccountService.accounts();
    }
}
