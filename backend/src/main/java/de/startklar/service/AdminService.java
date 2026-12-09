package de.startklar.service;

import de.startklar.dto.AdminDtos.*;
import de.startklar.dto.PlanDtos.IndustryResponse;
import de.startklar.exception.AuthException;
import de.startklar.exception.InvalidInputException;
import de.startklar.model.AuditArea;
import de.startklar.model.BusinessPlan;
import de.startklar.model.Chapter;
import de.startklar.model.Role;
import de.startklar.model.User;
import de.startklar.model.UserStatus;
import de.startklar.repository.BusinessPlanRepository;
import de.startklar.repository.UserRepository;
import java.time.LocalDate;
import java.time.YearMonth;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Geschäftslogik des Admin-Bereichs: Zugriffsprüfung, Benutzerverwaltung, Rollen und Statistiken.
 *
 * <p>Regeln (Benutzerrollen.md, Abschnitt 6) – sie werden hier geprüft, nicht nur im Frontend:</p>
 * <ul>
 *   <li>nur aktive Admins dürfen den Admin-Bereich nutzen (sonst 401/403, NFA-20)</li>
 *   <li>das eigene Konto kann nicht gesperrt oder gelöscht und die eigene Rolle nicht geändert werden (400)</li>
 *   <li>der letzte Admin kann nicht herabgestuft oder gelöscht werden (409)</li>
 *   <li>jede erfolgreiche Änderung wird im Audit-Protokoll gespeichert (FA-33)</li>
 * </ul>
 *
 * @author Nazar Chuprii
 */
@Service
@Transactional
public class AdminService {

    private static final String ROLE_USER_TEXT = "Nutzer";
    private static final String ROLE_ADMIN_TEXT = "Admin";

    private final UserRepository userRepository;
    private final BusinessPlanRepository planRepository;
    private final BusinessPlanService planService;
    private final AuthService authService;
    private final AuditService auditService;

    /**
     * Erstellt den Service.
     * @param userRepository Benutzerkonten
     * @param planRepository Businesspläne (nur für Zahlen)
     * @param planService liefert die Anzeigenamen der Branchen
     * @param authService lädt das angemeldete Konto
     * @param auditService Audit-Protokoll
     */
    public AdminService(UserRepository userRepository, BusinessPlanRepository planRepository,
                        BusinessPlanService planService, AuthService authService, AuditService auditService) {
        this.userRepository = userRepository;
        this.planRepository = planRepository;
        this.planService = planService;
        this.authService = authService;
        this.auditService = auditService;
    }

    // ------------------------------------------------------------------
    // Zugriff
    // ------------------------------------------------------------------

    /**
     * Prüft, ob das Konto aus der Sitzung ein aktiver Admin ist.
     * @param userId ID aus der Sitzung oder null
     * @return das Admin-Konto
     * @throws AuthException 401 nicht angemeldet, 403 gesperrt oder kein Admin
     */
    @Transactional(readOnly = true)
    public User requireAdmin(Long userId) {
        User user = authService.getCurrentUser(userId);
        if (user.getRole() != Role.ADMIN) {
            throw new AuthException("Dafür sind Admin-Rechte nötig.", HttpStatus.FORBIDDEN);
        }
        return user;
    }

    // ------------------------------------------------------------------
    // Benutzerverwaltung (FA-23, FA-24, FA-27)
    // ------------------------------------------------------------------

    /**
     * Konten mit optionaler Suche und Filtern, neueste zuerst.
     * @param search Suchtext in Name oder E-Mail (darf leer sein)
     * @param role Rolle oder null
     * @param status Status oder null
     * @return passende Konten
     */
    @Transactional(readOnly = true)
    public List<AdminUserResponse> users(String search, Role role, UserStatus status) {
        String query = search == null ? "" : search.trim().toLowerCase(Locale.ROOT);
        return userRepository.findAll().stream()
                .filter(u -> role == null || u.getRole() == role)
                .filter(u -> status == null || u.getStatus() == status)
                .filter(u -> query.isEmpty()
                        || u.getName().toLowerCase(Locale.ROOT).contains(query)
                        || u.getEmail().toLowerCase(Locale.ROOT).contains(query))
                .sorted(Comparator.comparing(User::getCreatedAt).reversed())
                .map(this::toResponse)
                .toList();
    }

