package pl.gdgpw.backend.profile;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.UUID;

public interface ProfileBadgeRepository extends JpaRepository<ProfileBadge, ProfileBadgeId> {
    @Modifying
    @Query("delete from ProfileBadge pb where pb.badge.id = :badgeId")
    void deleteAllProfileBadgesByBadgeId(@Param("badgeId") UUID badgeId);
}
