package de.startklar.repository;

import de.startklar.model.Role;
import de.startklar.model.User;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

/** Datenbankzugriff auf Benutzerkonten. */
public interface UserRepository extends JpaRepository<User, Long> {

    /** Sucht ein Konto über die (kleingeschriebene) E-Mail-Adresse. */
    Optional<User> findByEmail(String email);

    /** Prüft, ob eine E-Mail-Adresse schon vergeben ist. */
    boolean existsByEmail(String email);

    /** Zählt die Konten mit einer Rolle. */
    long countByRole(Role role);
}