    /**
     * Konto sperren oder entsperren.
     * @param admin handelnder Admin
     * @param userId betroffenes Konto
     * @param status neuer Status
     * @return aktualisiertes Konto
     */
    public AdminUserResponse setStatus(User admin, Long userId, UserStatus status) {
        if (status == null) {
            throw new InvalidInputException("Bitte einen Status angeben.");
        }
        User user = findUser(userId);
        if (user.getId().equals(admin.getId())) {
            throw new InvalidInputException("Das eigene Konto kann nicht gesperrt werden.");
        }
        if (user.getStatus() != status) {
            user.setStatus(status);
            userRepository.save(user);
            String text = status == UserStatus.LOCKED ? "gesperrt" : "entsperrt";
            auditService.log(admin.getName(), AuditArea.USERS, "Konto " + user.getEmail() + " " + text);
        }
        return toResponse(user);
    }

    /**
     * Rolle eines Kontos ändern.
     * @param admin handelnder Admin
     * @param userId betroffenes Konto
     * @param role neue Rolle
     * @return aktualisiertes Konto
     */
    public AdminUserResponse setRole(User admin, Long userId, Role role) {
        if (role == null) {
            throw new InvalidInputException("Bitte eine Rolle angeben.");
        }
        User user = findUser(userId);
        if (user.getId().equals(admin.getId())) {
            throw new InvalidInputException("Die eigene Rolle kann nicht geändert werden.");
        }
        if (user.getRole() == Role.ADMIN && role == Role.USER && isLastAdmin()) {
            throw new AuthException("Der letzte Admin kann nicht herabgestuft werden.", HttpStatus.CONFLICT);
        }
        if (user.getRole() != role) {
            auditService.log(admin.getName(), AuditArea.ROLES,
                    user.getEmail() + ": " + roleText(user.getRole()) + " → " + roleText(role));
            user.setRole(role);
            userRepository.save(user);
        }
        return toResponse(user);
    }

    /**
     * Konto endgültig löschen.
     *
     * <p>TODO: Sobald Businesspläne einem Konto gehören (NFA-14), hier auch die Pläne
     * sowie Feedback und Supportanfragen des Kontos löschen bzw. anonymisieren (NFA-21).</p>
     *
     * @param admin handelnder Admin
     * @param userId zu löschendes Konto
     */
    public void deleteUser(User admin, Long userId) {
        User user = findUser(userId);
        if (user.getId().equals(admin.getId())) {
            throw new InvalidInputException("Das eigene Konto kann hier nicht gelöscht werden.");
        }
        if (user.getRole() == Role.ADMIN && isLastAdmin()) {
            throw new AuthException("Der letzte Admin kann nicht gelöscht werden.", HttpStatus.CONFLICT);
        }
        userRepository.delete(user);
        auditService.log(admin.getName(), AuditArea.USERS, "Konto " + user.getEmail() + " gelöscht");
    }

    // ------------------------------------------------------------------
    // Statistiken (FA-28)
    // ------------------------------------------------------------------

