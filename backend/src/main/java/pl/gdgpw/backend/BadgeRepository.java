package pl.gdgpw.backend;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface BadgeRepository extends JpaRepository<Badge, String> {

    @Query(value = """
            SELECT b.* FROM badges b
            JOIN join_table jt ON b.id = jt.badge_id
            WHERE jt.profile_id = :profileId
            ORDER BY jt.date_updated DESC
            """, nativeQuery = true)
    List<Badge> findByProfileIdOrderByDateUpdatedDesc(@Param("profileId") String profileId);

    @Query(value = """
            SELECT b.* FROM badges b
            JOIN join_table jt ON b.id = jt.badge_id
            WHERE jt.profile_id = :profileId
            ORDER BY jt.date_updated ASC
            """, nativeQuery = true)
    List<Badge> findByProfileIdOrderByDateUpdatedAsc(@Param("profileId") String profileId);
}
