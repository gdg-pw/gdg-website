package pl.gdgpw.backend;

import org.springframework.jdbc.core.JdbcTemplate;

import java.util.List;

public class DatabaseSorted {
    private JdbcTemplate jdbcTemplate;

    public DatabaseSorted(JdbcTemplate jd) {
        this.jdbcTemplate = jd;
    }

    private List<Profile> sqlResultToProfiles(String sql) {
        return jdbcTemplate.query(sql, (rs, rowNum) -> {
            Profile w = new Profile();
            w.id = rs.getString("id");
            w.bio = rs.getString("bio");
            w.joinDate = rs.getDate("join_date").toLocalDate();
            w.status = rs.getString("status");
            w.team = rs.getString("team");
            return w;
        });
    }

    private List<Badge> sqlResultToBadges(String sql) {
        return jdbcTemplate.query(sql, (rs, rowNum) -> {
            Badge w = new Badge();
            w.id = rs.getString("id");
            w.description = rs.getString("description");
            w.maxLevel = rs.getInt("max_level");
            w.name = rs.getString("name");
            return w;
        });
    }

    public List<Profile> getByTeams() {
        return getByTeams(true);
    }

    public List<Profile> getByTeams(boolean desc)
    {
        String sql = "SELECT *" +
                "     FROM profiles" +
                "     ORDER BY profiles.team " + (desc ? "DESC" : "ASC");
        return sqlResultToProfiles(sql);
    }

    public List<Profile> getByJoinedDate() {
        return getByJoinedDate(true);
    }

    public List<Profile> getByJoinedDate(boolean desc)
    {
        String sql = "SELECT *" +
                "     FROM profiles" +
                "     ORDER BY profiles.join_date " + (desc ? "DESC" : "ASC");
        return sqlResultToProfiles(sql);
    }

    public List<Profile> getByBadgesCount() {
        return getByBadgesCount(true);
    }

    public List<Profile> getByBadgesCount(boolean desc) {
        String sql = "SELECT profiles.*, COUNT(join_table.badge_id) as count" +
                "     FROM profiles" +
                "     LEFT JOIN join_table ON profiles.id = join_table.profile_id" +
                "     GROUP BY profiles.id" +
                "     ORDER BY count " + (desc ? "DESC" : "ASC");
        return sqlResultToProfiles(sql);
    }

    public List<Badge> getBadgesByProfile(Profile profile) { return getBadgesByProfile(profile, true); }

    public List<Badge> getBadgesByProfile(Profile profile, boolean desc) {
        String sql = "SELECT badges.*, join_table.profile_id, join_table.date_updated" +
                "     FROM badges" +
                "     LEFT JOIN join_table ON badges.id = join_table.badge_id" +
                "     WHERE join_table.profile_id = " + profile.id +
                "     ORDER BY join_table.date_updated " + (desc ? "DESC" : "ASC");
        return sqlResultToBadges(sql);
    }
}