    /**
     * Zusammengefasste Zahlen für einen Zeitraum – keine Daten einzelner Personen, keine Planinhalte.
     * @param range "7" oder "30" (Tage) bzw. "12m" (Monate)
     * @return Statistik
     */
    @Transactional(readOnly = true)
    public StatsResponse stats(String range) {
        LocalDate today = LocalDate.now();
        List<User> users = userRepository.findAll();
        List<LocalDate> registrations = users.stream().map(u -> u.getCreatedAt().toLocalDate()).toList();

        List<String> labels = new ArrayList<>();
        List<Long> values = new ArrayList<>();
        LocalDate from;
        LocalDate previousFrom;

        if ("7".equals(range) || "30".equals(range)) {
            int days = Integer.parseInt(range);
            DateTimeFormatter format = days == 7
                    ? DateTimeFormatter.ofPattern("EEE", Locale.GERMAN)
                    : DateTimeFormatter.ofPattern("dd.MM.");
            from = today.minusDays(days - 1L);
            previousFrom = from.minusDays(days);
            for (LocalDate day = from; !day.isAfter(today); day = day.plusDays(1)) {
                LocalDate current = day;
                labels.add(format.format(current));
                values.add(registrations.stream().filter(current::equals).count());
            }
        } else if ("12m".equals(range)) {
            YearMonth thisMonth = YearMonth.from(today);
            DateTimeFormatter format = DateTimeFormatter.ofPattern("MMM", Locale.GERMAN);
            for (int i = 11; i >= 0; i--) {
                YearMonth month = thisMonth.minusMonths(i);
                labels.add(format.format(month));
                values.add(registrations.stream().filter(d -> YearMonth.from(d).equals(month)).count());
            }
            from = thisMonth.minusMonths(11).atDay(1);
            previousFrom = thisMonth.minusMonths(23).atDay(1);
        } else {
            throw new InvalidInputException("Unbekannter Zeitraum. Erlaubt sind 7, 30 und 12m.");
        }

        final LocalDate rangeStart = from;
        final LocalDate previousStart = previousFrom;
        long newUsersTotal = registrations.stream()
                .filter(d -> !d.isBefore(rangeStart) && !d.isAfter(today)).count();
        long newUsersPrevious = registrations.stream()
                .filter(d -> !d.isBefore(previousStart) && d.isBefore(rangeStart)).count();

        // Pläne: nur Zahlen. Pläne haben noch kein Erstellungsdatum und keinen Eigentümer,
        // deshalb wird vorerst die Gesamtzahl gezeigt (Vergleichswert 0 = "kein Vergleich").
        List<BusinessPlan> plans = planRepository.findAll();
        long allChaptersDone = plans.stream()
                .filter(p -> !p.getChapters().isEmpty() && p.getChapters().stream().allMatch(Chapter::getCompleted))
                .count();
        long withRevenue = plans.stream()
                .filter(p -> p.getRevenue() != null && p.getRevenue().signum() > 0)
                .count();
        List<FunnelStep> funnel = List.of(
                new FunnelStep("Pläne angelegt", plans.size()),
                new FunnelStep("Alle Kapitel ausgefüllt", allChaptersDone),
                new FunnelStep("Umsatz eingetragen", withRevenue));

        List<IndustryCount> byIndustry = new ArrayList<>();
        for (IndustryResponse industry : planService.industries()) {
            long count = plans.stream().filter(p -> p.getIndustry() == industry.value()).count();
            byIndustry.add(new IndustryCount(industry.value().name(), industry.label(), count));
        }
        byIndustry.sort(Comparator.comparingLong(IndustryCount::count).reversed());

        long admins = users.stream().filter(u -> u.getRole() == Role.ADMIN).count();
        return new StatsResponse(range, new NewUsers(labels, values), newUsersTotal, newUsersPrevious,
                users.size(), admins, plans.size(), 0, 0, 0, funnel, byIndustry);
    }

    // ------------------------------------------------------------------
    // Hilfsmethoden
    // ------------------------------------------------------------------

    private User findUser(Long userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new AuthException("Das Konto wurde nicht gefunden.", HttpStatus.NOT_FOUND));
    }

    /** true, wenn es höchstens noch einen Admin gibt. */
    private boolean isLastAdmin() {
        return userRepository.findAll().stream().filter(u -> u.getRole() == Role.ADMIN).count() <= 1;
    }

    private static String roleText(Role role) {
        return role == Role.ADMIN ? ROLE_ADMIN_TEXT : ROLE_USER_TEXT;
    }

    /** Kontodaten ohne Passwort-Hash. Pläne gehören noch keinem Konto, deshalb vorerst 0. */
    private AdminUserResponse toResponse(User user) {
        return new AdminUserResponse(user.getId(), user.getName(), user.getEmail(), user.getRole(),
                user.getStatus(), user.getCreatedAt(), user.getLastLoginAt(), 0);
    }
}
