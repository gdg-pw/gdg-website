package pl.gdgpw.backend.profile;

import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ProfileRepository extends JpaRepository<Profile, UUID> {

    List<Profile> findAllByOrderBySectionDesc();

    List<Profile> findAllByOrderBySectionAsc();

    List<Profile> findAllByOrderByJoinDateDesc();

    List<Profile> findAllByOrderByJoinDateAsc();

    @Query("SELECT p FROM Profile p LEFT JOIN p.badges b GROUP BY p ORDER BY COUNT(b) DESC")
    List<Profile> findByBadgesCountDesc();

    @Query("SELECT p FROM Profile p LEFT JOIN p.badges b GROUP BY p ORDER BY COUNT(b) ASC")
    List<Profile> findByBadgesCountAsc();
}
