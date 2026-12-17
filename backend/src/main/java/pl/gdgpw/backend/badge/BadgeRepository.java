package pl.gdgpw.backend.badge;

import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface BadgeRepository extends JpaRepository<Badge, UUID> {

    @Query(value = """
            SELECT b.* FROM badges b
            JOIN user_badges ub ON b.id = ub.badge_id
            WHERE ub.profile_id = :profileId
            ORDER BY ub.updated_at DESC
            """, nativeQuery = true)
    List<Badge> findByProfileIdOrderByDateUpdatedDesc(@Param("profileId") UUID profileId);

    @Query(value = """
            SELECT b.* FROM badges b
            JOIN user_badges ub ON b.id = ub.badge_id
            WHERE ub.profile_id = :profileId
            ORDER BY ub.updated_at ASC
            """, nativeQuery = true)
    List<Badge> findByProfileIdOrderByDateUpdatedAsc(@Param("profileId") UUID profileId);
}
