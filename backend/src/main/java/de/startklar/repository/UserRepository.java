package de.startklar.repository;

import de.startklar.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

/** Repository für Benutzerkonten. */
public interface UserRepository extends JpaRepository<User, Long> {

    /** Sucht einen Benutzer anhand seiner E-Mail-Adresse. */
    Optional<User> findByEmail(String email);

    /** Prüft, ob eine E-Mail-Adresse bereits registriert ist. */
    boolean existsByEmail(String email);
}