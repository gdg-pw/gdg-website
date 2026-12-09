package pl.gdgpw.backend;

import jakarta.persistence.EntityManager;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Repository
@Transactional(readOnly = true)
public class DatabaseSorted {

    private final EntityManager entityManager;

    public DatabaseSorted(EntityManager entityManager) {
        this.entityManager = entityManager;
    }

    public List<Profile> getByTeams() {
        return getByTeams(true);
    }

    public List<Profile> getByTeams(boolean desc) {
        return entityManager.createQuery(
                "SELECT p FROM Profile p ORDER BY p.team " + direction(desc),
                Profile.class
        ).getResultList();
    }

    public List<Profile> getByJoinedDate() {
        return getByJoinedDate(true);
    }

    public List<Profile> getByJoinedDate(boolean desc) {
        return entityManager.createQuery(
                "SELECT p FROM Profile p ORDER BY p.joinDate " + direction(desc),
                Profile.class
        ).getResultList();
    }

    public List<Profile> getByBadgesCount() {
        return getByBadgesCount(true);
    }

    public List<Profile> getByBadgesCount(boolean desc) {
        return entityManager.createQuery(
                "SELECT p FROM Profile p ORDER BY SIZE(p.badges) " + direction(desc),
                Profile.class
        ).getResultList();
    }

    public List<Badge> getBadgesByProfile(Profile profile) {
        return getBadgesByProfile(profile, true);
    }

    @SuppressWarnings("unchecked")
    public List<Badge> getBadgesByProfile(Profile profile, boolean desc) {
        return entityManager.createNativeQuery(
                "SELECT b.* FROM badges b " +
                        "JOIN join_table jt ON b.id = jt.badge_id " +
                        "WHERE jt.profile_id = :profileId " +
                        "ORDER BY jt.date_updated " + direction(desc),
                Badge.class
        ).setParameter("profileId", profile.getId()).getResultList();
    }

    private static String direction(boolean desc) {
        return desc ? "DESC" : "ASC";
    }
}
